import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(root, 'bin', 'mailcage.mjs');

function run(args, input) {
  return spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    input,
    encoding: 'utf8'
  });
}

const good = run(['check-address', 'user@example.com', '--json']);
if (good.status !== 0 || !good.stdout.includes('"safe": true')) {
  console.error('CLI smoke failed for a safe address');
  process.exit(1);
}
const bad = run(['audit-spf', 'v=spf1 +all', '--json']);
if (bad.status !== 1 || !bad.stdout.includes('MAILCAGE_SPF_ALL_PASS')) {
  console.error('CLI smoke failed for an unsafe SPF record');
  process.exit(1);
}
const usage = run(['unknown-command']);
if (usage.status !== 2) {
  console.error('CLI smoke failed for usage handling');
  process.exit(1);
}
console.log('CLI smoke passed');
