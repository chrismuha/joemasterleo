const test = require('node:test');
const assert = require('node:assert/strict');
const { mkdtempSync, writeFileSync, rmSync, mkdirSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { execFileSync } = require('node:child_process');
const guard = require('./check-dependency-update.cjs');
test('allows stable patch/minor increases and blocks regressions or risky specs', () => {
  for (const pair of [['^1.2.3','^1.2.4'],['~1.2.3','~1.3.0'],['v7','v7.0.1'],['0.2.3','0.2.4']]) assert.doesNotThrow(() => guard.safeVersion(...pair));
  for (const pair of [['^1.2.3','^1.2.2'],['^1.2.3','^2.0.0'],['0.2.3','0.3.0'],['^1.2.3','~1.2.4'],['1.2.3','latest'],['a'.repeat(40),'b'.repeat(40)]]) assert.throws(() => guard.safeVersion(...pair));
});
test('manifest checks preserve scripts, dependency identities, and runtime placement', () => {
  const before = {scripts:{start:'app'},dependencies:{a:'^1.0.0'},devDependencies:{b:'^2.0.0'}};
  assert.doesNotThrow(() => guard.manifest(JSON.stringify(before), JSON.stringify({...before,dependencies:{a:'^1.1.0'}})));
  for (const after of [{...before,scripts:{start:'other'}},{...before,dependencies:{}},{...before,dependencies:{},devDependencies:{...before.devDependencies,a:'^1.0.0'}}]) assert.throws(() => guard.manifest(JSON.stringify(before),JSON.stringify(after)));
});
test('workflow checks accept only action version changes', () => {
  const before = 'steps:\n  - uses: actions/checkout@v7\n  - run: npm ci';
  assert.doesNotThrow(() => guard.workflow(before,before.replace('@v7','@v7.0.1')));
  for(const after of [before.replace('@v7','@v8'),before.replace('npm ci','npm update'),before.replace('actions/checkout','other/action')]) assert.throws(() => guard.workflow(before,after));
});
function withRepository(runTest) {
  const dir = mkdtempSync(join(tmpdir(), 'dependency-guard-'));
  const git = (...args) => execFileSync('git', ['-C', dir, ...args], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
  const commit = (file, contents) => {
    writeFileSync(join(dir, file), contents);
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@localhost', 'commit', '--quiet',
      '-m', 'Update test fixture', '-m', `- Change ${file} for the dependency check`);
    return git('rev-parse', 'HEAD');
  };
  const run = (base, head) => execFileSync(process.execPath,
    [join(__dirname, 'check-dependency-update.cjs'), base, head], { cwd: dir, stdio: 'pipe' });
  const lock = version => JSON.stringify({
    lockfileVersion: 3, packages: { 'node_modules/a': { version } },
  });
  try {
    git('init', '--quiet');
    writeFileSync(join(dir, 'app.js'), 'original');
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { a: '^1.0.0' } }));
    writeFileSync(join(dir, 'BUILD_VERIFICATION.json'), '{"build":1}');
    const base = commit('package-lock.json', lock('1.0.0'));
    runTest({ base, git, commit, run, lock, dir });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('real commits reject source changes, added files and transitive downgrades', () => {
  withRepository(({ base, commit, run, lock, dir }) => {
    const safe = commit('package.json', JSON.stringify({ dependencies: { a: '^1.1.0' } }));
    assert.doesNotThrow(() => run(base, safe));
    const source = commit('app.js', 'modified');
    assert.throws(() => run(safe, source), /Unrelated file requires review: app.js/);
    const newer = commit('package-lock.json', lock('1.2.0'));
    const older = commit('package-lock.json', lock('1.1.0'));
    assert.throws(() => run(newer, older), /Dependency downgrade requires review/);
    mkdirSync(join(dir, 'data'));
    const data = commit('data/database.json', '{}');
    assert.throws(() => run(older, data), /Added, removed, or renamed file/);
  });
});

