import test from 'node:test';
import assert from 'node:assert/strict';
import { CODE, auditDkimRecord, auditDmarcRecord } from '../src/index.mjs';
import { assertHasCode, base64OfBytes, codes, rsaPublicKeyDer } from './helpers.mjs';

const rsa2048 = base64OfBytes(rsaPublicKeyDer(256));
const rsa1024 = base64OfBytes(rsaPublicKeyDer(128));
const ed25519Key = base64OfBytes(new Uint8Array(32).fill(7));

const cleanDmarcRecords = [
  'v=DMARC1; p=reject; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; sp=reject; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; pct=100; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; adkim=s; aspf=s; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; adkim=r; aspf=r; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; fo=0; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; fo=1:d:s; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; rf=afrf; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; ri=86400; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; rua=mailto:a@example.com,mailto:b@example.com',
  'v=DMARC1; p=reject; rua=mailto:dmarc@example.com!10m',
  'v=DMARC1; p=reject; ruf=mailto:forensic@example.com; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=reject; sp=none; rua=mailto:dmarc@example.com',
  'v=DMARC1; p=quarantine; sp=reject; rua=mailto:dmarc@example.com'
];
for (const record of cleanDmarcRecords) {
  test('clean DMARC record accepted: ' + record, () => {
    const report = auditDmarcRecord(record);
    assert.equal(report.valid, true, codes(report).join(','));
    assert.equal(report.safe, true, codes(report).join(','));
  });
}

test('DMARC effective subdomain policy inherits p when sp is absent', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:dmarc@example.com');
  assert.equal(report.parsed.effectiveSubdomainPolicy, 'reject');
});

test('DMARC effective subdomain policy uses sp when present', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; sp=quarantine; rua=mailto:dmarc@example.com');
  assert.equal(report.parsed.effectiveSubdomainPolicy, 'quarantine');
});

test('DMARC parses multiple report URIs', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:a@example.com,mailto:b@example.com!5k');
  assert.equal(report.parsed.rua.length, 2);
  assert.equal(report.parsed.rua[1].size, '5k');
});

test('p=none is flagged', () => {
  const report = auditDmarcRecord('v=DMARC1; p=none; rua=mailto:dmarc@example.com');
  assertHasCode(report, CODE.DMARC_POLICY_NONE);
});

test('missing rua is flagged', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject');
  assertHasCode(report, CODE.DMARC_RUA_MISSING);
});

for (const pct of [0, 1, 50, 99]) {
  test('pct ' + pct + ' is flagged as partial enforcement', () => {
    const report = auditDmarcRecord('v=DMARC1; p=reject; pct=' + pct + '; rua=mailto:dmarc@example.com');
    assertHasCode(report, CODE.DMARC_PARTIAL_PERCENT);
  });
}

test('pct 100 is not flagged as partial enforcement', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; pct=100; rua=mailto:dmarc@example.com');
  assert.equal(codes(report).includes(CODE.DMARC_PARTIAL_PERCENT), false);
});

test('unknown DMARC tag is a warning', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; xfuture=value; rua=mailto:dmarc@example.com');
  assert.equal(report.valid, true);
  assertHasCode(report, CODE.DMARC_UNKNOWN_TAG);
});

test('DMARC version after another tag is a warning', () => {
  const report = auditDmarcRecord('p=reject; v=DMARC1; rua=mailto:dmarc@example.com');
  assert.equal(report.valid, true);
  assertHasCode(report, CODE.DMARC_VERSION_INVALID);
});

test('weaker DMARC subdomain policy is flagged', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; sp=none; rua=mailto:dmarc@example.com');
  assertHasCode(report, CODE.DMARC_SUBPOLICY_WEAKER);
});

test('stronger DMARC subdomain policy is not weaker', () => {
  const report = auditDmarcRecord('v=DMARC1; p=quarantine; sp=reject; rua=mailto:dmarc@example.com');
  assert.equal(codes(report).includes(CODE.DMARC_SUBPOLICY_WEAKER), false);
});

