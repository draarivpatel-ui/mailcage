import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODE,
  MailCageError,
  sanitizeContentDispositionFilename,
  validateMimeBoundary
} from '../src/index.mjs';
import { assertHasCode, assertNoControlOutput } from './helpers.mjs';

const validBoundaries = [
  'abc',
  '123',
  'boundary-abc',
  'a.b',
  'a/b',
  'a:b',
  'a=b',
  'a?b',
  'a+b',
  'a,b',
  'a_b',
  "a'b",
  'a(b)',
  'Aa0'
];
for (const boundary of validBoundaries) {
  test('valid MIME boundary accepted: ' + boundary, () => {
    const report = validateMimeBoundary(boundary);
    assert.equal(report.valid, true);
    assert.equal(report.safe, true);
    assert.equal(report.normalized, boundary);
  });
}

test('70 character MIME boundary is accepted', () => {
  const boundary = 'a'.repeat(70);
  assert.equal(validateMimeBoundary(boundary).valid, true);
});

test('71 character MIME boundary is rejected', () => {
  const report = validateMimeBoundary('a'.repeat(71));
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.MIME_BOUNDARY_TOO_LONG);
});

test('custom MIME boundary length is enforced', () => {
  const report = validateMimeBoundary('abcde', { maxMimeBoundaryLength: 4 });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.MIME_BOUNDARY_TOO_LONG);
});

const invalidBoundaries = [
  '',
  'bad boundary',
  'bad\tboundary',
  'bad\nboundary',
  'bad\rboundary',
  'bad\x00boundary',
  'bad"boundary',
  'bad;boundary',
  'bad[boundary',
  'bad]boundary',
  'bad\\boundary',
  'bad@boundary',
  'bad#boundary',
  'bad$boundary',
  'bad%boundary',
  'bad&boundary',
  'bad*boundary',
  'bad!boundary',
  'bad~boundary',
  'bad`boundary',
  'bad^boundary',
  'bad{boundary',
  'bad}boundary',
  'bad|boundary',
  'éboundary',
  'boundary\u202e',
  '--boundary',
  'boundary--',
  '----boundary'
];
for (const boundary of invalidBoundaries) {
  test('invalid MIME boundary rejected: ' + JSON.stringify(boundary), () => {
    const report = validateMimeBoundary(boundary);
    assert.equal(report.valid, false);
    assert.equal(report.safe, false);
    assert.equal(report.normalized, null);
  });
}

test('nonstring MIME boundary is rejected as a report', () => {
  const report = validateMimeBoundary(null);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

test('boundary report is frozen', () => {
  const report = validateMimeBoundary('abc');
  assert.equal(Object.isFrozen(report), true);
  assert.equal(Object.isFrozen(report.findings), true);
});

const filenameCases = [
  ['../../invoice.pdf.exe', 'invoice.pdf_exe'],
  ['..\\..\\evil.bat', 'evil_bat'],
  ['/etc/passwd', 'passwd'],
  ['folder/report.pdf', 'report.pdf'],
  ['NUL.txt', '_NUL.txt'],
  ['CON', '_CON'],
  ['aux.jpg', '_aux.jpg'],
  ['COM1.txt', '_COM1.txt'],
  ['lpt9.bin', '_lpt9.bin'],
  ['.env', 'env'],
  ['secret.txt...', 'secret.txt'],
  ['safe.pdf', 'safe.pdf'],
  ['résumé.pdf', 'résumé.pdf']
];
for (const [input, expected] of filenameCases) {
  test('filename sanitized exactly: ' + JSON.stringify(input), () => {
    assert.equal(sanitizeContentDispositionFilename(input), expected);
  });
}

const executableInputs = [
  'evil.exe', 'evil.bat', 'evil.cmd', 'evil.com', 'evil.scr', 'evil.pif', 'evil.msi',
  'evil.ps1', 'evil.vbs', 'evil.js', 'evil.wsf', 'evil.hta', 'evil.jar', 'evil.sh',
  'invoice.pdf.exe', 'photo.jpg.scr', 'document.docx.js'
];
for (const input of executableInputs) {
  test('executable filename extension is neutralized: ' + input, () => {
    const output = sanitizeContentDispositionFilename(input);
    assert.equal(/\.(exe|bat|cmd|com|scr|pif|msi|ps1|vbs|js|wsf|hta|jar|sh)$/i.test(output), false);
    assert.equal(output.includes('\x00'), false);
  });
}

test('path traversal cannot survive filename sanitization', () => {
  for (const input of ['../secret.txt', '..\\secret.txt', '../../etc/passwd', '..../....//evil.exe']) {
    const output = sanitizeContentDispositionFilename(input);
    assert.equal(output.includes('..'), false);
    assert.equal(output.includes('/'), false);
    assert.equal(output.includes('\\'), false);
  }
});

test('header parameter breakout characters are replaced', () => {
  const output = sanitizeContentDispositionFilename('a"; filename="evil.exe');
  assert.equal(output.includes('"'), false);
  assert.equal(output.includes(';'), false);
  assert.equal(output.includes('='), false);
});

test('controls and bidi characters are removed from filenames', () => {
  const output = sanitizeContentDispositionFilename('a\x00b\u202ec.txt');
  assertNoControlOutput(output);
  assert.equal(output, 'abc.txt');
});

test('empty path traversal result becomes download', () => {
  assert.equal(sanitizeContentDispositionFilename('../'), 'download');
});

test('empty filename becomes download', () => {
  assert.equal(sanitizeContentDispositionFilename(''), 'download');
});

test('dangerous-only filename becomes safe nonempty output', () => {
  const output = sanitizeContentDispositionFilename(';;;');
  assert.equal(output.length > 0, true);
  assert.equal(output.includes(';'), false);
});

test('filename byte truncation is enforced', () => {
  const output = sanitizeContentDispositionFilename('é'.repeat(200) + '.txt', { maxFilenameBytes: 40 });
  assert.ok(Buffer.byteLength(output, 'utf8') <= 40);
});

test('filename truncation does not leave trailing dot or space', () => {
  const output = sanitizeContentDispositionFilename('a'.repeat(95) + ' .txt', { maxFilenameBytes: 96 });
  assert.equal(/[ .]$/.test(output), false);
});

test('double extension executable spoof is not visually preserved', () => {
  const output = sanitizeContentDispositionFilename('invoice.pdf.exe');
  assert.equal(output.endsWith('.exe'), false);
  assert.equal(output, 'invoice.pdf_exe');
});

test('Windows reserved names remain neutral after truncation', () => {
  const output = sanitizeContentDispositionFilename('NUL.txt', { maxFilenameBytes: 20 });
  assert.equal(output.startsWith('_'), true);
});

test('sanitizeContentDispositionFilename rejects nonstring input', () => {
  assert.throws(() => sanitizeContentDispositionFilename(null), (error) => error instanceof MailCageError && error.code === CODE.INVALID_INPUT);
});

test('filename sanitizer handles mixed slash types', () => {
  const output = sanitizeContentDispositionFilename('c:/temp\\invoice.pdf');
  assert.equal(output, 'invoice.pdf');
});

test('filename sanitizer collapses whitespace', () => {
  const output = sanitizeContentDispositionFilename('my   file   name.txt');
  assert.equal(output, 'my file name.txt');
});

test('filename sanitizer strips trailing spaces', () => {
  const output = sanitizeContentDispositionFilename('file.txt   ');
  assert.equal(output, 'file.txt');
});
