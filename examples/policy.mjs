import { createMailPolicy } from '../src/index.mjs';

const policy = createMailPolicy({
  strict: true,
  allowPunycode: false,
  maxHeaderCount: 50
});

console.log(policy.validateEmailAddress('user@example.com').safe);
console.log(policy.validateEmailAddress('user@xn--mnchen-3ya.de').safe);
console.log(policy.auditSpfRecord('v=spf1 ?all').safe);
