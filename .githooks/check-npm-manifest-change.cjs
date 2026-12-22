const { execFileSync } = require('node:child_process');
const { isDeepStrictEqual } = require('node:util');
function git(...args) { return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
function withoutPresentationMetadata(value, filename) {
  const copy = structuredClone(value);
  delete copy.version;
  if (filename === 'package.json' && copy.build?.dmg && typeof copy.build.dmg === 'object') {
    for (const key of ['icon', 'background', 'backgroundColor', 'iconSize', 'iconTextSize', 'window', 'contents', 'title']) delete copy.build.dmg[key];
    if (!Object.keys(copy.build.dmg).length) delete copy.build.dmg;
  }
  if (filename !== 'package.json' && copy.packages && copy.packages['']) delete copy.packages[''].version;
  return copy;
}
function requiresReview(base, head) {
  const zero = '0'.repeat(40);
  const files = (base === zero ? git('ls-tree', '-r', '--name-only', '-z', head) : git('diff', '--name-only', '-z', base, head)).split('\0').filter(Boolean);
  for (const file of files) {
    const filename = file.split('/').at(-1);
    if (!['package.json', 'package-lock.json', 'npm-shrinkwrap.json'].includes(filename)) continue;
    if (base === zero) return true;
    try {
      const before = JSON.parse(git('show', `${base}:${file}`));
      const after = JSON.parse(git('show', `${head}:${file}`));
      if (!isDeepStrictEqual(withoutPresentationMetadata(before, filename), withoutPresentationMetadata(after, filename))) return true;
    } catch { return true; } // Added, removed or unreadable manifests require review.
  }
  return false;
}
module.exports = { requiresReview };
if (require.main === module) {
  try { process.exitCode = requiresReview(process.argv[2], process.argv[3]) ? 1 : 0; }
  catch (error) { console.error(`Cannot verify npm manifest changes: ${error.message}`); process.exitCode = 1; }
}
