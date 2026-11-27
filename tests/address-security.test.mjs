import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODE,
  MailCageError,
  normalizeEmailAddress,
  parseEmailAddress,
  validateEmailAddress,
  encodeHeaderWord
} from '../src/index.mjs';
import { assertHasCode, codes } from './helpers.mjs';

const validAddresses = [
  'user@example.com',
  'first.last@example.co.uk',
  'user+tag@example.com',
  'a@b.co',
  'USER@EXAMPLE.COM',
  'user_name@example.com',
  'user-name@example.com',
  'user%name@example.com',
  'user/name@example.com',
  'user=name@example.com',
  'user?name@example.com',
  'user^name@example.com',
  'user`name@example.com',
  'user{name}@example.com',
  'user|name@example.com',
  'user~name@example.com',
  "user'name@example.com",
  'user!name@example.com',
  'user#name@example.com',
  'user$name@example.com',
  'user&name@example.com',
  'user*name@example.com',
  'user@localhost',
  'user@example'
];
for (const address of validAddresses) {
  test('valid strict address accepted: ' + address, () => {
    const report = validateEmailAddress(address);
    assert.equal(report.valid, true, codes(report).join(','));
    assert.equal(report.safe, true, codes(report).join(','));
    assert.equal(report.normalized !== null, true);
  });
}

test('normalization lowercases domain but preserves local-part case', () => {
  assert.equal(normalizeEmailAddress('User@EXAMPLE.COM'), 'User@example.com');
});

test('parse returns structured address fields', () => {
  const parsed = parseEmailAddress('User Name <user@example.com>');
  assert.equal(parsed.localPart, 'user');
  assert.equal(parsed.domain, 'example.com');
  assert.equal(parsed.displayName, 'User Name');
  assert.equal(parsed.angleBrackets, true);
});

const invalidAddresses = [
  '',
  'plainaddress',
  'user@@example.com',
  'user@example@com',
  '@example.com',
  'user@',
  '.user@example.com',
  'user.@example.com',
  'us..er@example.com',
  '"user"@example.com',
  'u"ser@example.com',
  'user(comment)@example.com',
  '(comment)user@example.com',
  'user@(comment)example.com',
  '@a,@b:user@example.com',
  'user@[127.0.0.1]',
  'user@[IPv6:::1]',
  'user@.example.com',
  'user@example.com.',
  'user@example..com',
  'user@-example.com',
  'user@example-.com',
  'user@ex_ample.com',
  'user@exam ple.com',
  'user name@example.com',
  'user,name@example.com',
  'user;name@example.com',
  'user(name@example.com',
  'user)name@example.com',
  'user\\name@example.com',
  'user[at]example.com',
  'üser@example.com',
  'user@exam_ple.com',
  'user@example_com',
  'user@example,com'
];
for (const address of invalidAddresses) {
  test('invalid strict address rejected: ' + JSON.stringify(address), () => {
    const report = validateEmailAddress(address);
    assert.equal(report.valid, false, address);
    assert.equal(report.safe, false, address);
    assert.equal(report.normalized, null);
    assert.ok(report.findings.length > 0);
  });
}

test('quoted local part gets the specific typed finding', () => {
  const report = validateEmailAddress('"user"@example.com');
  assertHasCode(report, CODE.QUOTED_LOCAL_PART);
});

test('comment gets the specific typed finding', () => {
  const report = validateEmailAddress('user(comment)@example.com');
  assertHasCode(report, CODE.COMMENT_FORBIDDEN);
});

test('source route gets the specific typed finding', () => {
  const report = validateEmailAddress('@a,@b:user@example.com');
  assertHasCode(report, CODE.SOURCE_ROUTE_FORBIDDEN);
});

test('IP literal gets the specific typed finding', () => {
  const report = validateEmailAddress('user@[127.0.0.1]');
  assertHasCode(report, CODE.IP_LITERAL_DOMAIN);
});

test('non-ASCII local part gets the specific typed finding', () => {
  const report = validateEmailAddress('üser@example.com');
  assertHasCode(report, CODE.INTERNATIONALIZED_LOCAL_PART);
});

test('64 octet local part is accepted', () => {
  const local = 'a'.repeat(64);
  assert.equal(validateEmailAddress(local + '@example.com').valid, true);
});

test('65 octet local part is rejected', () => {
  const local = 'a'.repeat(65);
  const report = validateEmailAddress(local + '@example.com');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.LOCAL_PART_TOO_LONG);
});

test('63 octet domain label is accepted', () => {
  const domain = 'a'.repeat(63) + '.com';
  assert.equal(validateEmailAddress('user@' + domain).valid, true);
});

