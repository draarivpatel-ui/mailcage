import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODE,
  auditHeaders,
  encodeHeaderWord,
  sanitizeHeaderValue,
  validateHeaderName,
  MailCageError
} from '../src/index.mjs';
import { assertHasCode, assertNoControlOutput, base64OfText, codes } from './helpers.mjs';

const controlCodePoints = [
  ...Array.from({ length: 32 }, (_, index) => index),
  0x7f,
  ...Array.from({ length: 32 }, (_, index) => 0x80 + index)
];
for (const cp of controlCodePoints) {
  test('header audit rejects control U+' + cp.toString(16).padStart(4, '0'), () => {
    const report = auditHeaders({ Subject: 'a' + String.fromCharCode(cp) + 'b' });
    assert.equal(report.safe, false);
    assertHasCode(report, CODE.CONTROL_CHARACTER);
  });
}

const formatCodePoints = [
  0x00ad, 0x200b, 0x200c, 0x200d, 0x200e, 0x200f,
  0x202a, 0x202b, 0x202c, 0x202d, 0x202e,
  0x2060, 0x2061, 0x2062, 0x2063, 0x2064,
  0x2066, 0x2067, 0x2068, 0x2069, 0xfeff
];
for (const cp of formatCodePoints) {
  test('header audit rejects bidi or format U+' + cp.toString(16).padStart(4, '0'), () => {
    const report = auditHeaders({ Subject: 'a' + String.fromCharCode(cp) + 'b' });
    assert.equal(report.safe, false);
    assertHasCode(report, CODE.BIDI_CONTROL);
  });
}

test('header audit rejects unpaired high surrogate', () => {
  const report = auditHeaders({ Subject: 'a\ud800b' });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.UNPAIRED_SURROGATE);
});

test('header audit rejects unpaired low surrogate', () => {
  const report = auditHeaders({ Subject: 'a\udc00b' });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.UNPAIRED_SURROGATE);
});

const foldedCases = [
  'x\r\n Bcc: evil@example.com',
  'x\r\n\tBcc: evil@example.com',
  'x\r\n  Subject: second',
  'x\r\n X-Injected: yes'
];
for (const value of foldedCases) {
  test('folded header injection is critical ' + JSON.stringify(value), () => {
    const report = auditHeaders({ Subject: value });
    assert.equal(report.safe, false);
    assert.equal(report.risk, 'critical');
    assertHasCode(report, CODE.FOLDED_HEADER_INJECTION);
    assertHasCode(report, CODE.CRLF_INJECTION);
  });
}

const bareBreakCases = ['x\nBcc: evil@example.com', 'x\rBcc: evil@example.com', '\nBcc: evil@example.com', 'x\n', 'x\r'];
for (const value of bareBreakCases) {
  test('bare CR or LF is rejected ' + JSON.stringify(value), () => {
    const report = auditHeaders({ Subject: value });
    assert.equal(report.safe, false);
    assertHasCode(report, CODE.BARE_LINE_BREAK);
    assertHasCode(report, CODE.CRLF_INJECTION);
  });
}

const smugglingCases = [
  'x\n.\nMAIL FROM:<evil@example.com>',
  'x\r\n.\r\nRCPT TO:<victim@example.com>',
  'x\nDATA\n',
  'x\r\nEHLO attacker.test',
  'x\nHELO attacker.test',
  'x\nRSET\n',
  'x\nQUIT\n',
  'x\nVRFY root\n',
  'x\nEXPN admin\n',
  'x\nNOOP\n'
];
for (const value of smugglingCases) {
  test('SMTP smuggling shape is critical ' + JSON.stringify(value), () => {
    const report = auditHeaders({ Subject: value });
    assert.equal(report.safe, false);
    assertHasCode(report, CODE.SMTP_SMUGGLING);
  });
}

const sensitiveHeaders = ['From', 'Sender', 'Reply-To', 'Return-Path', 'Subject', 'Message-ID', 'Date', 'MIME-Version', 'Content-Type'];
for (const name of sensitiveHeaders) {
  test('duplicate security header is rejected for ' + name, () => {
    const report = auditHeaders([
      [name, 'one'],
      [name.toLowerCase(), 'two']
    ]);
    assert.equal(report.safe, false);
    assertHasCode(report, CODE.DUPLICATE_SECURITY_HEADER);
    assert.equal(report.stats.duplicateSecurityHeaders, 1);
  });
}

test('repeated nonsecurity header does not trigger the security duplicate rule', () => {
  const report = auditHeaders([
    ['Received', 'one'],
    ['received', 'two']
  ]);
  assert.equal(report.safe, true);
  assert.equal(report.findings.length, 0);
});

