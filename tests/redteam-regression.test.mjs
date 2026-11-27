import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CODE,
  auditDkimRecord,
  auditDmarcRecord,
  auditHeaders,
  auditSpfRecord,
  encodeHeaderWord,
  sanitizeContentDispositionFilename,
  validateEmailAddress,
  validateHeaderName,
  validateMimeBoundary
} from '../src/index.mjs';
import { assertHasCode, base64OfText, codes } from './helpers.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(root, 'bin', 'mailcage.mjs');

function runCli(args, input) {
  return spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    input,
    encoding: 'utf8'
  });
}

test('prototype collision header names are forbidden case-insensitively', () => {
  for (const name of ['__proto__', 'constructor', 'toString', 'Prototype', 'valueOf']) {
    const report = validateHeaderName(name);
    assert.equal(report.valid, false, name);
    assertHasCode(report, CODE.HEADER_NAME_FORBIDDEN);
  }
});

test('prototype collision keys in structured headers do not pass clean', () => {
  for (const name of ['__proto__', 'constructor', 'toString']) {
    const report = auditHeaders(JSON.parse('{"' + name + '":"x"}'));
    assert.equal(report.safe, false, name);
    assertHasCode(report, CODE.HEADER_NAME_FORBIDDEN);
  }
});

test('prototype collision names in raw headers are rejected', () => {
  const report = auditHeaders('constructor: x\r\nSubject: hello');
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.HEADER_NAME_FORBIDDEN);
});

test('Unicode format and line separator controls are rejected in headers', () => {
  for (const cp of [0x061c, 0x206a, 0x206f, 0xfff9, 0xfffb, 0x2028, 0x2029]) {
    const report = auditHeaders({ Subject: 'a' + String.fromCodePoint(cp) + 'b' });
    assert.equal(report.safe, false, cp.toString(16));
    assertHasCode(report, CODE.BIDI_CONTROL);
  }
});

test('encoded words cannot hide newly covered Unicode format controls', () => {
  const token = '=?UTF-8?B?' + base64OfText('a' + String.fromCodePoint(0x206a) + 'b') + '?=';
  const report = auditHeaders({ Subject: token });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.ENCODED_WORD_UNSAFE_CONTENT);
});

test('filename sanitizer removes all Unicode format and line separator controls', () => {
  const output = sanitizeContentDispositionFilename('a' + String.fromCodePoint(0x206a) + 'b' + String.fromCodePoint(0x2028) + 'c.txt');
  assert.equal(/[\p{Cf}\u2028\u2029]/u.test(output), false);
  assert.equal(output, 'abc.txt');
});

test('adjacent encoded words are joined before display spoof detection', () => {
  const first = encodeHeaderWord('admin');
  const second = encodeHeaderWord('@bank.com');
  const report = validateEmailAddress('"' + first + ' ' + second + '" <attacker@evil.test>');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
});

test('literal prefixes do not defeat adjacent encoded-word joining', () => {
  const first = encodeHeaderWord('admin');
  const second = encodeHeaderWord('@bank.com');
  const report = validateEmailAddress('"x ' + first + ' ' + second + '" <attacker@evil.test>');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
});

test('single-label email-like display names are detected as spoofing', () => {
  const report = validateEmailAddress('"admin@bank" <attacker@evil.test>');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
});

test('Unicode email-like display names are detected as spoofing', () => {
  const report = validateEmailAddress('"admin@münchen.de" <attacker@evil.test>');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
});

test('split Unicode encoded words cannot bypass display spoof detection', () => {
  const first = encodeHeaderWord('admin@münchen');
  const second = encodeHeaderWord('.de');
  const report = validateEmailAddress('"' + first + ' ' + second + '" <attacker@evil.test>');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
});

test('matching Unicode and punycode display addresses are not spoofing', () => {
  const report = validateEmailAddress('"admin@münchen.de" <admin@xn--mnchen-3ya.de>');
  assert.equal(codes(report).includes(CODE.DISPLAY_NAME_SPOOFING), false, codes(report).join(','));
  assertHasCode(report, CODE.DISPLAY_NAME_CONTAINS_ADDRESS);
});

test('noncanonical and control-decoding punycode labels are rejected', () => {
  for (const label of ['xn--a', 'xn--abc', 'xn---a', 'xn--example']) {
    const report = validateEmailAddress('user@' + label + '.com');
    assert.equal(report.valid, false, label);
    assertHasCode(report, CODE.DOMAIN_LABEL_SYNTAX);
  }
});

test('punycode labels decoding to emoji or compatibility characters are rejected', () => {
  for (const label of ['xn--ls8h', 'xn--im6c']) {
    const report = validateEmailAddress('user@' + label + '.com');
    assert.equal(report.valid, false, label);
    assertHasCode(report, CODE.DOMAIN_LABEL_SYNTAX);
  }
});

test('uppercase Unicode domain letters normalize to lowercase canonical punycode', () => {
  assert.equal(validateEmailAddress('user@MÜNCHEN.de').normalized, 'user@xn--mnchen-3ya.de');
  assert.equal(validateEmailAddress('user@ΑΒΓ.de').normalized, 'user@xn--mxacd.de');
  assert.equal(validateEmailAddress('user@ΣΣΣ.de').normalized, validateEmailAddress('user@σσσ.de').normalized);
});

