import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(root, 'bin', 'mailcage.mjs');

function run(args, input = '') {
  return spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    input,
    encoding: 'utf8',
    timeout: 10000
  });
}

function json(result) {
  return JSON.parse(result.stdout);
}

test('CLI help exits zero', () => {
  const result = run(['--help']);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /check-address/);
});

test('CLI version exits zero', () => {
  const result = run(['--version']);
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), '1.0.0');
});

test('CLI missing command exits two', () => {
  const result = run([]);
  assert.equal(result.status, 2);
});

test('CLI unknown command exits two', () => {
  const result = run(['not-a-command']);
  assert.equal(result.status, 2);
});

test('CLI unknown option exits two', () => {
  const result = run(['check-address', 'user@example.com', '--bogus']);
  assert.equal(result.status, 2);
});

test('check-address safe exits zero', () => {
  const result = run(['check-address', 'user@example.com']);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /address: safe/);
});

test('check-address unsafe exits one', () => {
  const result = run(['check-address', 'user@[127.0.0.1]']);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /address: unsafe/);
});

test('check-address JSON exits zero and parses', () => {
  const result = run(['check-address', 'user@example.com', '--json']);
  assert.equal(result.status, 0);
  const report = json(result);
  assert.equal(report.safe, true);
  assert.equal(report.kind, 'email-address');
});

test('check-address JSON unsafe parses', () => {
  const result = run(['check-address', 'user@[127.0.0.1]', '--json']);
  assert.equal(result.status, 1);
  const report = json(result);
  assert.equal(report.safe, false);
  assert.equal(report.code, 'MAILCAGE_IP_LITERAL_DOMAIN');
});

test('check-address strict makes punycode warning exit one', () => {
  const result = run(['check-address', 'user@xn--mnchen-3ya.de', '--strict']);
  assert.equal(result.status, 1);
});

test('check-address default allows punycode warning', () => {
  const result = run(['check-address', 'user@xn--mnchen-3ya.de']);
  assert.equal(result.status, 0);
});

test('check-address can read from stdin', () => {
  const result = run(['check-address'], 'user@example.com');
  assert.equal(result.status, 0);
});

test('check-address missing input exits two', () => {
  const result = run(['check-address'], '');
  assert.equal(result.status, 2);
});

test('audit-spf safe exits zero', () => {
  const result = run(['audit-spf', 'v=spf1 -all']);
  assert.equal(result.status, 0);
});

test('audit-spf pass-all exits one', () => {
  const result = run(['audit-spf', 'v=spf1 +all']);
  assert.equal(result.status, 1);
});

test('audit-spf JSON includes lookup count', () => {
  const result = run(['audit-spf', 'v=spf1 include:_spf.example.com -all', '--json']);
  assert.equal(result.status, 0);
  assert.equal(json(result).parsed.lookupCount, 1);
});

test('audit-spf strict makes missing terminal warning exit one', () => {
  const result = run(['audit-spf', 'v=spf1 ip4:192.0.2.1', '--strict']);
  assert.equal(result.status, 1);
});

test('audit-spf default missing terminal warning exits zero', () => {
  const result = run(['audit-spf', 'v=spf1 ip4:192.0.2.1']);
  assert.equal(result.status, 0);
});

test('audit-spf can read from stdin', () => {
  const result = run(['audit-spf'], 'v=spf1 -all');
  assert.equal(result.status, 0);
});

test('audit-spf missing input exits two', () => {
  const result = run(['audit-spf'], '');
  assert.equal(result.status, 2);
});

test('audit-dmarc safe exits zero', () => {
  const result = run(['audit-dmarc', 'v=DMARC1; p=reject; rua=mailto:a@example.com']);
  assert.equal(result.status, 0);
});

test('audit-dmarc p none default exits zero with warning', () => {
  const result = run(['audit-dmarc', 'v=DMARC1; p=none; rua=mailto:a@example.com']);
  assert.equal(result.status, 0);
});

test('audit-dmarc p none strict exits one', () => {
  const result = run(['audit-dmarc', 'v=DMARC1; p=none; rua=mailto:a@example.com', '--strict']);
  assert.equal(result.status, 1);
});

test('audit-dmarc malformed URI exits one', () => {
  const result = run(['audit-dmarc', 'v=DMARC1; p=reject; rua=https://example.com']);
  assert.equal(result.status, 1);
});