const validHeaderNames = ['Subject', 'X', 'X-Test', 'MIME-Version', 'Content-Type', 'x.custom', "X'quote", 'X+plus', 'X_under', 'X`tick', 'X|pipe', 'X~tilde', 'A0'];
for (const name of validHeaderNames) {
  test('valid header name accepted: ' + name, () => {
    const report = validateHeaderName(name);
    assert.equal(report.valid, true);
    assert.equal(report.safe, true);
    assert.equal(report.normalized, name.toLowerCase());
  });
}

const invalidHeaderNames = ['', 'Bad Name', 'Bad:Name', 'Bad\rName', 'Bad\nName', 'Bad\x00Name', 'Bad;Name', 'Bad,Name', 'Bad@Name', 'Bad(Name)', 'éheader', '[X]', '{X}', 'X/Y', 'X\\Y'];
for (const name of invalidHeaderNames) {
  test('invalid header name rejected: ' + JSON.stringify(name), () => {
    const report = validateHeaderName(name);
    assert.equal(report.valid, false);
    assert.equal(report.safe, false);
    assert.equal(report.normalized, null);
  });
}

test('overlong header name is rejected', () => {
  const report = validateHeaderName('x'.repeat(129));
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.HEADER_NAME_TOO_LONG);
});

test('nonstring header name is rejected as a report', () => {
  const report = validateHeaderName(null);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

const encodedInputs = ['hello', 'Grüße', 'ASCII text', '12345', 'safe subject', 'é', '日本語', 'a b'];
for (const input of encodedInputs) {
  test('strict encoded-word round trip is accepted: ' + input, () => {
    const token = encodeHeaderWord(input);
    assert.match(token, /^=\?UTF-8\?B\?[A-Za-z0-9+/]+={0,2}\?=$/);
    assert.ok(token.length <= 75);
    const report = auditHeaders({ Subject: token });
    assert.equal(report.safe, true);
    assert.equal(report.findings.length, 0);
  });
}

test('encoded-word encoder emits expected UTF-8 Base64', () => {
  assert.equal(encodeHeaderWord('Grüße'), '=?UTF-8?B?R3LDvMOfZQ==?=');
});

test('encoded-word encoder rejects empty input', () => {
  assert.throws(() => encodeHeaderWord(''), (error) => error instanceof MailCageError && error.code === CODE.INVALID_INPUT);
});

test('encoded-word encoder rejects control input', () => {
  assert.throws(() => encodeHeaderWord('a\nb'), (error) => error instanceof MailCageError && error.code === CODE.ENCODED_WORD_UNSAFE_CONTENT);
});

test('encoded-word encoder rejects bidi input', () => {
  assert.throws(() => encodeHeaderWord('a\u202eb'), (error) => error instanceof MailCageError && error.code === CODE.ENCODED_WORD_UNSAFE_CONTENT);
});

test('encoded-word encoder enforces 75 character limit', () => {
  assert.throws(() => encodeHeaderWord('x'.repeat(48)), (error) => error instanceof MailCageError && error.code === CODE.ENCODED_WORD_TOO_LONG);
});

test('valid Q encoded word is accepted', () => {
  const report = auditHeaders({ Subject: '=?UTF-8?Q?hello_world?=' });
  assert.equal(report.safe, true);
});

const malformedEncodedWords = [
  '=?UTF-8?B?aGVsbG8',
  '=?UTF-8?B??=',
  '=?UTF-16?B?aGVsbG8=?=',
  '=?UTF-8?X?aGVsbG8=?=',
  '=?UTF-8?B?!!!!?=',
  '=?UTF-8?B?aGVsbG8===?=',
  '=?UTF-8?Q?hello_=ZZ?=',
  '=?UTF-8?Q?hello?world?=',
  '=?UTF-8?B?' + 'A'.repeat(100) + '?=',
  '=?UTF-8?B?aGVs bG8=?=',
  '=?utf-8?B?aGVsbG8=?=extra=?',
  '=?UTF-8?B?/w==?='
];
for (const token of malformedEncodedWords) {
  test('unsafe encoded word is rejected ' + token.slice(0, 32), () => {
    const report = auditHeaders({ Subject: token });
    assert.equal(report.safe, false);
    assert.ok(codes(report).some((code) => code.startsWith('MAILCAGE_ENCODED_WORD')));
  });
}

test('encoded word with decoded LF is rejected', () => {
  const token = '=?UTF-8?B?' + base64OfText('a\nb') + '?=';
  const report = auditHeaders({ Subject: token });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.ENCODED_WORD_UNSAFE_CONTENT);
});

test('encoded word with decoded bidi control is rejected', () => {
  const token = '=?UTF-8?B?' + base64OfText('a\u202eb') + '?=';
  const report = auditHeaders({ Subject: token });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.ENCODED_WORD_UNSAFE_CONTENT);
});

