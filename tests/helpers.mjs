import assert from 'node:assert/strict';

export function codes(report) {
  return report.findings.map((finding) => finding.code);
}

export function hasCode(report, code) {
  return codes(report).includes(code);
}

export function assertHasCode(report, code) {
  assert.ok(hasCode(report, code), 'expected ' + code + ' in ' + codes(report).join(','));
}

export function assertNoControlOutput(value) {
  assert.equal(/[\u0000-\u001F\u007F-\u009F\u00AD\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/u.test(value), false);
}

export function base64OfText(text) {
  return Buffer.from(text, 'utf8').toString('base64');
}

function concatBytes(parts) {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const output = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
}

function derLength(length) {
  if (length < 128) return new Uint8Array([length]);
  const bytes = [];
  let remaining = length;
  while (remaining > 0) {
    bytes.unshift(remaining & 255);
    remaining = Math.floor(remaining / 256);
  }
  return new Uint8Array([0x80 + bytes.length, ...bytes]);
}

function derTlv(tag, content) {
  return concatBytes([new Uint8Array([tag]), derLength(content.length), content]);
}

function derInteger(content) {
  const bytes = Array.from(content);
  if (bytes.length === 0) bytes.push(0);
  if ((bytes[0] & 0x80) !== 0) bytes.unshift(0);
  return derTlv(0x02, new Uint8Array(bytes));
}

export function rsaPublicKeyDer(modulusBytes) {
  const modulus = new Uint8Array(modulusBytes);
  modulus[0] = 0x80;
  for (let index = 1; index < modulus.length; index += 1) modulus[index] = (index * 37 + 11) & 255;
  const exponent = new Uint8Array([1, 0, 1]);
  const sequence = concatBytes([derInteger(modulus), derInteger(exponent)]);
  return derTlv(0x30, sequence);
}

export function base64OfBytes(bytes) {
  return Buffer.from(bytes).toString('base64');
}

export function repeat(count, factory) {
  return Array.from({ length: count }, (_, index) => factory(index));
}