test('compatibility-sensitive Unicode domain labels are rejected', () => {
  for (const domain of ['ﬀ.com', 'ｆａｃｅｂｏｏｋ.com']) {
    const report = validateEmailAddress('user@' + domain);
    assert.equal(report.valid, false, domain);
    assertHasCode(report, CODE.DOMAIN_LABEL_SYNTAX);
  }
});

test('double-hyphen MIME boundary collision shapes are rejected', () => {
  for (const boundary of ['--x', 'x--', '----boundary']) {
    const report = validateMimeBoundary(boundary);
    assert.equal(report.valid, false, boundary);
    assertHasCode(report, CODE.MIME_BOUNDARY_CHARACTER);
  }
});

test('additional executable and script extensions are neutralized', () => {
  const extensions = ['msc', 'sct', 'shb', 'shs', 'msix', 'application', 'appref-ms', 'inf', 'wsc', 'ps1xml'];
  for (const extension of extensions) {
    const output = sanitizeContentDispositionFilename('evil.' + extension);
    assert.equal(output.toLowerCase().endsWith('.' + extension), false, extension);
    assert.equal(output.includes('_'), true, extension);
  }
});

test('SPF zero-valued macro transformers are rejected', () => {
  for (const macro of ['%{i0}', '%{i00r}']) {
    const report = auditSpfRecord('v=spf1 exists:' + macro + '.example.com -all');
    assert.equal(report.valid, false, macro);
    assertHasCode(report, CODE.SPF_DOMAIN_INVALID);
  }
});

test('SPF exp-only macro letters are rejected in record domain specs', () => {
  for (const macro of ['%{c}', '%{r}', '%{t}']) {
    const report = auditSpfRecord('v=spf1 exists:' + macro + '.example.com -all');
    assert.equal(report.valid, false, macro);
    assertHasCode(report, CODE.SPF_DOMAIN_INVALID);
  }
});

test('SPF valid macro transformer shapes remain accepted', () => {
  for (const macro of ['%{i}', '%{ir}', '%{i1}', '%{i1r}', '%{i01}', '%{i/}']) {
    const report = auditSpfRecord('v=spf1 exists:' + macro + '.example.com -all');
    assert.equal(report.valid, true, macro + ' ' + codes(report).join(','));
  }
});

test('SPF control characters invalidate records even in ignored modifiers', () => {
  const report = auditSpfRecord('v=spf1 unknown=a\x00b -all');
  assert.equal(report.valid, false);
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.CONTROL_CHARACTER);
});

test('SPF dual CIDR requires the double slash form', () => {
  assert.equal(auditSpfRecord('v=spf1 a/24/128 -all').valid, false);
  assert.equal(auditSpfRecord('v=spf1 mx/24/128 -all').valid, false);
  assert.equal(auditSpfRecord('v=spf1 a/24//128 -all').valid, true);
});

test('IPv4-embedded IPv6 requires six hexadecimal groups without compression', () => {
  assert.equal(auditSpfRecord('v=spf1 ip6:1:2:3:4:5:192.0.2.1 -all').valid, false);
  assert.equal(auditSpfRecord('v=spf1 ip6:1:2:3:4:5:6:192.0.2.1 -all').valid, true);
});

test('DMARC empty report URI and report format tags are invalid', () => {
  for (const fragment of ['ruf=', 'rf=']) {
    const report = auditDmarcRecord('v=DMARC1; p=reject; ' + fragment + '; rua=mailto:a@example.com');
    assert.equal(report.valid, false, fragment);
  }
});

test('DMARC report size accepts the uint64 maximum', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:a@example.com!18446744073709551615');
  assert.equal(report.valid, true, codes(report).join(','));
});

test('DMARC report size rejects values above uint64', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:a@example.com!18446744073709551616');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DMARC_URI_INVALID);
});

test('DKIM Ed25519 keys must decode to exactly 32 bytes', () => {
  for (const length of [31, 33]) {
    const key = Buffer.alloc(length, 7).toString('base64');
    const report = auditDkimRecord('v=DKIM1; k=ed25519; p=' + key);
    assert.equal(report.valid, false, String(length));
    assertHasCode(report, CODE.DKIM_TAG_VALUE_INVALID);
  }
});

test('DKIM Ed25519 exact 32 byte keys remain valid', () => {
  const key = Buffer.alloc(32, 7).toString('base64');
  const report = auditDkimRecord('v=DKIM1; k=ed25519; p=' + key);
  assert.equal(report.valid, true, codes(report).join(','));
  assert.equal(report.safe, true);
});

test('CLI stdin is bounded', () => {
  const result = runCli(['audit-spf'], 'x'.repeat(65537));
  assert.equal(result.status, 2);
  assert.equal(result.stderr.includes('MAILCAGE_RESOURCE_LIMIT'), true);
});

test('CLI stderr neutralizes newly covered format controls', () => {
  const result = runCli(['bad' + String.fromCodePoint(0x206a) + 'command']);
  assert.equal(/[\p{Cf}\u2028\u2029]/u.test(result.stderr), false);
});

test('a header named HELO is not confused with an SMTP command', () => {
  const report = auditHeaders('HELO: example.com\r\nSubject: hello');
  assert.equal(report.valid, true, codes(report).join(','));
  assert.equal(report.safe, true, codes(report).join(','));
});
