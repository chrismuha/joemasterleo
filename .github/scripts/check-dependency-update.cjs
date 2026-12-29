const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const [base, head] = process.argv.slice(2);
function git(...args) { return execFileSync('git', args, { encoding: 'utf8' }).trim(); }
function read(ref, file) { return git('show', `${ref}:${file}`); }
function fail(message) { throw new Error(message); }
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  return value;
}
function version(spec) {
  const match = String(spec).match(/^([~^]?)(?:v)?(\d+)(?:\.(\d+))?(?:\.(\d+))?$/);
  if (!match) fail(`Unrecognized version requires review: ${spec}`);
  return { range: match[1], numbers: match.slice(2).map(value => Number(value || 0)) };
}
// Only the workflow can separate review decisions from errors. The CLI stays strict.
const reportDecision = require.main === module && process.argv[4] === '--github-actions';
const reviewReasons = new Set();
function requireReview(reason) {
  if (!reportDecision) fail(reason);
  reviewReasons.add(reason);
}
function safeVersion(before, after) {
  if (before === after) return;
  const a = version(before), b = version(after);
  if (a.range !== b.range) fail('Version range policy changed');
  for (let i = 0; i < 3; i++) {
    if (a.numbers[i] === b.numbers[i]) continue;
    if (b.numbers[i] < a.numbers[i]) fail('Dependency downgrade requires review');
    if (i === 0) requireReview('Major version change requires review');
    if (i === 1 && a.numbers[0] === 0) requireReview('Pre-1.0 minor change requires review');
    return;
  }
}
function manifest(before, after) {
  const a = JSON.parse(before), b = JSON.parse(after);
  for (const section of ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies']) {
    const old = a[section] || {}, next = b[section] || {};
    assert.deepEqual(Object.keys(old).sort(), Object.keys(next).sort(), 'Added or removed dependency requires review');
    for (const name of Object.keys(old)) safeVersion(old[name], next[name]);
    delete a[section]; delete b[section];
  }
  assert.deepEqual(stable(a), stable(b), 'Non-dependency manifest changes require review');
}
function workflow(before, after) {
  const refs = text => [...text.matchAll(/^(\s*(?:-\s*)?uses:\s*)([^\s@]+)@([^\s#]+)(.*)$/gm)];
  const a = refs(before), b = refs(after);
  assert.equal(a.length, b.length, 'Action steps changed');
  for (let i = 0; i < a.length; i++) {
    assert.equal(a[i][2], b[i][2], 'Action identity changed');
    if (a[i][3] !== b[i][3] && (/^[a-f0-9]{40}$/.test(a[i][3]) || /^[a-f0-9]{40}$/.test(b[i][3]))) {
      requireReview('Pinned action commit change requires verified upstream release review');
    } else safeVersion(a[i][3], b[i][3]);
  }
  const normalize = text => text.replace(/^(\s*(?:-\s*)?uses:\s*)([^\s@]+)@([^\s#]+)(.*)$/gm, '$1$2@VERSION$4');
  assert.equal(normalize(before), normalize(after), 'Non-version workflow changes require review');
}
function check(baseRef, headRef) {
  if (!/^[a-f0-9]{40}$/.test(baseRef || '') || !/^[a-f0-9]{40}$/.test(headRef || '')) fail('Exact base and head commits are required');
  // Review only changes introduced by the PR, even when main has advanced.
  const fork = git('merge-base', '--all', baseRef, headRef);
  if (!/^[a-f0-9]{40}$/.test(fork)) fail('A unique merge base is required');
  checkChanges(fork, headRef);
  if (fork !== baseRef) {
    // Also check what would land on main. Conflicts fail without touching the checkout.
    const mergedTree = git('merge-tree', '--write-tree', baseRef, headRef);
    checkChanges(baseRef, mergedTree);
  }
}
function checkChanges(baseRef, headRef) {
  const changes = git('diff', '--name-status', '--no-renames', baseRef, headRef).split('\n').filter(Boolean);
  if (!changes.length) fail('No dependency changes');
  for (const line of changes) {
    const [status, file] = line.split('\t');
    if (status !== 'M') fail(`Added, removed, or renamed file requires review: ${file}`);
    const before = read(baseRef, file), after = read(headRef, file);
    if (/(^|\/)package\.json$/.test(file)) manifest(before, after);
    else if (/(^|\/)(package-lock\.json|npm-shrinkwrap\.json)$/.test(file)) {
      const a = JSON.parse(before), b = JSON.parse(after);
      for (const key of ['name', 'version', 'lockfileVersion']) assert.deepEqual(a[key], b[key], `Lockfile ${key} changed`);
      for (const [name, old] of Object.entries(a.packages || {})) {
        const next = b.packages?.[name];
        if (name && old.version && next?.version) safeVersion(old.version, next.version);
      }
      if (a.packages?.[''] || b.packages?.['']) manifest(JSON.stringify(a.packages?.[''] || {}), JSON.stringify(b.packages?.[''] || {}));
    } else if (/^\.github\/workflows\/[^/]+\.ya?ml$/.test(file)) workflow(before, after);
    else fail(`Unrelated file requires review: ${file}`);
  }
}
if (require.main === module) {
  try {
    check(base, head);
    if (reportDecision) {
      const { appendFileSync } = require('node:fs');
      if (!['version-update:semver-patch', 'version-update:semver-minor'].includes(process.env.UPDATE_TYPE)) {
        requireReview('Dependabot did not identify a patch or minor update');
      }
      if (reviewReasons.size) {
        const message = 'Manual review required. Auto-merge skipped. ' + [...reviewReasons].join('. ') + '.';
        console.log('::notice::' + message);
        appendFileSync(process.env.GITHUB_STEP_SUMMARY, message + '\n');
      } else {
        appendFileSync(process.env.GITHUB_OUTPUT, 'eligible=true\n');
      }
    }
    if (!reviewReasons.size) console.log('Dependency-only patch/minor safety checks passed.');
  }
  catch (error) { console.error(`Automatic dependency merge blocked: ${error.message}`); process.exitCode = 1; }
}
module.exports = { safeVersion, manifest, workflow, check };
