# mailcage

Zero-dependency email security validation, header-injection defense, and offline SPF, DMARC, and DKIM policy auditing for Node.js.

mailcage is a deterministic, offline security boundary library. It validates strict email address syntax, detects display-name and internationalized domain spoofing shapes, rejects header injection and SMTP smuggling, hardens MIME boundary and attachment filename handling, and lints DNS TXT security policies without performing any network lookup.

- Zero runtime dependencies and zero development dependencies
- Node.js 18 or newer
- ESM, CommonJS, TypeScript declarations, and a CLI from one source of truth
- Typed `MailCageError` failures and stable `MAILCAGE_*` finding codes
- Bounded parsers with explicit input, token, header, record, and finding limits
- No DNS resolution, network access, shell execution, clock dependence, or ambient state

## Install

```sh
npm install mailcage
```

## Quick start

```js
import {
  validateEmailAddress,
  auditHeaders,
  auditSpfRecord,
  auditDmarcRecord
} from 'mailcage';

const address = validateEmailAddress('"admin@bank.example" <attacker@evil.test>');
// valid: false, safe: false, code: MAILCAGE_DISPLAY_NAME_SPOOFING

const headers = auditHeaders({
  From: 'alice@example.com',
  Subject: 'hello\r\n Bcc: attacker@example.com'
});
// safe: false, critical folded-header and CRLF findings

const spf = auditSpfRecord('v=spf1 include:_spf.example.com ip4:192.0.2.0/24 -all');
// valid: true, safe: true, lookupCount: 1

const dmarc = auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:dmarc@example.com');
// valid: true, safe: true
```

CommonJS consumers use the same API.

```js
const { validateEmailAddress } = require('mailcage');
```

## Report contract

Audits and validators return immutable report objects.

```js
{
  valid: true,
  safe: true,
  risk: 'safe',
  score: 100,
  findings: [],
  code: null,
  kind: 'email-address'
}
```

`valid` means the input satisfied the relevant grammar or safe subset. `safe` is the security gate. It is false when any error or critical finding exists. With `strict: true`, warnings also make `safe` false. In SPF, DMARC, and DKIM reports, `valid` tracks record syntax while `safe` tracks security posture, so a syntactically valid but dangerous record such as `v=spf1 +all` has `valid: true` and `safe: false`.

Every finding has a stable machine-readable code, a severity, and a human-readable message. Findings may also carry positions, indexes, tag names, mechanism names, limits, and observed values. Reports are frozen and are safe to cache.

## Email addresses and display names

```js
import {
  parseEmailAddress,
  validateEmailAddress,
  normalizeEmailAddress
} from 'mailcage';

parseEmailAddress('User Name <user@example.com>');
validateEmailAddress('user@example.com');
normalizeEmailAddress('user@münchen.de'); // user@xn--mnchen-3ya.de
```

The strict safe subset enforces these boundaries:

- Local part is at most 64 octets.
- Full address is at most 254 octets.
- Domain labels are at most 63 octets.
- Quoted-string local parts are rejected.
- RFC 5322 comments are rejected.
- Source routes are rejected.
- IP-literal domains such as `user@[127.0.0.1]` are rejected.
- Leading, trailing, and consecutive dots are rejected.
- Control characters, bidirectional overrides, format controls, and unpaired surrogates are rejected.
- Non-ASCII local parts are rejected.

Unicode domain labels are normalized to lowercase canonical punycode with an internal RFC 3492 implementation. Punycode labels must decode to canonical, lowercase, compatibility-stable labels made from letters, marks, numbers, and interior hyphens. Punycode labels, internationalized labels, mixed-script labels, and scripts with common Latin lookalike characters are reported. Mixed-script labels are errors by default. This is a detection heuristic built from Unicode script classification, not a confusable-character database.

Display-name parsing detects angle-bracket mismatch, repeated angle-bracket addresses, unsafe encoded words, bidirectional spoofing, and email-like display names that differ from the actual address.

`parseEmailAddress` and `normalizeEmailAddress` throw `MailCageError` for the first error or critical finding. `validateEmailAddress` returns the full report and does not throw for malformed untrusted input. Invalid option objects still throw `MAILCAGE_INVALID_OPTIONS`.

## Header injection and SMTP smuggling

```js
import { auditHeaders, validateHeaderName, sanitizeHeaderValue, encodeHeaderWord } from 'mailcage';

validateHeaderName('Subject').valid; // true

const safeValue = sanitizeHeaderValue('hello\r\n Bcc: attacker@example.com');
// CRLF and controls are neutralized before a caller composes a header.

const encoded = encodeHeaderWord('Grüße');
// =?UTF-8?B?R3LDvMOfZQ==?=
```