test('a build record changed only on main does not block a lockfile update', () => {
  withRepository(({ base, git, commit, run, lock }) => {
    const main = commit('BUILD_VERIFICATION.json', '{"build":2}');
    git('checkout', '--quiet', '--detach', base);
    const update = commit('package-lock.json', lock('1.1.0'));
    assert.doesNotThrow(() => run(main, update));
    assert.throws(() => run(main, base), /No dependency changes/);
    const unrelated = commit('BUILD_VERIFICATION.json', '{"build":3}');
    assert.throws(() => run(main, unrelated), /Unrelated file requires review: BUILD_VERIFICATION.json/);
  });
});

test('conflicting lockfile changes block merging without modifying the checkout', () => {
  withRepository(({ base, git, commit, run, lock }) => {
    const main = commit('package-lock.json', lock('1.2.0'));
    git('checkout', '--quiet', '--detach', base);
    const update = commit('package-lock.json', lock('1.1.0'));
    assert.throws(() => run(main, update), /merge-tree/);
    assert.equal(git('status', '--porcelain'), '');
    assert.equal(git('rev-parse', 'HEAD'), update);
  });
});

test('workflow permits only checked updates and keeps review separate from errors', () => {
  withRepository(({ base, commit, lock, dir }) => {
    const { readFileSync } = require('node:fs');
    const decide = (head, type = 'version-update:semver-patch') => {
      const output = join(dir, '.git', 'output');
      const summary = join(dir, '.git', 'summary');
      writeFileSync(output, '');
      writeFileSync(summary, '');
      execFileSync(process.execPath, [join(__dirname, 'check-dependency-update.cjs'), base, head, '--github-actions'], {
        cwd: dir, stdio: 'pipe',
        env: { ...process.env, UPDATE_TYPE: type, GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: summary },
      });
      return [readFileSync(output, 'utf8').trim(), readFileSync(summary, 'utf8')];
    };
    const patch = commit('package-lock.json', lock('1.0.1'));
    assert.deepEqual(decide(patch), ['eligible=true', '']);
    assert.equal(decide(patch, '')[0], '');
    assert.equal(decide(patch, 'version-update:semver-major')[0], '');
    const major = commit('package-lock.json', lock('2.0.0'));
    const [output, summary] = decide(major);
    assert.equal(output, '');
    assert.match(summary, /Major version change requires review/);
    assert.throws(() => decide(commit('app.js', 'modified')), /Unrelated file/);
  });
});

test('pinned action changes require review without reporting a broken update', () => {
  withRepository(({ base, commit, dir, run }) => {
    const { readFileSync } = require('node:fs');
    mkdirSync(join(dir, '.github', 'workflows'), { recursive: true });
    const before = 'steps:\n  - uses: actions/example@' + 'a'.repeat(40) + ' # v3\n';
    const start = commit('.github/workflows/test.yml', before);
    const update = commit('.github/workflows/test.yml', before.replace('a'.repeat(40), 'b'.repeat(40)));
    assert.throws(() => run(start, update), /verified upstream release review/);
    const output = join(dir, '.git', 'pinned-output'), summary = join(dir, '.git', 'pinned-summary');
    writeFileSync(output, ''); writeFileSync(summary, '');
    execFileSync(process.execPath, [join(__dirname, 'check-dependency-update.cjs'), start, update, '--github-actions'], {
      cwd: dir, stdio: 'pipe', env: { ...process.env, UPDATE_TYPE: 'version-update:semver-minor', GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: summary },
    });
    assert.equal(readFileSync(output, 'utf8'), '');
    assert.match(readFileSync(summary, 'utf8'), /Manual review required.*verified upstream release review/);
    const changed = commit('.github/workflows/test.yml', before.replace('a'.repeat(40), 'b'.repeat(40)) + '  - run: untrusted\n');
    assert.throws(() => run(start, changed));
  });
});
