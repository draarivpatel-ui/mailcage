#!/usr/bin/env node

import {
  CODE,
  MAILCAGE_VERSION,
  MailCageError,
  validateEmailAddress,
  auditHeaders,
  auditSpfRecord,
  auditDmarcRecord,
  auditDkimRecord,
  auditMailPolicy
} from '../src/index.mjs';

const BIDI_OR_FORMAT_RE = /[\p{Cf}\u2028\u2029]/u;
const CONTROL_RE = /[\u0000-\u001F\u007F-\u009F]/;

function neutralizeString(value) {
  let output = '';
  for (const char of value) {
    if (CONTROL_RE.test(char)) output += ' ';
    else if (BIDI_OR_FORMAT_RE.test(char)) continue;
    else output += char;
  }
  return output.replace(/[ ]+/g, ' ');
}

function neutralizeOutput(value) {
  if (typeof value === 'string') return neutralizeString(value);
  if (Array.isArray(value)) return value.map((item) => neutralizeOutput(item));
  if (value && typeof value === 'object') {
    const output = {};
    for (const key of Object.keys(value)) output[neutralizeString(key)] = neutralizeOutput(value[key]);
    return output;
  }
  return value;
}

function printStderr(text) {
  process.stderr.write(neutralizeString(String(text)));
}

function usage() {
  return [
    'mailcage ' + MAILCAGE_VERSION,
    '',
    'Usage:',
    '  mailcage check-address <address> [--json] [--strict]',
    '  mailcage audit-headers [header-block-or-json] [--json] [--strict]',
    '  mailcage audit-spf <record> [--json] [--strict]',
    '  mailcage audit-dmarc <record> [--json] [--strict]',
    '  mailcage audit-dkim <record> [--json] [--strict]',
    '  mailcage audit-policy [json-input] [--json] [--strict]',
    '',
    'Input is read from stdin when the positional input is omitted.',
    'Exit codes: 0 safe, 1 unsafe, 2 usage or command-line error.'
  ].join('\n');
}

const CLI_MAX_STDIN_BYTES = 65536;

async function readStdin() {
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of process.stdin) {
    const buffer = Buffer.from(chunk);
    totalBytes += buffer.length;
    if (totalBytes > CLI_MAX_STDIN_BYTES) {
      throw new MailCageError(CODE.RESOURCE_LIMIT, 'standard input exceeds the CLI byte limit', {
        limit: CLI_MAX_STDIN_BYTES,
        actual: totalBytes
      });
    }
    chunks.push(buffer);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function parseArgs(argv) {
  const flags = new Set();
  const positional = [];
  for (const arg of argv) {
    if (arg === '--json' || arg === '--strict' || arg === '--help' || arg === '--version') flags.add(arg);
    else if (arg.startsWith('--')) return { error: 'unknown option ' + arg };
    else positional.push(arg);
  }
  return { flags, positional };
}

function emitReport(report, json, noun) {
  const clean = neutralizeOutput(report);
  if (json) {
    process.stdout.write(JSON.stringify(clean, null, 2) + '\n');
  } else {
    process.stdout.write(noun + ': ' + (report.safe ? 'safe' : 'unsafe') + '\n');
    process.stdout.write('risk: ' + report.risk + '\n');
    process.stdout.write('score: ' + String(report.score) + '\n');
    if (report.findings.length > 0) {
      process.stdout.write('first-finding: ' + neutralizeString(report.findings[0].code) + '\n');
    }
  }
  return report.safe ? 0 : 1;
}

function parseHeadersInput(text) {
  const trimmed = text.trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {
      return text;
    }
  }
  return text;
}

async function main() {
  const argv = process.argv.slice(2);
  const command = argv.shift();
  const parsed = parseArgs(argv);
  if (parsed.error) {
    printStderr(parsed.error + ' ' + usage());
    return 2;
  }
  const flags = parsed.flags;
  if (flags.has('--help') || command === 'help' || command === '--help') {
    process.stdout.write(usage() + '\n');
    return 0;
  }
  if (flags.has('--version') || command === '--version') {
    process.stdout.write(MAILCAGE_VERSION + '\n');
    return 0;
  }
  if (!command) {
    printStderr('missing command ' + usage());
    return 2;
  }
  const json = flags.has('--json');
  const options = { strict: flags.has('--strict') };
  const positionalText = parsed.positional.join(' ');
  const input = positionalText.length > 0 ? positionalText : await readStdin();

  if (command === 'check-address') {
    if (input.trim().length === 0) {
      printStderr('check-address requires an email address');
      return 2;
    }
    return emitReport(validateEmailAddress(input.trim(), options), json, 'address');
  }
  if (command === 'audit-headers') {
    if (input.length === 0) {
      printStderr('audit-headers requires a raw header block or JSON header input');
      return 2;
    }
    return emitReport(auditHeaders(parseHeadersInput(input), options), json, 'headers');
  }
  if (command === 'audit-spf') {
    if (input.trim().length === 0) {
      printStderr('audit-spf requires an SPF TXT record');
      return 2;
    }
    return emitReport(auditSpfRecord(input.trim(), options), json, 'spf');
  }
  if (command === 'audit-dmarc') {
    if (input.trim().length === 0) {
      printStderr('audit-dmarc requires a DMARC TXT record');
      return 2;
    }
    return emitReport(auditDmarcRecord(input.trim(), options), json, 'dmarc');
  }
  if (command === 'audit-dkim') {
    if (input.trim().length === 0) {
      printStderr('audit-dkim requires a DKIM key TXT record');
      return 2;
    }
    return emitReport(auditDkimRecord(input.trim(), options), json, 'dkim');
  }
  if (command === 'audit-policy') {
    if (input.trim().length === 0) {
      printStderr('audit-policy requires a JSON object with address, headers, spf, dmarc, or dkim fields');
      return 2;
    }
    let policyInput;
    try {
      policyInput = JSON.parse(input);
    } catch {
      printStderr('audit-policy input is not valid JSON');
      return 2;
    }
    if (!policyInput || typeof policyInput !== 'object' || Array.isArray(policyInput)) {
      printStderr('audit-policy input must be a JSON object');
      return 2;
    }
    return emitReport(auditMailPolicy(policyInput, options), json, 'policy');
  }

  printStderr('unknown command ' + command + ' ' + usage());
  return 2;
}

try {
  process.exitCode = await main();
} catch (error) {
  if (error instanceof MailCageError) printStderr(error.code + ' ' + error.reason);
  else printStderr(error && error.message ? error.message : 'command failed');
  process.exitCode = 2;
}
