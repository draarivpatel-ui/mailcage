import test from 'node:test';
import assert from 'node:assert/strict';
import { CODE, auditSpfRecord } from '../src/index.mjs';
import { assertHasCode, codes } from './helpers.mjs';

const cleanRecords = [
  'v=spf1 -all',
  'v=spf1 ip4:192.0.2.1 -all',
  'v=spf1 ip4:192.0.2.0/24 -all',
  'v=spf1 ip6:2001:db8::1 -all',
  'v=spf1 ip6:2001:db8::/32 -all',
  'v=spf1 include:_spf.example.com -all',
  'v=spf1 a -all',
  'v=spf1 a:example.com -all',
  'v=spf1 a/24//64 -all',
  'v=spf1 a:example.com/24//64 -all',
  'v=spf1 mx -all',
  'v=spf1 mx:example.com -all',
  'v=spf1 mx:example.com//96 -all',
  'v=spf1 exists:%{i}._spf.example.com -all',
  'v=spf1 redirect=example.com',
  'v=spf1 exp=example.com -all',
  'v=spf1 ip4:192.0.2.1 ip6:2001:db8::1 include:_spf.example.com -all'
];
for (const record of cleanRecords) {
  test('clean SPF record accepted: ' + record, () => {
    const report = auditSpfRecord(record);
    assert.equal(report.valid, true, codes(report).join(','));
    assert.equal(report.safe, true, codes(report).join(','));
  });
}

test('SPF lookup count counts include a mx ptr exists and redirect', () => {
  const report = auditSpfRecord('v=spf1 include:a.example a mx ptr exists:e.example redirect=r.example');
  assert.equal(report.parsed.lookupCount, 6);
});

test('SPF ip mechanisms do not count as DNS lookups', () => {
  const report = auditSpfRecord('v=spf1 ip4:192.0.2.1 ip6:::1 -all');
  assert.equal(report.parsed.lookupCount, 0);
});

const validIpv4 = ['0.0.0.0', '1.2.3.4', '192.0.2.1', '203.0.113.9', '255.255.255.255', '8.8.8.8', '10.0.0.1', '172.16.0.1', '198.51.100.2', '127.0.0.1'];
for (const ip of validIpv4) {
  test('valid SPF IPv4 accepted: ' + ip, () => {
    const report = auditSpfRecord('v=spf1 ip4:' + ip + ' -all');
    assert.equal(report.valid, true, codes(report).join(','));
  });
}

const invalidIpv4 = ['256.1.1.1', '1.256.1.1', '1.1.256.1', '1.1.1.256', '01.2.3.4', '1.02.3.4', '1.2.3', '1.2.3.4.5', 'a.b.c.d', '1..3.4', '-1.2.3.4', '1.2.3.04', '1.2.3.', '.2.3.4'];
for (const ip of invalidIpv4) {
  test('invalid SPF IPv4 rejected: ' + JSON.stringify(ip), () => {
    const report = auditSpfRecord('v=spf1 ip4:' + ip + ' -all');
    assert.equal(report.valid, false);
    assertHasCode(report, CODE.SPF_IP_INVALID);
  });
}

const validIpv6 = [
  '::1',
  '::',
  '2001:db8::1',
  '2001:0db8:0000:0000:0000:0000:0000:0001',
  '2001:db8::ffff:192.0.2.1',
  '::ffff:192.0.2.1',
  '2001:db8:1:2:3:4:5:6',
  'fe80::abcd',
  '1::2',
  'abcd:ef01:2345:6789:abcd:ef01:2345:6789'
];
for (const ip of validIpv6) {
  test('valid SPF IPv6 accepted: ' + ip, () => {
    const report = auditSpfRecord('v=spf1 ip6:' + ip + ' -all');
    assert.equal(report.valid, true, codes(report).join(','));
  });
}

const invalidIpv6 = ['2001:db8::g', '2001:::1', '1:2:3:4:5:6:7:8:9', '::ffff:999.1.1.1', '2001:db8:%eth0', '::::', '12345::', '::1::', '2001:db8:1:2:3:4:5', '2001:db8::1/129'];
for (const ip of invalidIpv6) {
  test('invalid SPF IPv6 rejected: ' + ip, () => {
    const report = auditSpfRecord('v=spf1 ip6:' + ip + ' -all');
    assert.equal(report.valid, false);
    assertHasCode(report, CODE.SPF_IP_INVALID);
  });
}