test('64 octet domain label is rejected', () => {
  const domain = 'a'.repeat(64) + '.com';
  const report = validateEmailAddress('user@' + domain);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DOMAIN_LABEL_TOO_LONG);
});

test('254 octet address boundary is accepted', () => {
  const local = 'a'.repeat(64);
  const domain = 'b'.repeat(63) + '.' + 'c'.repeat(63) + '.' + 'd'.repeat(61);
  const address = local + '@' + domain;
  assert.equal(Buffer.byteLength(address, 'utf8'), 254);
  assert.equal(validateEmailAddress(address).valid, true);
});

test('255 octet address boundary is rejected', () => {
  const local = 'a'.repeat(64);
  const domain = 'b'.repeat(63) + '.' + 'c'.repeat(63) + '.' + 'd'.repeat(62);
  const address = local + '@' + domain;
  assert.equal(Buffer.byteLength(address, 'utf8'), 255);
  const report = validateEmailAddress(address);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.ADDRESS_TOO_LONG);
});

test('address input byte cap is enforced before parsing', () => {
  const report = validateEmailAddress('a'.repeat(200) + '@example.com', { maxAddressInputBytes: 100 });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.ADDRESS_INPUT_TOO_LONG);
});

test('Unicode domain normalizes to punycode', () => {
  const report = validateEmailAddress('user@münchen.de');
  assert.equal(report.valid, true);
  assert.equal(report.normalized, 'user@xn--mnchen-3ya.de');
  assertHasCode(report, CODE.INTERNATIONALIZED_DOMAIN);
});

test('Unicode single-script Latin domain remains valid with a warning', () => {
  const report = validateEmailAddress('user@münchen.de');
  assert.equal(report.valid, true);
  assert.equal(report.safe, true);
  assert.equal(report.risk, 'medium');
});

test('punycode domain is detected and decoded for analysis', () => {
  const report = validateEmailAddress('user@xn--mnchen-3ya.de');
  assert.equal(report.valid, true);
  assert.equal(report.parsed.unicodeDomain, 'münchen.de');
  assertHasCode(report, CODE.PUNYCODE_DOMAIN);
});

test('punycode policy can reject punycode labels', () => {
  const report = validateEmailAddress('user@xn--mnchen-3ya.de', { allowPunycode: false });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.PUNYCODE_DOMAIN);
});

test('Unicode policy can reject Unicode labels', () => {
  const report = validateEmailAddress('user@münchen.de', { allowUnicodeDomain: false });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.INTERNATIONALIZED_DOMAIN);
});

test('Cyrillic lookalike script is detected', () => {
  const report = validateEmailAddress('user@а.com');
  assert.equal(report.valid, true);
  assertHasCode(report, CODE.CONFUSABLE_SCRIPT_DOMAIN);
});

test('mixed Latin and Cyrillic in one label is rejected', () => {
  const report = validateEmailAddress('user@aа.com');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.MIXED_SCRIPT_DOMAIN);
});

test('mixed Greek and Latin in one label is rejected', () => {
  const report = validateEmailAddress('user@μünchen.de');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.MIXED_SCRIPT_DOMAIN);
});

test('mixed Han and Hiragana in one label is rejected', () => {
  const report = validateEmailAddress('user@例え.jp');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.MIXED_SCRIPT_DOMAIN);
});

test('mixed-script policy can downgrade to a warning', () => {
  const report = validateEmailAddress('user@aа.com', { rejectMixedScript: false });
  assert.equal(report.valid, true);
  assert.equal(report.safe, true);
  assertHasCode(report, CODE.MIXED_SCRIPT_DOMAIN);
});

test('confusable script policy can be strict', () => {
  const report = validateEmailAddress('user@а.com', { rejectConfusableScript: true });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.CONFUSABLE_SCRIPT_DOMAIN);
});

test('strict mode makes punycode warning fail safe gate', () => {
  const report = validateEmailAddress('user@xn--mnchen-3ya.de', { strict: true });
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
});

test('strict parse throws for warning-level punycode', () => {
  assert.throws(() => parseEmailAddress('user@xn--mnchen-3ya.de', { strict: true }), (error) => error instanceof MailCageError);
});

test('Unicode domain with underscore is rejected', () => {
  const report = validateEmailAddress('user@mün_chen.de');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DOMAIN_LABEL_SYNTAX);
});

const validDisplayForms = [
  'User Name <user@example.com>',
  '"User Name" <user@example.com>',
  '<user@example.com>',
  '"User \\"Nick\\" Name" <user@example.com>',
  'Team Operations <ops@example.com>'
];
for (const input of validDisplayForms) {
  test('valid display form accepted: ' + input, () => {
    const report = validateEmailAddress(input);
    assert.equal(report.valid, true, codes(report).join(','));
  });
}

