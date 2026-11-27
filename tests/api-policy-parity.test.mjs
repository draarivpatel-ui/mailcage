import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import mailcage, {
  CODE,
  MAILCAGE_DEFAULT_POLICY,
  MAILCAGE_ERROR_CODES,
  MAILCAGE_VERSION,
  MailCageError,
  auditDkimRecord,
  auditDmarcRecord,
  auditHeaders,
  auditMailPolicy,
  auditSpfRecord,
  createMailPolicy,
  encodeHeaderWord,
  normalizeEmailAddress,
  parseEmailAddress,
  sanitizeContentDispositionFilename,
  sanitizeHeaderValue,
  validateEmailAddress,
  validateHeaderName,
  validateMimeBoundary
} from '../src/index.mjs';
import { assertHasCode } from './helpers.mjs';

const require = createRequire(import.meta.url);
const cjs = require('../cjs/index.cjs');

test('version is 1.0.0', () => {
  assert.equal(MAILCAGE_VERSION, '1.0.0');
});

test('default export exposes the public API', () => {
  for (const name of [
    'MAILCAGE_VERSION', 'MAILCAGE_ERROR_CODES', 'MAILCAGE_DEFAULT_POLICY', 'CODE', 'MailCageError',
    'parseEmailAddress', 'validateEmailAddress', 'normalizeEmailAddress', 'validateHeaderName',
    'sanitizeHeaderValue', 'encodeHeaderWord', 'auditHeaders', 'validateMimeBoundary',
    'sanitizeContentDispositionFilename', 'auditSpfRecord', 'auditDmarcRecord', 'auditDkimRecord',
    'auditMailPolicy', 'createMailPolicy'
  ]) {
    assert.equal(typeof mailcage[name] !== 'undefined', true, name);
  }
});

test('CODE aliases MAILCAGE_ERROR_CODES', () => {
  assert.equal(CODE, MAILCAGE_ERROR_CODES);
});

test('error codes use the MAILCAGE prefix', () => {
  for (const value of Object.values(MAILCAGE_ERROR_CODES)) {
    assert.equal(value.startsWith('MAILCAGE_'), true);
  }
});

test('MailCageError carries code reason and details', () => {
  const error = new MailCageError(CODE.INVALID_INPUT, 'bad input', { position: 3, limit: 9 });
  assert.equal(error.name, 'MailCageError');
  assert.equal(error.code, CODE.INVALID_INPUT);
  assert.equal(error.reason, 'bad input');
  assert.equal(error.position, 3);
  assert.equal(error.limit, 9);
  assert.equal(error.toJSON().code, CODE.INVALID_INPUT);
});

test('default policy is frozen', () => {
  assert.equal(Object.isFrozen(MAILCAGE_DEFAULT_POLICY), true);
  assert.throws(() => {
    MAILCAGE_DEFAULT_POLICY.strict = true;
  }, TypeError);
});

const invalidOptionObjects = [
  { unknown: true },
  { strict: 'yes' },
  { maxHeaderCount: -1 },
  { maxHeaderCount: 1.5 },
  { maxHeaderCount: Number.MAX_SAFE_INTEGER + 1 },
  { allowPunycode: 1 },
  []
];
for (const options of invalidOptionObjects) {
  test('invalid options are rejected: ' + JSON.stringify(options), () => {
    assert.throws(() => validateEmailAddress('user@example.com', options), (error) => error instanceof MailCageError && error.code === CODE.INVALID_OPTIONS);
  });
}

test('createMailPolicy returns a frozen instance', () => {
  const policy = createMailPolicy({ strict: true, allowPunycode: false });
  assert.equal(Object.isFrozen(policy), true);
  assert.equal(Object.isFrozen(policy.options), true);
  assert.equal(policy.options.strict, true);
});

test('policy applies allowPunycode default', () => {
  const policy = createMailPolicy({ allowPunycode: false });
  const report = policy.validateEmailAddress('user@xn--mnchen-3ya.de');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.PUNYCODE_DOMAIN);
});

test('policy strict mode makes warnings unsafe', () => {
  const policy = createMailPolicy({ strict: true });
  const report = policy.validateEmailAddress('user@münchen.de');
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
});

test('policy per-call override does not mutate policy', () => {
  const policy = createMailPolicy({ allowPunycode: false });
  const report = policy.validateEmailAddress('user@xn--mnchen-3ya.de', { allowPunycode: true });
  assert.equal(report.valid, true);
  assert.equal(policy.options.allowPunycode, false);
});