`auditHeaders` accepts a raw header block, a plain object, a tuple array, or a `Map`. Tuple arrays and repeated object array values preserve duplicates. It rejects or reports:

- CR, LF, NUL, C0 controls, C1 controls, and DEL
- Bidirectional overrides, isolate controls, zero-width format controls, and byte-order-mark format characters
- Folded-header injection such as `\r\n Bcc: attacker@example.com`
- Bare CR or LF SMTP command smuggling shapes such as `\n.\nMAIL FROM:`
- Duplicate `From`, `Sender`, `Reply-To`, `Return-Path`, `Subject`, `Message-ID`, `Date`, `MIME-Version`, and `Content-Type` headers
- Malformed, overlong, unsupported-charset, non-canonical, or control-bearing RFC 2047 encoded words
- Invalid or overlong header names and values
- Header names such as `__proto__` or `constructor` that collide with dangerous JavaScript object properties
- Excessive header count and total header bytes

`sanitizeHeaderValue` is a neutralizer, not a validator. It removes bidirectional and format controls, replaces line breaks and other controls with whitespace, collapses whitespace, removes unsafe encoded words, truncates to the configured byte bound, and returns a string. Use `auditHeaders` when the security decision must be explicit rather than silent.

`encodeHeaderWord` always emits strict UTF-8 Base64 RFC 2047 form `=?UTF-8?B?...?=` and enforces the 75-character encoded-word limit.

## MIME boundary and filename hardening

```js
import { validateMimeBoundary, sanitizeContentDispositionFilename } from 'mailcage';

validateMimeBoundary('boundary-abc123').safe; // true
sanitizeContentDispositionFilename('../../invoice.pdf.exe'); // invoice.pdf_exe
sanitizeContentDispositionFilename('NUL.txt'); // _NUL.txt
```

The boundary validator uses a strict RFC 2046 boundary safe alphabet, rejects whitespace and parameter-breaking characters, rejects leading or trailing double-hyphen delimiter collision shapes, and enforces the configured length limit. The filename sanitizer removes controls and bidirectional formatting, strips POSIX and Windows path traversal, replaces header parameter breakout characters, neutralizes executable final extensions, avoids Windows device names, trims Windows-hostile edge characters, and applies a byte bound.

## Offline SPF auditing

```js
import { auditSpfRecord } from 'mailcage';

const report = auditSpfRecord('v=spf1 include:_spf.example.com mx -all');
console.log(report.parsed.lookupCount); // 2
```

The SPF parser understands `all`, `include`, `a`, `mx`, `ptr`, `ip4`, `ip6`, `exists`, `redirect`, `exp`, qualifiers, and dual CIDR suffixes. It validates IPv4 and IPv6 syntax, domain-spec shape, macro shape, duplicate mechanisms, modifier misuse, unreachable mechanisms, redirect and `all` conflicts, and malformed terms. Macro transformers must be nonzero when digits are present. Because mailcage audits the presented record offline and never fetches explanation text, the `c`, `r`, and `t` macro letters that RFC 7208 reserves for explanation text are rejected in record domain specifications.

The static lookup counter applies the RFC 7208 ten-lookup limit to `include`, `a`, `mx`, `ptr`, `exists`, and `redirect`. Because mailcage is offline by design, it does not resolve `include` or `redirect` targets. The count is therefore a static count for the presented record, not a recursive resolver result.

Security findings include pass-all, neutral-all, softfail informational notes, missing terminal policy, deprecated `ptr`, broad CIDR prefixes from `/0` through `/8`, excessive lookups, and records exactly at the lookup limit.

## Offline DMARC auditing

```js
import { auditDmarcRecord } from 'mailcage';

auditDmarcRecord('v=DMARC1; p=reject; rua=mailto:dmarc@example.com');
```

The DMARC parser validates `v`, `p`, `sp`, `pct`, `adkim`, `aspf`, `rua`, `ruf`, `fo`, `rf`, and `ri`. It flags `p=none`, `pct` below 100, missing aggregate report URIs, malformed `mailto:` URIs, empty report URI or format tags, report size values above the RFC unsigned 64-bit limit, duplicate tags, unknown tags, invalid alignment values, invalid failure-option values, weak subdomain policies, and malformed tag syntax.

## Offline DKIM key auditing

```js
import { auditDkimRecord } from 'mailcage';

auditDkimRecord('v=DKIM1; k=rsa; p=MIIBIjANBg...');
```