test('audit-dmarc JSON parses', () => {
  const result = run(['audit-dmarc', 'v=DMARC1; p=reject; rua=mailto:a@example.com', '--json']);
  assert.equal(json(result).parsed.effectivePolicy, 'reject');
});

test('audit-dkim strong key shape exits one only when key is unsafe', () => {
  const revoked = run(['audit-dkim', 'v=DKIM1; p=']);
  assert.equal(revoked.status, 0);
});

test('audit-dkim revoked strict exits one', () => {
  const result = run(['audit-dkim', 'v=DKIM1; p=', '--strict']);
  assert.equal(result.status, 1);
});

test('audit-dkim invalid base64 exits one', () => {
  const result = run(['audit-dkim', 'v=DKIM1; k=rsa; p=!invalid']);
  assert.equal(result.status, 1);
});

test('audit-dkim JSON parses', () => {
  const result = run(['audit-dkim', 'v=DKIM1; p=', '--json']);
  assert.equal(json(result).parsed.revoked, true);
});

test('audit-headers JSON object safe exits zero', () => {
  const result = run(['audit-headers', '{"Subject":"hello","From":"a@example.com"}']);
  assert.equal(result.status, 0);
});

test('audit-headers JSON object injection exits one', () => {
  const value = JSON.stringify({ Subject: 'x\r\n Bcc: evil@example.com' });
  const result = run(['audit-headers', value]);
  assert.equal(result.status, 1);
});

test('audit-headers raw block safe exits zero', () => {
  const result = run(['audit-headers'], 'From: a@example.com\r\nSubject: hello');
  assert.equal(result.status, 0);
});

test('audit-headers raw smuggling exits one', () => {
  const result = run(['audit-headers'], 'Subject: x\n.\nMAIL FROM:<evil@example.com>');
  assert.equal(result.status, 1);
});

test('audit-headers JSON output parses', () => {
  const result = run(['audit-headers', '{"Subject":"hello"}', '--json']);
  assert.equal(result.status, 0);
  assert.equal(json(result).kind, 'headers');
});

test('audit-headers missing input exits two', () => {
  const result = run(['audit-headers'], '');
  assert.equal(result.status, 2);
});

test('audit-policy clean JSON exits zero', () => {
  const input = JSON.stringify({ address: 'user@example.com', spf: 'v=spf1 -all' });
  const result = run(['audit-policy', input]);
  assert.equal(result.status, 0);
});

test('audit-policy unsafe JSON exits one', () => {
  const input = JSON.stringify({ spf: 'v=spf1 +all' });
  const result = run(['audit-policy', input]);
  assert.equal(result.status, 1);
});

test('audit-policy JSON output parses sections', () => {
  const input = JSON.stringify({ address: 'user@example.com', spf: 'v=spf1 -all' });
  const result = run(['audit-policy', input, '--json']);
  const report = json(result);
  assert.equal(report.stats.sections, 2);
  assert.equal(report.sections.spf.safe, true);
});

test('audit-policy malformed JSON exits two', () => {
  const result = run(['audit-policy', '{bad']);
  assert.equal(result.status, 2);
});

test('audit-policy nonobject JSON exits two', () => {
  const result = run(['audit-policy', '[]']);
  assert.equal(result.status, 2);
});

test('audit-policy can read JSON from stdin', () => {
  const result = run(['audit-policy'], JSON.stringify({ spf: 'v=spf1 -all' }));
  assert.equal(result.status, 0);
});

test('plain output includes risk and score', () => {
  const result = run(['audit-spf', 'v=spf1 -all']);
  assert.match(result.stdout, /risk: safe/);
  assert.match(result.stdout, /score: 100/);
});

test('JSON output neutralizes bidirectional controls in echoed input', () => {
  const result = run(['check-address', '\u202euser@example.com', '--json']);
  assert.equal(result.status, 1);
  assert.equal(result.stdout.includes('\u202e'), false);
  const report = json(result);
  assert.equal(report.safe, false);
});

test('stderr neutralizes control characters in command text', () => {
  const result = run(['bad\u202ecommand']);
  assert.equal(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/u.test(result.stderr), false);
});

test('CLI failure never prints a stack trace', () => {
  const result = run(['audit-policy', '{bad']);
  assert.equal(result.stderr.includes('    at '), false);
});