const invalidDmarcRecords = [
  '',
  'p=reject',
  'v=DMARC2; p=reject',
  'v=dmarc1; p=reject',
  'v=DMARC1',
  'v=DMARC1; p=invalid',
  'v=DMARC1; p=REJECTX',
  'v=DMARC1; p=reject; sp=invalid',
  'v=DMARC1; p=reject; pct=-1',
  'v=DMARC1; p=reject; pct=101',
  'v=DMARC1; p=reject; pct=abc',
  'v=DMARC1; p=reject; adkim=x',
  'v=DMARC1; p=reject; aspf=x',
  'v=DMARC1; p=reject; fo=x',
  'v=DMARC1; p=reject; fo=0:0',
  'v=DMARC1; p=reject; ri=0',
  'v=DMARC1; p=reject; ri=-1',
  'v=DMARC1; p=reject; ri=abc',
  'v=DMARC1; p=reject; rua=https://example.com',
  'v=DMARC1; p=reject; rua=mailto:not-an-address',
  'v=DMARC1; p=reject; rua=mailto:a@@example.com',
  'v=DMARC1; p=reject; rua=mailto:a@example.com!',
  'v=DMARC1; p=reject; rua=mailto:a@example.com!abc',
  'v=DMARC1; p=reject; rua=mailto:a@example.com!0',
  'v=DMARC1; p=reject; rua=mailto:a@example.com!1!2',
  'v=DMARC1; p=reject; rua=',
  'v=DMARC1; p=reject; p=quarantine',
  'v=DMARC1; p=reject;; rua=mailto:a@example.com',
  'v=DMARC1 p=reject',
  'vDMARC1; p=reject',
  'v=DMARC1; =reject'
];
for (const record of invalidDmarcRecords) {
  test('invalid DMARC record rejected: ' + JSON.stringify(record), () => {
    const report = auditDmarcRecord(record);
    assert.equal(report.valid, false, record + ' findings ' + codes(report).join(','));
  });
}

test('duplicate DMARC tag has specific finding', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; p=quarantine');
  assertHasCode(report, CODE.DMARC_DUPLICATE_TAG);
});

test('malformed DMARC mailto has specific finding', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; rua=https://example.com');
  assertHasCode(report, CODE.DMARC_URI_INVALID);
});

test('nonstring DMARC input is reported', () => {
  const report = auditDmarcRecord(null);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

test('strict mode makes p=none fail safe gate', () => {
  const report = auditDmarcRecord('v=DMARC1; p=none; rua=mailto:a@example.com', { strict: true });
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
});

test('DMARC report is frozen', () => {
  const report = auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:a@example.com');
  assert.equal(Object.isFrozen(report), true);
  assert.equal(Object.isFrozen(report.parsed), true);
  assert.equal(Object.isFrozen(report.parsed.rua), true);
});

test('strong RSA 2048 DKIM key is clean', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=' + rsa2048);
  assert.equal(report.valid, true, codes(report).join(','));
  assert.equal(report.safe, true, codes(report).join(','));
  assert.equal(report.parsed.modulusBits, 2048);
  assert.equal(report.findings.length, 0);
});

test('RSA modulus bit length is extracted from DER', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=' + rsa1024);
  assert.equal(report.parsed.modulusBits, 1024);
});

test('weak RSA 1024 DKIM key is flagged', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=' + rsa1024);
  assertHasCode(report, CODE.DKIM_WEAK_RSA_KEY);
});

test('short non-DER RSA material is flagged by length fallback', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=AAAA');
  assertHasCode(report, CODE.DKIM_WEAK_RSA_KEY);
  assertHasCode(report, CODE.DKIM_KEY_PARSE_UNUSUAL);
});

test('Ed25519 key is accepted', () => {
  const report = auditDkimRecord('v=DKIM1; k=ed25519; p=' + ed25519Key);
  assert.equal(report.valid, true);
  assert.equal(report.safe, true);
  assert.equal(report.parsed.keyBytes, 32);
});

test('short Ed25519 key is flagged', () => {
  const report = auditDkimRecord('v=DKIM1; k=ed25519; p=AAAA');
  assertHasCode(report, CODE.DKIM_TAG_VALUE_INVALID);
});

test('empty DKIM p value is a revocation finding', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=');
  assert.equal(report.parsed.revoked, true);
  assertHasCode(report, CODE.DKIM_KEY_REVOKED);
});

test('missing DKIM version is a warning', () => {
  const report = auditDkimRecord('k=rsa; p=' + rsa2048);
  assertHasCode(report, CODE.DKIM_VERSION_MISSING);
});

test('DKIM test mode t=y is flagged', () => {
  const report = auditDkimRecord('v=DKIM1; t=y; k=rsa; p=' + rsa2048);
  assertHasCode(report, CODE.DKIM_TEST_MODE);
});

test('DKIM strict subdomain flag t=s is accepted without test warning', () => {
  const report = auditDkimRecord('v=DKIM1; t=s; k=rsa; p=' + rsa2048);
  assert.equal(codes(report).includes(CODE.DKIM_TEST_MODE), false);
});