The DKIM parser validates duplicate and unknown tags, `v=DKIM1`, key type, service type, hash algorithms, flags, and public key material. Empty `p=` is recognized as key revocation. RSA keys are decoded as strict canonical base64 and inspected as DER `RSAPublicKey` or `SubjectPublicKeyInfo` when possible. Moduli below 2048 bits are flagged. Ed25519 public keys must decode to exactly 32 bytes. If the DER shape is unusual, a length-based weak-key fallback still catches clearly short RSA key material. `t=y` test mode and SHA-1 hash use are flagged.

## Integrated policy audit

```js
import { auditMailPolicy } from 'mailcage';

const report = auditMailPolicy({
  address: 'user@example.com',
  headers: { From: 'user@example.com', Subject: 'hello' },
  spf: 'v=spf1 -all',
  dmarc: 'v=DMARC1; p=reject; rua=mailto:dmarc@example.com',
  dkim: 'v=DKIM1; k=ed25519; p=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA='
});
```

The integrated report nests each section report under `sections` and combines findings with a `section` field.

## Immutable policy instances

```js
import { createMailPolicy } from 'mailcage';

const policy = createMailPolicy({
  strict: true,
  maxHeaderCount: 50,
  allowPunycode: false
});

policy.validateEmailAddress('user@xn--mnchen-3ya.de').safe; // false
```

`createMailPolicy` freezes its resolved options and exposes the complete API with those defaults applied. Per-call overrides are validated and do not mutate the policy.

## CLI

```sh
mailcage check-address user@example.com --json
mailcage audit-headers < headers.txt --json
mailcage audit-spf 'v=spf1 include:_spf.example.com -all'
mailcage audit-dmarc 'v=DMARC1; p=reject; rua=mailto:dmarc@example.com'
mailcage audit-dkim 'v=DKIM1; k=rsa; p=MIIBIjANBg...'
mailcage audit-policy '{"address":"user@example.com","spf":"v=spf1 -all"}' --json
```

Exit codes:

- `0`: input is safe
- `1`: input is unsafe
- `2`: usage error or command-line failure

`--strict` makes warning findings fail the safe gate. `--json` emits a machine-readable report. Standard input is bounded at 65536 bytes. User-controlled C0, C1, and bidirectional or format controls are neutralized in diagnostic output.

## API summary

| Export | Purpose |
| --- | --- |
| `parseEmailAddress` | Parse a strict address or throw `MailCageError` |
| `validateEmailAddress` | Return a complete address security report |
| `normalizeEmailAddress` | Return the canonical strict dot-atom plus ASCII-domain form |
| `validateHeaderName` | Validate an RFC token header name |
| `sanitizeHeaderValue` | Neutralize controls and unsafe encoded words in a value |
| `encodeHeaderWord` | Encode one strict UTF-8 Base64 RFC 2047 word |
| `auditHeaders` | Audit raw or structured headers for injection and duplication |
| `validateMimeBoundary` | Validate a strict MIME boundary |
| `sanitizeContentDispositionFilename` | Neutralize attachment filename attacks |
| `auditSpfRecord` | Offline SPF TXT record security lint |
| `auditDmarcRecord` | Offline DMARC TXT record security lint |
| `auditDkimRecord` | Offline DKIM key TXT record security lint |
| `auditMailPolicy` | Combined audit for address, headers, SPF, DMARC, and DKIM |
| `createMailPolicy` | Frozen policy instance with configured defaults |
| `MailCageError` | Typed error with stable `MAILCAGE_*` code |

## Threat model

In scope: CWE-93 header injection, CRLF and folded-header injection, SMTP command smuggling shapes in header values, duplicate security-sensitive headers, malicious RFC 2047 encoded words, strict address parser confusion, display-name spoofing, bidirectional spoofing, IDN and mixed-script homograph shapes, MIME boundary injection, attachment filename traversal and executable spoofing, and offline misconfiguration of SPF, DMARC, and DKIM records.

Out of scope: live DNS resolution, DNSSEC validation, SMTP server behavior, MIME body parsing, cryptographic DKIM signature verification, DMARC alignment evaluation for a live message, malware scanning, and enforcement after a runtime has already accepted a malicious header. mailcage intentionally does not perform network lookups. Deployments still need correct TLS, SMTP, DNS, and receiving-server enforcement.

## Development

```sh
npm test
node scripts/build-cjs.mjs --check
node scripts/cli-smoke.mjs
npm pack --dry-run
```

The test suite is deterministic and offline. It runs the same behavioral contract through ESM and CommonJS, exercises the CLI as a child process, checks TypeScript declaration hygiene, and verifies repository packaging hygiene. The CommonJS build is generated from `src/index.mjs` and must be regenerated after source edits.

```sh
node scripts/build-cjs.mjs
```
