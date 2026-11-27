# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| 1.0.x | Yes |

## Reporting a Vulnerability

Do not open a public issue for a vulnerability report. Open a private GitHub Security Advisory in the `draarivpatel-ui/mailcage` repository.

Include the affected version, a minimal input, the expected security decision, the actual security decision, and whether the issue is a bypass, a false rejection with security impact, or a resource exhaustion path. Do not include real credentials, live private keys, or personal data in a report.

## Security Design Boundaries

mailcage is deterministic and offline. It does not perform DNS or network lookups. SPF include chains, DMARC alignment for a live message, and DKIM signature verification are outside the library boundary. The library audits presented records and input strings; it is not a complete receiving mail transfer agent.

Findings use stable `MAILCAGE_*` codes. The `safe` field is the security gate. Error and critical findings always fail the gate. With `strict: true`, warnings also fail it.