for (const cidr of [0, 1, 7, 8]) {
  test('broad IPv4 CIDR /' + cidr + ' is flagged', () => {
    const report = auditSpfRecord('v=spf1 ip4:192.0.2.0/' + cidr + ' -all');
    assertHasCode(report, CODE.SPF_BROAD_CIDR);
  });
}

for (const cidr of [9, 24, 32]) {
  test('narrow IPv4 CIDR /' + cidr + ' is not broad-flagged', () => {
    const report = auditSpfRecord('v=spf1 ip4:192.0.2.0/' + cidr + ' -all');
    assert.equal(codes(report).includes(CODE.SPF_BROAD_CIDR), false);
  });
}

for (const cidr of [0, 1, 8]) {
  test('broad IPv6 CIDR /' + cidr + ' is flagged', () => {
    const report = auditSpfRecord('v=spf1 ip6:2001:db8::/' + cidr + ' -all');
    assertHasCode(report, CODE.SPF_BROAD_CIDR);
  });
}

for (const cidr of [9, 32, 128]) {
  test('narrow IPv6 CIDR /' + cidr + ' is not broad-flagged', () => {
    const report = auditSpfRecord('v=spf1 ip6:2001:db8::/' + cidr + ' -all');
    assert.equal(codes(report).includes(CODE.SPF_BROAD_CIDR), false);
  });
}

test('a mechanism broad IPv4 CIDR is flagged', () => {
  assertHasCode(auditSpfRecord('v=spf1 a/8 -all'), CODE.SPF_BROAD_CIDR);
});

test('mx mechanism broad IPv6 CIDR is flagged', () => {
  assertHasCode(auditSpfRecord('v=spf1 mx//8 -all'), CODE.SPF_BROAD_CIDR);
});

test('bare all is treated as dangerous pass-all', () => {
  const report = auditSpfRecord('v=spf1 all');
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.SPF_ALL_PASS);
});

test('+all is treated as dangerous pass-all', () => {
  const report = auditSpfRecord('v=spf1 +all');
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.SPF_ALL_PASS);
});

test('?all is flagged as neutral', () => {
  const report = auditSpfRecord('v=spf1 ?all');
  assertHasCode(report, CODE.SPF_ALL_NEUTRAL);
});

test('~all is reported as transitional softfail', () => {
  const report = auditSpfRecord('v=spf1 ~all');
  assertHasCode(report, CODE.SPF_ALL_SOFTFAIL);
});

test('-all has no all weakness finding', () => {
  const report = auditSpfRecord('v=spf1 -all');
  assert.equal(report.findings.length, 0);
});

test('missing all or redirect is flagged', () => {
  const report = auditSpfRecord('v=spf1 ip4:192.0.2.1');
  assertHasCode(report, CODE.SPF_NO_ALL_OR_REDIRECT);
});

test('ptr is flagged as deprecated', () => {
  const report = auditSpfRecord('v=spf1 ptr -all');
  assertHasCode(report, CODE.SPF_DEPRECATED_PTR);
});

test('ptr with valid domain is syntactically accepted but deprecated', () => {
  const report = auditSpfRecord('v=spf1 ptr:example.com -all');
  assert.equal(report.valid, true);
  assertHasCode(report, CODE.SPF_DEPRECATED_PTR);
});

test('ptr with CIDR suffix is invalid', () => {
  const report = auditSpfRecord('v=spf1 ptr/24 -all');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.SPF_MECHANISM_INVALID);
});

test('duplicate mechanism is flagged', () => {
  const report = auditSpfRecord('v=spf1 include:a.example include:a.example -all');
  assertHasCode(report, CODE.SPF_DUPLICATE_MECHANISM);
});

test('mechanism after all is unreachable', () => {
  const report = auditSpfRecord('v=spf1 -all ip4:192.0.2.1');
  assertHasCode(report, CODE.SPF_UNREACHABLE_AFTER_ALL);
});

test('redirect with all is flagged as shadowed', () => {
  const report = auditSpfRecord('v=spf1 -all redirect=example.com');
  assertHasCode(report, CODE.SPF_REDIRECT_WITH_ALL);
});

test('unknown modifier is a warning', () => {
  const report = auditSpfRecord('v=spf1 unknown=example.com -all');
  assert.equal(report.valid, true);
  assertHasCode(report, CODE.SPF_MODIFIER_INVALID);
});