test('encoded word with decoded NUL is rejected', () => {
  const token = '=?UTF-8?B?' + base64OfText('a\0b') + '?=';
  const report = auditHeaders({ Subject: token });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.ENCODED_WORD_UNSAFE_CONTENT);
});

test('sanitizeHeaderValue leaves safe text unchanged', () => {
  assert.equal(sanitizeHeaderValue('hello world'), 'hello world');
});

test('sanitizeHeaderValue neutralizes CRLF injection', () => {
  const output = sanitizeHeaderValue('hello\r\n Bcc: evil@example.com');
  assert.equal(output.includes('\r'), false);
  assert.equal(output.includes('\n'), false);
  assertNoControlOutput(output);
});

test('sanitizeHeaderValue neutralizes NUL and tab controls', () => {
  const output = sanitizeHeaderValue('a\0b\tc');
  assert.equal(output, 'a b c');
  assertNoControlOutput(output);
});

test('sanitizeHeaderValue removes bidi controls', () => {
  const output = sanitizeHeaderValue('a\u202ebc\u200d');
  assert.equal(output, 'abc');
  assertNoControlOutput(output);
});

test('sanitizeHeaderValue preserves a valid strict encoded word', () => {
  const token = encodeHeaderWord('hello');
  assert.equal(sanitizeHeaderValue(token), token);
});

test('sanitizeHeaderValue removes malformed encoded words', () => {
  const output = sanitizeHeaderValue('x =?UTF-8?B?!!!!?= y');
  assert.equal(output.includes('!!!!'), false);
  assert.equal(output.includes('[encoded-word-removed]'), true);
});

test('sanitizeHeaderValue truncates to configured byte limit', () => {
  const output = sanitizeHeaderValue('é'.repeat(100), { maxHeaderValueBytes: 20 });
  assert.ok(Buffer.byteLength(output, 'utf8') <= 20);
});

test('sanitizeHeaderValue rejects nonstring input with typed error', () => {
  assert.throws(() => sanitizeHeaderValue(null), (error) => error instanceof MailCageError && error.code === CODE.INVALID_INPUT);
});

test('raw valid header block is accepted', () => {
  const report = auditHeaders('From: alice@example.com\r\nSubject: hello');
  assert.equal(report.safe, true);
  assert.equal(report.stats.count, 2);
});

test('raw malformed line is rejected', () => {
  const report = auditHeaders('From: alice@example.com\r\nnot-a-header');
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.HEADER_NAME_INVALID);
});

test('raw smuggling shape is rejected', () => {
  const report = auditHeaders('Subject: x\n.\nMAIL FROM:<evil@example.com>');
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.SMTP_SMUGGLING);
});

test('tuple array preserves duplicate case variants', () => {
  const report = auditHeaders([['From', 'a@example.com'], ['from', 'b@example.com']]);
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.DUPLICATE_SECURITY_HEADER);
});

test('Map input is supported', () => {
  const report = auditHeaders(new Map([['Subject', 'hello']]));
  assert.equal(report.safe, true);
});

test('object array values preserve duplicates', () => {
  const report = auditHeaders({ Subject: ['one', 'two'] });
  assert.equal(report.safe, false);
  assert.equal(report.stats.count, 2);
});

test('invalid header input type is reported', () => {
  const report = auditHeaders(42);
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

test('header count limit is enforced', () => {
  const headers = {};
  for (let index = 0; index < 6; index += 1) headers['X-' + index] = 'x';
  const report = auditHeaders(headers, { maxHeaderCount: 5 });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.HEADER_COUNT_EXCEEDED);
});

test('header value byte limit is enforced', () => {
  const report = auditHeaders({ Subject: 'x'.repeat(101) }, { maxHeaderValueBytes: 100 });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.HEADER_VALUE_TOO_LONG);
});

test('header total byte limit is enforced', () => {
  const report = auditHeaders({ Subject: 'x'.repeat(90), 'X-Long': 'y'.repeat(90) }, { maxTotalHeaderBytes: 100 });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.HEADER_VALUE_TOO_LONG);
});

test('strict mode makes encoded unicode warning-free headers still safe', () => {
  const report = auditHeaders({ Subject: encodeHeaderWord('hello') }, { strict: true });
  assert.equal(report.safe, true);
});

test('header report is frozen', () => {
  const report = auditHeaders({ Subject: 'hello' });
  assert.equal(Object.isFrozen(report), true);
  assert.equal(Object.isFrozen(report.findings), true);
  assert.equal(Object.isFrozen(report.stats), true);
});