test('policy methods cover the public API', () => {
  const policy = createMailPolicy();
  assert.equal(policy.validateEmailAddress('user@example.com').safe, true);
  assert.equal(policy.validateHeaderName('Subject').safe, true);
  assert.equal(policy.auditHeaders({ Subject: 'x' }).safe, true);
  assert.equal(policy.validateMimeBoundary('abc').safe, true);
  assert.equal(policy.auditSpfRecord('v=spf1 -all').safe, true);
  assert.equal(policy.auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:a@example.com').safe, true);
  assert.equal(policy.sanitizeHeaderValue('x'), 'x');
  assert.equal(policy.encodeHeaderWord('x'), encodeHeaderWord('x'));
  assert.equal(policy.sanitizeContentDispositionFilename('x.txt'), 'x.txt');
});

test('integrated policy audit combines section findings', () => {
  const report = auditMailPolicy({
    address: '"admin@bank.com" <attacker@evil.test>',
    headers: { Subject: 'x\r\n Bcc: evil@example.com' },
    spf: 'v=spf1 +all',
    dmarc: 'v=DMARC1; p=none',
    dkim: 'v=DKIM1; p='
  });
  assert.equal(report.safe, false);
  assert.equal(report.sections.address.safe, false);
  assert.equal(report.sections.headers.safe, false);
  assert.equal(report.sections.spf.safe, false);
  assert.ok(report.findings.some((finding) => finding.section === 'address'));
  assert.ok(report.findings.some((finding) => finding.section === 'headers'));
  assert.ok(report.findings.some((finding) => finding.section === 'spf'));
});

test('integrated policy audit can be clean', () => {
  const report = auditMailPolicy({
    address: 'user@example.com',
    headers: { Subject: 'hello' },
    spf: 'v=spf1 -all',
    dmarc: 'v=DMARC1; p=reject; rua=mailto:a@example.com'
  });
  assert.equal(report.safe, true);
  assert.equal(report.stats.sections, 4);
});

test('integrated policy audit rejects nonobject input as a report', () => {
  const report = auditMailPolicy(null);
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

test('policy integrated audit uses configured strict mode', () => {
  const policy = createMailPolicy({ strict: true });
  const report = policy.auditMailPolicy({ dmarc: 'v=DMARC1; p=none; rua=mailto:a@example.com' });
  assert.equal(report.safe, false);
});

test('finding limit is enforced', () => {
  const headers = {};
  for (let index = 0; index < 10; index += 1) headers['X Bad ' + index] = 'x';
  const report = auditHeaders(headers, { maxFindings: 3 });
  assert.equal(report.findings.length, 4);
  assert.equal(report.findings[3].code, CODE.RESOURCE_LIMIT);
});

test('large header value is bounded and reported', () => {
  const report = auditHeaders({ Subject: 'x'.repeat(5000) }, { maxHeaderValueBytes: 1000 });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.HEADER_VALUE_TOO_LONG);
});

test('large address input is bounded and reported', () => {
  const report = validateEmailAddress('a'.repeat(5000) + '@example.com');
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.ADDRESS_INPUT_TOO_LONG);
});

test('large SPF record is bounded and reported', () => {
  const report = auditSpfRecord('v=spf1 ' + 'include:example.com '.repeat(200) + '-all');
  assert.equal(report.findings.length > 0, true);
});

test('audits do not mutate object input', () => {
  const headers = { Subject: 'hello' };
  const before = structuredClone(headers);
  auditHeaders(headers);
  assert.deepEqual(headers, before);
});

test('validators are deterministic across repeated calls', () => {
  const first = validateEmailAddress('user@münchen.de');
  const second = validateEmailAddress('user@münchen.de');
  assert.deepEqual(first, second);
});

test('parse normalize validate and encode functions are exported as functions', () => {
  for (const fn of [parseEmailAddress, validateEmailAddress, normalizeEmailAddress, validateHeaderName, sanitizeHeaderValue, encodeHeaderWord, auditHeaders, validateMimeBoundary, sanitizeContentDispositionFilename, auditSpfRecord, auditDmarcRecord, auditDkimRecord, auditMailPolicy, createMailPolicy]) {
    assert.equal(typeof fn, 'function');
  }
});

const parityCases = [
  ['address', () => validateEmailAddress('"admin@bank.com" <attacker@evil.test>')],
  ['headers', () => auditHeaders({ Subject: 'x\r\n Bcc: evil@example.com' })],
  ['spf', () => auditSpfRecord('v=spf1 +all')],
  ['dmarc', () => auditDmarcRecord('v=DMARC1; p=none')],
  ['dkim', () => auditDkimRecord('v=DKIM1; p=')],
  ['mime', () => validateMimeBoundary('bad boundary')]
];
for (const [name, run] of parityCases) {
  test('ESM and CJS findings parity for ' + name, () => {
    const esmReport = run();
    let cjsReport;
    if (name === 'address') cjsReport = cjs.validateEmailAddress('"admin@bank.com" <attacker@evil.test>');
    else if (name === 'headers') cjsReport = cjs.auditHeaders({ Subject: 'x\r\n Bcc: evil@example.com' });
    else if (name === 'spf') cjsReport = cjs.auditSpfRecord('v=spf1 +all');
    else if (name === 'dmarc') cjsReport = cjs.auditDmarcRecord('v=DMARC1; p=none');
    else if (name === 'dkim') cjsReport = cjs.auditDkimRecord('v=DKIM1; p=');
    else cjsReport = cjs.validateMimeBoundary('bad boundary');
    assert.deepEqual(cjsReport, esmReport);
  });
}

test('CJS default export points at the same API object', () => {
  assert.equal(cjs.default, cjs);
  assert.equal(cjs.MAILCAGE_VERSION, MAILCAGE_VERSION);
});

test('CJS encode and normalize parity', () => {
  assert.equal(cjs.encodeHeaderWord('Grüße'), encodeHeaderWord('Grüße'));
  assert.equal(cjs.normalizeEmailAddress('User@EXAMPLE.COM'), normalizeEmailAddress('User@EXAMPLE.COM'));
});

test('CJS error type parity', () => {
  assert.throws(() => cjs.parseEmailAddress('bad'), (error) => error instanceof cjs.MailCageError && error.code.startsWith('MAILCAGE_'));
});
