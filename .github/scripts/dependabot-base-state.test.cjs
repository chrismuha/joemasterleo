const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const workflow = fs.readFileSync(path.join(__dirname, '../workflows/dependabot-auto-merge.yml'), 'utf8');
const guard = workflow.match(/if \[\[ "\$current_base" != "\$BASE_SHA" \]\]; then\n[\s\S]*?\n\s*fi/);

test('a stale main defers merging successfully without authorizing the stale commit', t => {
  assert.ok(guard, 'The exact-base merge protection must remain present');
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'dependabot-base-state-'));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  for (const [current, expected] of [['new-main', false], ['tested-main', true]]) {
    const script = `current_base=${current}\nBASE_SHA=tested-main\n${guard[0]}\nprintf 'merge-permitted'\n`;
    const result = spawnSync('bash', ['-e', '-c', script], { encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: path.join(folder, 'summary') } });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.includes('merge-permitted'), expected);
  }
  assert.ok(workflow.includes('--match-head-commit "$HEAD_SHA"'));
});
