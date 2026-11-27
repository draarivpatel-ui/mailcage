import {
  validateEmailAddress,
  auditHeaders,
  auditSpfRecord,
  auditDmarcRecord
} from '../src/index.mjs';

const address = validateEmailAddress('"admin@bank.example" <attacker@evil.test>');
console.log('address safe:', address.safe, address.code);

const headers = auditHeaders({
  From: 'alice@example.com',
  Subject: 'hello\r\n Bcc: attacker@example.com'
});
console.log('headers safe:', headers.safe, headers.code);

const spf = auditSpfRecord('v=spf1 include:_spf.example.com -all');
console.log('spf safe:', spf.safe, 'lookups:', spf.parsed.lookupCount);

const dmarc = auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:dmarc@example.com');
console.log('dmarc safe:', dmarc.safe);