test('DKIM combined t=y:s is accepted and test mode flagged', () => {
  const report = auditDkimRecord('v=DKIM1; t=y:s; k=rsa; p=' + rsa2048);
  assertHasCode(report, CODE.DKIM_TEST_MODE);
});

test('DKIM sha256 hash tag is accepted', () => {
  const report = auditDkimRecord('v=DKIM1; h=sha256; k=rsa; p=' + rsa2048);
  assert.equal(report.valid, true);
});

test('DKIM sha1 hash tag is a warning', () => {
  const report = auditDkimRecord('v=DKIM1; h=sha1; k=rsa; p=' + rsa2048);
  assertHasCode(report, CODE.DKIM_TAG_VALUE_INVALID);
});

test('DKIM email service tag is accepted', () => {
  const report = auditDkimRecord('v=DKIM1; s=email; k=rsa; p=' + rsa2048);
  assert.equal(report.valid, true);
});

test('DKIM wildcard service tag is accepted', () => {
  const report = auditDkimRecord('v=DKIM1; s=*; k=rsa; p=' + rsa2048);
  assert.equal(report.valid, true);
});

test('DKIM unknown service tag is a warning', () => {
  const report = auditDkimRecord('v=DKIM1; s=web; k=rsa; p=' + rsa2048);
  assertHasCode(report, CODE.DKIM_TAG_VALUE_INVALID);
});

test('unknown DKIM tag is a warning', () => {
  const report = auditDkimRecord('v=DKIM1; xfuture=value; k=rsa; p=' + rsa2048);
  assert.equal(report.valid, true);
  assertHasCode(report, CODE.DKIM_UNKNOWN_TAG);
});

test('DKIM base64 key may contain whitespace before canonical validation', () => {
  const spaced = rsa2048.slice(0, 20) + ' ' + rsa2048.slice(20);
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=' + spaced);
  assert.equal(report.valid, true);
  assert.equal(report.parsed.modulusBits, 2048);
});

const invalidDkimRecords = [
  '',
  'v=DKIM2; k=rsa; p=AAAA',
  'v=dkim1; k=rsa; p=AAAA',
  'v=DKIM1; k=dsa; p=AAAA',
  'v=DKIM1; k=rsa',
  'v=DKIM1; k=rsa; p=!invalid',
  'v=DKIM1; k=rsa; p=ABC',
  'v=DKIM1; k=rsa; p=AR==',
  'v=DKIM1; k=rsa; p====',
  'v=DKIM1; k=rsa; p=AA=A',
  'v=DKIM1; k=rsa; t=x; p=AAAA',
  'v=DKIM1; k=rsa; t=y:y; p=AAAA',
  'v=DKIM1; k=rsa; h=md5; p=AAAA',
  'v=DKIM1; k=rsa; h=; p=AAAA',
  'v=DKIM1; k=rsa; k=ed25519; p=AAAA',
  'v=DKIM1 k=rsa; p=AAAA',
  'vDKIM1; k=rsa; p=AAAA',
  'v=DKIM1; =rsa; p=AAAA'
];
for (const record of invalidDkimRecords) {
  test('invalid DKIM record rejected: ' + JSON.stringify(record.slice(0, 48)), () => {
    const report = auditDkimRecord(record);
    assert.equal(report.valid, false, record + ' findings ' + codes(report).join(','));
  });
}

test('missing DKIM key has specific finding', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa');
  assertHasCode(report, CODE.DKIM_KEY_MISSING);
});

test('duplicate DKIM tag has specific finding', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; k=ed25519; p=AAAA');
  assertHasCode(report, CODE.DKIM_DUPLICATE_TAG);
});

test('invalid DKIM base64 has specific finding', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=!invalid');
  assertHasCode(report, CODE.DKIM_KEY_BASE64_INVALID);
});

test('noncanonical DKIM base64 padding bits are rejected', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=AR==');
  assertHasCode(report, CODE.DKIM_KEY_BASE64_INVALID);
});

test('nonstring DKIM input is reported', () => {
  const report = auditDkimRecord(null);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

test('strict mode makes weak RSA fail safe gate', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=' + rsa1024, { strict: true });
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
});

test('strict mode makes revoked key fail safe gate', () => {
  const report = auditDkimRecord('v=DKIM1; p=', { strict: true });
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
});

test('DKIM report is frozen', () => {
  const report = auditDkimRecord('v=DKIM1; k=rsa; p=' + rsa2048);
  assert.equal(Object.isFrozen(report), true);
  assert.equal(Object.isFrozen(report.parsed), true);
});