test('lookup count exactly at limit is a warning', () => {
  const includes = Array.from({ length: 10 }, (_, index) => 'include:s' + index + '.example').join(' ');
  const report = auditSpfRecord('v=spf1 ' + includes + ' -all');
  assert.equal(report.parsed.lookupCount, 10);
  assertHasCode(report, CODE.SPF_LOOKUP_LIMIT);
  assert.equal(report.findings.find((finding) => finding.code === CODE.SPF_LOOKUP_LIMIT).severity, 'warning');
});

test('lookup count above limit is an error', () => {
  const includes = Array.from({ length: 11 }, (_, index) => 'include:s' + index + '.example').join(' ');
  const report = auditSpfRecord('v=spf1 ' + includes + ' -all');
  assert.equal(report.parsed.lookupCount, 11);
  assertHasCode(report, CODE.SPF_LOOKUP_LIMIT);
  assert.equal(report.safe, false);
});

test('custom lookup limit is enforced', () => {
  const report = auditSpfRecord('v=spf1 include:a.example include:b.example -all', { spfMaxLookups: 1 });
  assert.equal(report.safe, false);
  assertHasCode(report, CODE.SPF_LOOKUP_LIMIT);
});

const malformedRecords = [
  '',
  'v=spf2 -all',
  'V=spf1 -all',
  'v=spf1 v=spf1 -all',
  'v=spf1 unknown -all',
  'v=spf1 include -all',
  'v=spf1 include: -all',
  'v=spf1 include:bad_domain..example -all',
  'v=spf1 a:bad_domain..example -all',
  'v=spf1 exists: -all',
  'v=spf1 redirect=',
  'v=spf1 redirect=bad_domain..example',
  'v=spf1 exp=bad_domain..example -all',
  'v=spf1 ip4:192.0.2.1/33 -all',
  'v=spf1 ip6:::1/129 -all',
  'v=spf1 ip4:192.0.2.1/x -all',
  'v=spf1 a/33 -all',
  'v=spf1 a//129 -all',
  'v=spf1 mx:example.com/abc -all',
  'v=spf1 all:example.com',
  'v=spf1 + -all',
  'v=spf1 =oops -all'
];
for (const record of malformedRecords) {
  test('malformed SPF record rejected: ' + JSON.stringify(record), () => {
    const report = auditSpfRecord(record);
    assert.equal(report.valid, false, record);
  });
}


test('bare SPF version is syntactically valid but missing terminal policy', () => {
  const report = auditSpfRecord('v=spf1');
  assert.equal(report.valid, true);
  assertHasCode(report, CODE.SPF_NO_ALL_OR_REDIRECT);
});

test('empty SPF IPv4 value has malformed mechanism syntax', () => {
  const report = auditSpfRecord('v=spf1 ip4: -all');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.SPF_MECHANISM_INVALID);
});

test('SPF term count resource limit is enforced', () => {
  const record = 'v=spf1 ' + Array.from({ length: 6 }, () => 'ip4:192.0.2.1').join(' ') + ' -all';
  const report = auditSpfRecord(record, { maxRecordTerms: 4 });
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.RESOURCE_LIMIT);
});

test('SPF record byte limit is enforced', () => {
  const report = auditSpfRecord('v=spf1 ' + 'include:example.com '.repeat(10) + '-all', { maxRecordLength: 40 });
  assertHasCode(report, CODE.RESOURCE_LIMIT);
});

test('control character in SPF record is rejected', () => {
  const report = auditSpfRecord('v=spf1\x00 -all');
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.CONTROL_CHARACTER);
});

test('nonstring SPF record is reported', () => {
  const report = auditSpfRecord(null);
  assert.equal(report.valid, false);
  assertHasCode(report, CODE.INVALID_INPUT);
});

test('strict mode makes missing terminal warning fail safe gate', () => {
  const report = auditSpfRecord('v=spf1 ip4:192.0.2.1', { strict: true });
  assert.equal(report.valid, true);
  assert.equal(report.safe, false);
});

test('offline SPF report states that includes are not resolved', () => {
  const report = auditSpfRecord('v=spf1 include:example.com -all');
  assert.equal(report.parsed.complete, false);
  assert.match(report.parsed.note, /offline/);
});

test('SPF report is frozen', () => {
  const report = auditSpfRecord('v=spf1 -all');
  assert.equal(Object.isFrozen(report), true);
  assert.equal(Object.isFrozen(report.parsed), true);
  assert.equal(Object.isFrozen(report.parsed.mechanisms), true);
});