test('plain angle address has no display name', () => {
  const parsed = parseEmailAddress('<user@example.com>');
  assert.equal(parsed.displayName, null);
  assert.equal(parsed.angleBrackets, true);
});

const spoofCases = [
  '"admin@bank.com" <attacker@evil.test>',
  '"user@example.com" <attacker@example.com>',
  'admin@bank.com <attacker@evil.test>',
  '"security@example.org" <user@evil.example>'
];
for (const input of spoofCases) {
  test('display-name spoofing rejected: ' + input, () => {
    const report = validateEmailAddress(input);
    assert.equal(report.valid, false);
    assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
  });
}

test('encoded display-name spoofing is decoded and rejected', () => {
  const token = encodeHeaderWord('admin@bank.com');
  const input = '"' + token + '" <attacker@evil.test>';
  const report = validateEmailAddress(input);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
});

test('matching display address is informational rather than spoofing', () => {
  const report = validateEmailAddress('"user@example.com" <user@example.com>');
  assert.equal(report.valid, true);
  assert.equal(report.safe, true);
  assertHasCode(report, CODE.DISPLAY_NAME_CONTAINS_ADDRESS);
});

test('display spoofing policy can downgrade to warning', () => {
  const report = validateEmailAddress('"admin@bank.com" <attacker@evil.test>', { rejectDisplayNameSpoofing: false });
  assert.equal(report.valid, true);
  assert.equal(report.safe, true);
  assertHasCode(report, CODE.DISPLAY_NAME_SPOOFING);
});

const invalidDisplayForms = [
  '"admin@bank.com" <attacker@evil.test> <second@evil.test>',
  '<user@example.com> trailing',
  'User <user@example.com',
  'User user@example.com>',
  'User <>',
  'User < user@example.com>',
  'User <user@example.com >',
  '"Unclosed <user@example.com>',
  '"Bad \\x escape" <user@example.com>',
  'User\rName <user@example.com>',
  'User\nName <user@example.com>',
  'User\u202eName <user@example.com>',
  'User@Name <user@example.com>'
];
for (const input of invalidDisplayForms) {
  test('invalid display form rejected: ' + JSON.stringify(input), () => {
    const report = validateEmailAddress(input);
    assert.equal(report.valid, false);
    assert.equal(report.safe, false);
  });
}

test('multiple angle addresses get the specific typed finding', () => {
  const report = validateEmailAddress('<a@example.com> <b@example.com>');
  assertHasCode(report, CODE.MULTIPLE_ANGLE_ADDRESSES);
});

test('display-name byte cap is enforced', () => {
  const input = '"' + 'x'.repeat(80) + '" <user@example.com>';
  const report = validateEmailAddress(input, { maxDisplayNameBytes: 20 });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_INVALID);
});

test('display names can be disabled by policy', () => {
  const report = validateEmailAddress('User <user@example.com>', { allowDisplayName: false });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.DISPLAY_NAME_INVALID);
});

test('angle brackets can be required by policy', () => {
  const report = validateEmailAddress('user@example.com', { requireAngleBrackets: true });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.ADDRESS_SYNTAX);
});

test('control character in address input is rejected', () => {
  const report = validateEmailAddress('user@example.com\0');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.CONTROL_CHARACTER);
});

test('bidi override in address input is rejected', () => {
  const report = validateEmailAddress('\u202euser@example.com');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.BIDI_CONTROL);
});

test('unpaired surrogate in address input is rejected', () => {
  const report = validateEmailAddress('user\ud800@example.com');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.UNPAIRED_SURROGATE);
});

test('nonstring address input returns an invalid report', () => {
  const report = validateEmailAddress(null);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

test('parse throws typed error for invalid address', () => {
  assert.throws(() => parseEmailAddress('user@@example.com'), (error) => {
    assert.equal(error instanceof MailCageError, true);
    assert.equal(error.code, CODE.ADDRESS_SYNTAX);
    return true;
  });
});

test('parse returns findings on warning-level Unicode success', () => {
  const parsed = parseEmailAddress('user@münchen.de');
  assert.equal(parsed.normalized, 'user@xn--mnchen-3ya.de');
  assert.equal(parsed.findings.length > 0, true);
});

test('normalize throws for invalid input', () => {
  assert.throws(() => normalizeEmailAddress('user@[127.0.0.1]'), MailCageError);
});

test('address report and parsed object are frozen', () => {
  const report = validateEmailAddress('user@example.com');
  assert.equal(Object.isFrozen(report), true);
  assert.equal(Object.isFrozen(report.parsed), true);
  assert.equal(Object.isFrozen(report.findings), true);
});
