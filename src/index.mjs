/*
 * mailcage core.
 *
 * This file is the single source of truth for the ESM and CommonJS builds.
 * It is deterministic, offline, bounded, and has no runtime dependencies.
 */

export const MAILCAGE_VERSION = '1.0.0';

export const MAILCAGE_ERROR_CODES = Object.freeze({
  INVALID_INPUT: 'MAILCAGE_INVALID_INPUT',
  INVALID_OPTIONS: 'MAILCAGE_INVALID_OPTIONS',
  RESOURCE_LIMIT: 'MAILCAGE_RESOURCE_LIMIT',
  CONTROL_CHARACTER: 'MAILCAGE_CONTROL_CHARACTER',
  BIDI_CONTROL: 'MAILCAGE_BIDI_CONTROL',
  UNPAIRED_SURROGATE: 'MAILCAGE_UNPAIRED_SURROGATE',
  CRLF_INJECTION: 'MAILCAGE_CRLF_INJECTION',
  FOLDED_HEADER_INJECTION: 'MAILCAGE_FOLDED_HEADER_INJECTION',
  SMTP_SMUGGLING: 'MAILCAGE_SMTP_SMUGGLING',
  BARE_LINE_BREAK: 'MAILCAGE_BARE_LINE_BREAK',
  HEADER_NAME_INVALID: 'MAILCAGE_HEADER_NAME_INVALID',
  HEADER_NAME_FORBIDDEN: 'MAILCAGE_HEADER_NAME_FORBIDDEN',
  HEADER_NAME_TOO_LONG: 'MAILCAGE_HEADER_NAME_TOO_LONG',
  HEADER_VALUE_INVALID: 'MAILCAGE_HEADER_VALUE_INVALID',
  HEADER_VALUE_TOO_LONG: 'MAILCAGE_HEADER_VALUE_TOO_LONG',
  HEADER_COUNT_EXCEEDED: 'MAILCAGE_HEADER_COUNT_EXCEEDED',
  DUPLICATE_SECURITY_HEADER: 'MAILCAGE_DUPLICATE_SECURITY_HEADER',
  ENCODED_WORD_MALFORMED: 'MAILCAGE_ENCODED_WORD_MALFORMED',
  ENCODED_WORD_UNSUPPORTED_CHARSET: 'MAILCAGE_ENCODED_WORD_UNSUPPORTED_CHARSET',
  ENCODED_WORD_UNSUPPORTED_ENCODING: 'MAILCAGE_ENCODED_WORD_UNSUPPORTED_ENCODING',
  ENCODED_WORD_UNSAFE_CONTENT: 'MAILCAGE_ENCODED_WORD_UNSAFE_CONTENT',
  ENCODED_WORD_TOO_LONG: 'MAILCAGE_ENCODED_WORD_TOO_LONG',
  ADDRESS_INPUT_TOO_LONG: 'MAILCAGE_ADDRESS_INPUT_TOO_LONG',
  ADDRESS_TOO_LONG: 'MAILCAGE_ADDRESS_TOO_LONG',
  ADDRESS_SYNTAX: 'MAILCAGE_ADDRESS_SYNTAX',
  EMPTY_LOCAL_PART: 'MAILCAGE_EMPTY_LOCAL_PART',
  EMPTY_DOMAIN: 'MAILCAGE_EMPTY_DOMAIN',
  LOCAL_PART_TOO_LONG: 'MAILCAGE_LOCAL_PART_TOO_LONG',
  LOCAL_PART_SYNTAX: 'MAILCAGE_LOCAL_PART_SYNTAX',
  LOCAL_PART_DOT_SYNTAX: 'MAILCAGE_LOCAL_PART_DOT_SYNTAX',
  INTERNATIONALIZED_LOCAL_PART: 'MAILCAGE_INTERNATIONALIZED_LOCAL_PART',
  QUOTED_LOCAL_PART: 'MAILCAGE_QUOTED_LOCAL_PART',
  COMMENT_FORBIDDEN: 'MAILCAGE_COMMENT_FORBIDDEN',
  SOURCE_ROUTE_FORBIDDEN: 'MAILCAGE_SOURCE_ROUTE_FORBIDDEN',
  IP_LITERAL_DOMAIN: 'MAILCAGE_IP_LITERAL_DOMAIN',
  DOMAIN_TOO_LONG: 'MAILCAGE_DOMAIN_TOO_LONG',
  DOMAIN_LABEL_TOO_LONG: 'MAILCAGE_DOMAIN_LABEL_TOO_LONG',
  DOMAIN_SYNTAX: 'MAILCAGE_DOMAIN_SYNTAX',
  DOMAIN_LABEL_SYNTAX: 'MAILCAGE_DOMAIN_LABEL_SYNTAX',
  DOMAIN_DOT_SYNTAX: 'MAILCAGE_DOMAIN_DOT_SYNTAX',
  PUNYCODE_DOMAIN: 'MAILCAGE_PUNYCODE_DOMAIN',
  INTERNATIONALIZED_DOMAIN: 'MAILCAGE_INTERNATIONALIZED_DOMAIN',
  MIXED_SCRIPT_DOMAIN: 'MAILCAGE_MIXED_SCRIPT_DOMAIN',
  CONFUSABLE_SCRIPT_DOMAIN: 'MAILCAGE_CONFUSABLE_SCRIPT_DOMAIN',
  DISPLAY_NAME_INVALID: 'MAILCAGE_DISPLAY_NAME_INVALID',
  DISPLAY_NAME_SPOOFING: 'MAILCAGE_DISPLAY_NAME_SPOOFING',
  DISPLAY_NAME_CONTAINS_ADDRESS: 'MAILCAGE_DISPLAY_NAME_CONTAINS_ADDRESS',
  MULTIPLE_ANGLE_ADDRESSES: 'MAILCAGE_MULTIPLE_ANGLE_ADDRESSES',
  MIME_BOUNDARY_INVALID: 'MAILCAGE_MIME_BOUNDARY_INVALID',
  MIME_BOUNDARY_TOO_LONG: 'MAILCAGE_MIME_BOUNDARY_TOO_LONG',
  MIME_BOUNDARY_CHARACTER: 'MAILCAGE_MIME_BOUNDARY_CHARACTER',
  SPF_RECORD_INVALID: 'MAILCAGE_SPF_RECORD_INVALID',
  SPF_VERSION_INVALID: 'MAILCAGE_SPF_VERSION_INVALID',
  SPF_MECHANISM_INVALID: 'MAILCAGE_SPF_MECHANISM_INVALID',
  SPF_MODIFIER_INVALID: 'MAILCAGE_SPF_MODIFIER_INVALID',
  SPF_DOMAIN_INVALID: 'MAILCAGE_SPF_DOMAIN_INVALID',
  SPF_IP_INVALID: 'MAILCAGE_SPF_IP_INVALID',
  SPF_LOOKUP_LIMIT: 'MAILCAGE_SPF_LOOKUP_LIMIT',
  SPF_DEPRECATED_PTR: 'MAILCAGE_SPF_DEPRECATED_PTR',
  SPF_ALL_PASS: 'MAILCAGE_SPF_ALL_PASS',
  SPF_ALL_NEUTRAL: 'MAILCAGE_SPF_ALL_NEUTRAL',
  SPF_ALL_SOFTFAIL: 'MAILCAGE_SPF_ALL_SOFTFAIL',
  SPF_NO_ALL_OR_REDIRECT: 'MAILCAGE_SPF_NO_ALL_OR_REDIRECT',
  SPF_BROAD_CIDR: 'MAILCAGE_SPF_BROAD_CIDR',
  SPF_DUPLICATE_MECHANISM: 'MAILCAGE_SPF_DUPLICATE_MECHANISM',
  SPF_REDIRECT_WITH_ALL: 'MAILCAGE_SPF_REDIRECT_WITH_ALL',
  SPF_UNREACHABLE_AFTER_ALL: 'MAILCAGE_SPF_UNREACHABLE_AFTER_ALL',
  DMARC_RECORD_INVALID: 'MAILCAGE_DMARC_RECORD_INVALID',
  DMARC_VERSION_INVALID: 'MAILCAGE_DMARC_VERSION_INVALID',
  DMARC_TAG_INVALID: 'MAILCAGE_DMARC_TAG_INVALID',
  DMARC_DUPLICATE_TAG: 'MAILCAGE_DMARC_DUPLICATE_TAG',
  DMARC_UNKNOWN_TAG: 'MAILCAGE_DMARC_UNKNOWN_TAG',
  DMARC_POLICY_MISSING: 'MAILCAGE_DMARC_POLICY_MISSING',
  DMARC_POLICY_INVALID: 'MAILCAGE_DMARC_POLICY_INVALID',
  DMARC_POLICY_NONE: 'MAILCAGE_DMARC_POLICY_NONE',
  DMARC_SUBPOLICY_WEAKER: 'MAILCAGE_DMARC_SUBPOLICY_WEAKER',
  DMARC_PERCENT_INVALID: 'MAILCAGE_DMARC_PERCENT_INVALID',
  DMARC_PARTIAL_PERCENT: 'MAILCAGE_DMARC_PARTIAL_PERCENT',
  DMARC_RUA_MISSING: 'MAILCAGE_DMARC_RUA_MISSING',
  DMARC_URI_INVALID: 'MAILCAGE_DMARC_URI_INVALID',
  DMARC_TAG_VALUE_INVALID: 'MAILCAGE_DMARC_TAG_VALUE_INVALID',
  DKIM_RECORD_INVALID: 'MAILCAGE_DKIM_RECORD_INVALID',
  DKIM_VERSION_INVALID: 'MAILCAGE_DKIM_VERSION_INVALID',
  DKIM_VERSION_MISSING: 'MAILCAGE_DKIM_VERSION_MISSING',
  DKIM_TAG_INVALID: 'MAILCAGE_DKIM_TAG_INVALID',
  DKIM_DUPLICATE_TAG: 'MAILCAGE_DKIM_DUPLICATE_TAG',
  DKIM_UNKNOWN_TAG: 'MAILCAGE_DKIM_UNKNOWN_TAG',
  DKIM_KEY_MISSING: 'MAILCAGE_DKIM_KEY_MISSING',
  DKIM_KEY_REVOKED: 'MAILCAGE_DKIM_KEY_REVOKED',
  DKIM_KEY_BASE64_INVALID: 'MAILCAGE_DKIM_KEY_BASE64_INVALID',
  DKIM_KEY_PARSE_UNUSUAL: 'MAILCAGE_DKIM_KEY_PARSE_UNUSUAL',
  DKIM_WEAK_RSA_KEY: 'MAILCAGE_DKIM_WEAK_RSA_KEY',
  DKIM_TEST_MODE: 'MAILCAGE_DKIM_TEST_MODE',
  DKIM_TAG_VALUE_INVALID: 'MAILCAGE_DKIM_TAG_VALUE_INVALID',
  FILENAME_INPUT_TOO_LONG: 'MAILCAGE_FILENAME_INPUT_TOO_LONG'
});

export const CODE = MAILCAGE_ERROR_CODES;

export class MailCageError extends Error {
  constructor(code, message, details) {
    super(String(code) + ': ' + String(message));
    this.name = 'MailCageError';
    this.code = code;
    this.reason = String(message);
    if (details && typeof details === 'object') {
      for (const key of Object.keys(details)) {
        if (details[key] !== undefined) this[key] = details[key];
      }
    }
  }

  toJSON() {
    const output = {
      name: this.name,
      code: this.code,
      reason: this.reason
    };
    for (const key of ['position', 'index', 'header', 'tag', 'mechanism', 'value', 'limit', 'actual', 'line', 'column']) {
      if (this[key] !== undefined) output[key] = this[key];
    }
    return output;
  }
}

export const MAILCAGE_DEFAULT_POLICY = Object.freeze({
  strict: false,
  maxFindings: 256,
  maxInputBytes: 4096,
  maxHeaderCount: 100,
  maxHeaderNameLength: 128,
  maxHeaderValueBytes: 2048,
  maxTotalHeaderBytes: 16384,
  maxAddressInputBytes: 1024,
  maxDisplayNameBytes: 256,
  requireAngleBrackets: false,
  allowDisplayName: true,
  allowUnicodeDomain: true,
  allowPunycode: true,
  rejectMixedScript: true,
  rejectConfusableScript: false,
  rejectDisplayNameSpoofing: true,
  maxMimeBoundaryLength: 70,
  maxFilenameBytes: 100,
  spfMaxLookups: 10,
  maxRecordLength: 4096,
  maxRecordTerms: 128,
  maxEncodedWordLength: 75
});

const ERROR = MAILCAGE_ERROR_CODES;
const OPTION_KEYS = new Set(Object.keys(MAILCAGE_DEFAULT_POLICY));
const INTEGER_OPTION_KEYS = new Set([
  'maxFindings',
  'maxInputBytes',
  'maxHeaderCount',
  'maxHeaderNameLength',
  'maxHeaderValueBytes',
  'maxTotalHeaderBytes',
  'maxAddressInputBytes',
  'maxDisplayNameBytes',
  'maxMimeBoundaryLength',
  'maxFilenameBytes',
  'spfMaxLookups',
  'maxRecordLength',
  'maxRecordTerms',
  'maxEncodedWordLength'
]);
const BOOLEAN_OPTION_KEYS = new Set([
  'strict',
  'requireAngleBrackets',
  'allowDisplayName',
  'allowUnicodeDomain',
  'allowPunycode',
  'rejectMixedScript',
  'rejectConfusableScript',
  'rejectDisplayNameSpoofing'
]);

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder('utf-8', { fatal: true });
const ASCII_PRINTABLE_RE = /^[\x20-\x7E]*$/;
const CONTROL_RE = /[\u0000-\u001F\u007F-\u009F]/;
const CR_OR_LF_RE = /[\r\n]/;
const BIDI_OR_FORMAT_RE = /[\p{Cf}\u2028\u2029]/u;
const HEADER_NAME_RE = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;
const ATOM_TEXT_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+$/;
const FORBIDDEN_PROTOTYPE_HEADER_NAMES = new Set([
  '__proto__',
  'prototype',
  'constructor',
  'tostring',
  'valueof',
  'hasownproperty',
  'isprototypeof',
  'propertyisenumerable',
  'tolocalestring',
  '__definegetter__',
  '__definesetter__',
  '__lookupgetter__',
  '__lookupsetter__'
]);
const SECURITY_SENSITIVE_HEADERS = new Set([
  'from',
  'sender',
  'reply-to',
  'return-path',
  'subject',
  'message-id',
  'date',
  'mime-version',
  'content-type'
]);
const SMTP_SMUGGLING_RE = /(?:^|[\r\n])(?:\.[\r\n]+)?[ \t]*(?:(?:MAIL[ \t]+FROM|RCPT[ \t]+TO)[ \t]*:|(?:EHLO|HELO|VRFY|EXPN)[ \t]+[^\r\n]|(?:DATA|RSET|QUIT|NOOP)(?=[ \t]*(?:[\r\n]|$)))/i;
const DOT_BREAK_SMUGGLING_RE = /[\r\n]\.[\r\n]/;

function utf8Length(value) {
  return textEncoder.encode(value).length;
}

function hasUnpairedSurrogates(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(index + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) return true;
      index += 1;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      return true;
    }
  }
  return false;
}

function firstUnpairedSurrogateIndex(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(index + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) return index;
      index += 1;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      return index;
    }
  }
  return -1;
}

function charHex(char) {
  return 'U+' + char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
}

function firstMatchIndex(value, regex) {
  const match = regex.exec(value);
  return match ? match.index : -1;
}

function isPlainObject(value) {
  if (value === null || typeof value !== 'object') return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Object.keys(value)) deepFreeze(value[key]);
  }
  return value;
}

function makeFinding(code, severity, message, details) {
  const output = {
    code,
    severity,
    message
  };
  if (details && typeof details === 'object') {
    for (const key of Object.keys(details)) {
      if (details[key] !== undefined) output[key] = details[key];
    }
  }
  return Object.freeze(output);
}

function severityRank(severity) {
  if (severity === 'critical') return 4;
  if (severity === 'error') return 3;
  if (severity === 'warning') return 2;
  if (severity === 'info') return 1;
  return 0;
}

function summarizeFindings(findings, strict) {
  let highest = 0;
  let errors = 0;
  let warnings = 0;
  let infos = 0;
  for (const item of findings) {
    const rank = severityRank(item.severity);
    if (rank > highest) highest = rank;
    if (rank === 3 || rank === 4) errors += 1;
    else if (rank === 2) warnings += 1;
    else if (rank === 1) infos += 1;
  }
  const risk = highest >= 4 ? 'critical' : highest === 3 ? 'high' : highest === 2 ? 'medium' : highest === 1 ? 'low' : 'safe';
  let score = 100;
  for (const item of findings) {
    if (item.severity === 'critical') score -= 40;
    else if (item.severity === 'error') score -= 25;
    else if (item.severity === 'warning') score -= 10;
    else score -= 2;
  }
  if (score < 0) score = 0;
  return Object.freeze({
    risk,
    score,
    errors,
    warnings,
    infos,
    safe: errors === 0 && (!strict || warnings === 0)
  });
}

function limitedFindings(findings, maxFindings) {
  if (findings.length <= maxFindings) return Object.freeze(findings.slice());
  const kept = findings.slice(0, maxFindings);
  kept.push(makeFinding(ERROR.RESOURCE_LIMIT, 'error', 'finding limit exceeded', {
    limit: maxFindings,
    actual: findings.length
  }));
  return Object.freeze(kept);
}

function finalizeReport(kind, findings, options, extra) {
  const bounded = limitedFindings(findings, options.maxFindings);
  const summary = summarizeFindings(bounded, options.strict);
  const report = {
    valid: summary.errors === 0,
    safe: summary.safe,
    risk: summary.risk,
    score: summary.score,
    findings: bounded,
    code: bounded.length > 0 ? bounded[0].code : null,
    kind
  };
  if (extra && typeof extra === 'object') {
    for (const key of Object.keys(extra)) report[key] = extra[key];
  }
  return deepFreeze(report);
}

function invalidOptions(message, details) {
  throw new MailCageError(ERROR.INVALID_OPTIONS, message, details);
}

function resolveOptions(overrides, base) {
  const sourceBase = base || MAILCAGE_DEFAULT_POLICY;
  const output = Object.assign({}, sourceBase);
  if (overrides === undefined || overrides === null) return Object.freeze(output);
  if (!isPlainObject(overrides)) invalidOptions('options must be a plain object');
  for (const key of Object.keys(overrides)) {
    if (!OPTION_KEYS.has(key)) invalidOptions('unknown option', { value: key });
    const value = overrides[key];
    if (INTEGER_OPTION_KEYS.has(key)) {
      if (!Number.isSafeInteger(value) || value < 0) {
        invalidOptions('integer option must be a nonnegative safe integer', { value: key });
      }
    } else if (BOOLEAN_OPTION_KEYS.has(key)) {
      if (typeof value !== 'boolean') invalidOptions('boolean option must be true or false', { value: key });
    }
    output[key] = value;
  }
  return Object.freeze(output);
}

function inputTypeName(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function scanUnicodeSafety(value, context, findings, details) {
  const position = firstUnpairedSurrogateIndex(value);
  if (position !== -1) {
    findings.push(makeFinding(ERROR.UNPAIRED_SURROGATE, 'error', 'input contains an unpaired surrogate', Object.assign({
      position
    }, details)));
  }
  const controlIndex = firstMatchIndex(value, CONTROL_RE);
  if (controlIndex !== -1) {
    findings.push(makeFinding(ERROR.CONTROL_CHARACTER, context === 'header' ? 'critical' : 'error', 'input contains a C0, C1, or DEL control character', Object.assign({
      position: controlIndex,
      value: charHex(value[controlIndex])
    }, details)));
  }
  const bidiIndex = firstMatchIndex(value, BIDI_OR_FORMAT_RE);
  if (bidiIndex !== -1) {
    findings.push(makeFinding(ERROR.BIDI_CONTROL, context === 'header' ? 'critical' : 'error', 'input contains a bidirectional or format control character', Object.assign({
      position: bidiIndex,
      value: charHex(value[bidiIndex])
    }, details)));
  }
}

function truncateUtf8(value, maxBytes) {
  if (utf8Length(value) <= maxBytes) return value;
  let low = 0;
  let high = value.length;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (utf8Length(value.slice(0, middle)) <= maxBytes) low = middle;
    else high = middle - 1;
  }
  let output = value.slice(0, low);
  if (output.length > 0) {
    const last = output.charCodeAt(output.length - 1);
    if (last >= 0xd800 && last <= 0xdbff) output = output.slice(0, -1);
  }
  return output;
}

const BASE64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const BASE64_LOOKUP = (() => {
  const table = new Map();
  for (let index = 0; index < BASE64_ALPHABET.length; index += 1) table.set(BASE64_ALPHABET[index], index);
  return table;
})();

function encodeBase64(bytes) {
  let output = '';
  for (let index = 0; index < bytes.length; index += 3) {
    const a = bytes[index];
    const hasB = index + 1 < bytes.length;
    const hasC = index + 2 < bytes.length;
    const b = hasB ? bytes[index + 1] : 0;
    const c = hasC ? bytes[index + 2] : 0;
    output += BASE64_ALPHABET[a >> 2];
    output += BASE64_ALPHABET[((a & 3) << 4) | (b >> 4)];
    output += hasB ? BASE64_ALPHABET[((b & 15) << 2) | (c >> 6)] : '=';
    output += hasC ? BASE64_ALPHABET[c & 63] : '=';
  }
  return output;
}

function decodeBase64Strict(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length % 4 !== 0) return null;
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(value)) return null;
  const firstPadding = value.indexOf('=');
  if (firstPadding !== -1 && firstPadding < value.length - 2) return null;
  if (firstPadding !== -1 && value.slice(firstPadding) !== '='.repeat(value.length - firstPadding)) return null;
  const bytes = [];
  for (let index = 0; index < value.length; index += 4) {
    const chars = value.slice(index, index + 4);
    if (chars.length < 4) return null;
    const padding = chars.indexOf('=');
    if (padding !== -1 && index + 4 !== value.length) return null;
    const n0 = BASE64_LOOKUP.get(chars[0]);
    const n1 = BASE64_LOOKUP.get(chars[1]);
    if (n0 === undefined || n1 === undefined) return null;
    const n2 = chars[2] === '=' ? 0 : BASE64_LOOKUP.get(chars[2]);
    const n3 = chars[3] === '=' ? 0 : BASE64_LOOKUP.get(chars[3]);
    if ((chars[2] !== '=' && n2 === undefined) || (chars[3] !== '=' && n3 === undefined)) return null;
    if (chars[2] === '=' && (n1 & 15) !== 0) return null;
    if (chars[2] !== '=' && chars[3] === '=' && (n2 & 3) !== 0) return null;
    bytes.push((n0 << 2) | (n1 >> 4));
    if (chars[2] !== '=') bytes.push(((n1 & 15) << 4) | (n2 >> 2));
    if (chars[3] !== '=') bytes.push(((n2 & 3) << 6) | n3);
  }
  return new Uint8Array(bytes);
}

function decodeUtf8Strict(bytes) {
  try {
    return textDecoder.decode(bytes);
  } catch {
    return null;
  }
}

function validateEncodedWordToken(token) {
  if (token.length > 75) {
    return { ok: false, code: ERROR.ENCODED_WORD_TOO_LONG, message: 'encoded-word exceeds the RFC 2047 75 character limit' };
  }
  if (!token.startsWith('=?') || !token.endsWith('?=')) {
    return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word delimiters are malformed' };
  }
  const inner = token.slice(2, -2);
  const first = inner.indexOf('?');
  const second = first === -1 ? -1 : inner.indexOf('?', first + 1);
  if (first <= 0 || second <= first + 1 || second === inner.length - 1) {
    return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word fields are malformed' };
  }
  const charset = inner.slice(0, first);
  const encoding = inner.slice(first + 1, second);
  const encodedText = inner.slice(second + 1);
  if (!/^[A-Za-z0-9_-]+$/.test(charset) || !/^[A-Za-z]$/.test(encoding)) {
    return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word charset or encoding label is malformed' };
  }
  if (encodedText.length === 0 || !ASCII_PRINTABLE_RE.test(encodedText) || encodedText.includes('?') || encodedText.includes(' ')) {
    return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word payload contains forbidden characters' };
  }
  const normalizedCharset = charset.toUpperCase().replace(/_/g, '-');
  if (!/^[BQ]$/i.test(encoding)) {
    return { ok: false, code: ERROR.ENCODED_WORD_UNSUPPORTED_ENCODING, message: 'encoded-word encoding is not B or Q' };
  }
  if (!['UTF-8', 'UTF8', 'US-ASCII', 'ASCII', 'ISO-8859-1', 'LATIN1'].includes(normalizedCharset)) {
    return { ok: false, code: ERROR.ENCODED_WORD_UNSUPPORTED_CHARSET, message: 'encoded-word charset is not in the audited safe set', value: charset };
  }
  let bytes;
  if (/^B$/i.test(encoding)) {
    bytes = decodeBase64Strict(encodedText);
    if (bytes === null) {
      return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word Base64 payload is not strict canonical Base64' };
    }
  } else {
    const out = [];
    for (let index = 0; index < encodedText.length; index += 1) {
      const char = encodedText[index];
      if (char === '_') {
        out.push(0x20);
      } else if (char === '=') {
        if (index + 2 >= encodedText.length || !/^[0-9A-Fa-f]{2}$/.test(encodedText.slice(index + 1, index + 3))) {
          return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word Q payload has malformed hex escape' };
        }
        out.push(parseInt(encodedText.slice(index + 1, index + 3), 16));
        index += 2;
      } else {
        const code = char.charCodeAt(0);
        if (code < 33 || code > 126 || char === '?') {
          return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word Q payload has forbidden characters' };
        }
        out.push(code);
      }
    }
    bytes = new Uint8Array(out);
  }
  let decoded;
  if (normalizedCharset === 'ISO-8859-1' || normalizedCharset === 'LATIN1') {
    decoded = '';
    for (const byte of bytes) decoded += String.fromCharCode(byte);
  } else {
    decoded = decodeUtf8Strict(bytes);
    if (decoded === null) {
      return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'encoded-word payload is not valid UTF-8' };
    }
    if ((normalizedCharset === 'US-ASCII' || normalizedCharset === 'ASCII') && !ASCII_PRINTABLE_RE.test(decoded)) {
      return { ok: false, code: ERROR.ENCODED_WORD_MALFORMED, message: 'US-ASCII encoded-word payload contains non-ASCII or non-printable data' };
    }
  }
  if (CONTROL_RE.test(decoded) || BIDI_OR_FORMAT_RE.test(decoded) || hasUnpairedSurrogates(decoded)) {
    return { ok: false, code: ERROR.ENCODED_WORD_UNSAFE_CONTENT, message: 'decoded encoded-word contains control, bidirectional, or malformed Unicode data' };
  }
  return { ok: true, decoded, charset: normalizedCharset, encoding: encoding.toUpperCase() };
}

function isForbiddenPrototypeHeaderName(name) {
  return typeof name === 'string' && FORBIDDEN_PROTOTYPE_HEADER_NAMES.has(name.toLowerCase());
}

function scanEncodedWords(value, findings, details) {
  let searchFrom = 0;
  while (searchFrom < value.length) {
    const start = value.indexOf('=?', searchFrom);
    if (start === -1) break;
    const end = value.indexOf('?=', start + 2);
    if (end === -1) {
      findings.push(makeFinding(ERROR.ENCODED_WORD_MALFORMED, 'error', 'encoded-word starts without a closing delimiter', Object.assign({ position: start }, details)));
      searchFrom = start + 2;
      continue;
    }
    const token = value.slice(start, end + 2);
    const result = validateEncodedWordToken(token);
    if (!result.ok) {
      findings.push(makeFinding(result.code, 'error', result.message, Object.assign({ position: start }, details)));
    }
    searchFrom = end + 2;
  }
}

function replaceUnsafeEncodedWords(value) {
  let output = '';
  let cursor = 0;
  let changed = false;
  while (cursor < value.length) {
    const start = value.indexOf('=?', cursor);
    if (start === -1) {
      output += value.slice(cursor);
      break;
    }
    output += value.slice(cursor, start);
    const end = value.indexOf('?=', start + 2);
    if (end === -1) {
      output += '[encoded-word-removed]';
      cursor = start + 2;
      changed = true;
      continue;
    }
    const token = value.slice(start, end + 2);
    const result = validateEncodedWordToken(token);
    if (result.ok) output += token;
    else {
      output += '[encoded-word-removed]';
      changed = true;
    }
    cursor = end + 2;
  }
  return { value: output, changed };
}

export function validateHeaderName(name, options) {
  const opts = resolveOptions(options);
  const findings = [];
  if (typeof name !== 'string') {
    findings.push(makeFinding(ERROR.INVALID_INPUT, 'error', 'header name must be a string', { actual: inputTypeName(name) }));
  } else if (name.length === 0) {
    findings.push(makeFinding(ERROR.HEADER_NAME_INVALID, 'error', 'header name is empty'));
  } else {
    if (name.length > opts.maxHeaderNameLength) {
      findings.push(makeFinding(ERROR.HEADER_NAME_TOO_LONG, 'error', 'header name exceeds the configured length limit', {
        limit: opts.maxHeaderNameLength,
        actual: name.length
      }));
    }
    if (isForbiddenPrototypeHeaderName(name)) {
      findings.push(makeFinding(ERROR.HEADER_NAME_FORBIDDEN, 'error', 'header name collides with a dangerous JavaScript object property', { value: name }));
    }
    if (!HEADER_NAME_RE.test(name)) {
      findings.push(makeFinding(ERROR.HEADER_NAME_INVALID, 'error', 'header name is not an RFC token', { value: name }));
    }
  }
  return finalizeReport('header-name', findings, opts, {
    normalized: typeof name === 'string' && findings.length === 0 ? name.toLowerCase() : null
  });
}

export function sanitizeHeaderValue(value, options) {
  const opts = resolveOptions(options);
  if (typeof value !== 'string') {
    throw new MailCageError(ERROR.INVALID_INPUT, 'header value must be a string', { actual: inputTypeName(value) });
  }
  let input = value;
  if (utf8Length(input) > opts.maxInputBytes) input = truncateUtf8(input, opts.maxInputBytes);
  let output = '';
  for (const char of input) {
    if (CR_OR_LF_RE.test(char) || CONTROL_RE.test(char)) output += ' ';
    else if (BIDI_OR_FORMAT_RE.test(char)) continue;
    else output += char;
  }
  output = output.replace(/[ \t]+/g, ' ').trim();
  output = replaceUnsafeEncodedWords(output).value;
  output = truncateUtf8(output, opts.maxHeaderValueBytes);
  return output;
}

export function encodeHeaderWord(value, options) {
  const opts = resolveOptions(options);
  if (typeof value !== 'string') {
    throw new MailCageError(ERROR.INVALID_INPUT, 'encoded-word input must be a string', { actual: inputTypeName(value) });
  }
  if (utf8Length(value) > opts.maxInputBytes) {
    throw new MailCageError(ERROR.RESOURCE_LIMIT, 'encoded-word input exceeds the configured input byte limit', {
      limit: opts.maxInputBytes,
      actual: utf8Length(value)
    });
  }
  if (value.length === 0) {
    throw new MailCageError(ERROR.INVALID_INPUT, 'encoded-word input must not be empty');
  }
  if (CONTROL_RE.test(value) || BIDI_OR_FORMAT_RE.test(value) || hasUnpairedSurrogates(value)) {
    throw new MailCageError(ERROR.ENCODED_WORD_UNSAFE_CONTENT, 'encoded-word input contains control, bidirectional, or malformed Unicode data');
  }
  const token = '=?UTF-8?B?' + encodeBase64(textEncoder.encode(value)) + '?=';
  const hardLimit = Math.min(opts.maxEncodedWordLength, 75);
  if (token.length > hardLimit) {
    throw new MailCageError(ERROR.ENCODED_WORD_TOO_LONG, 'encoded-word exceeds the configured encoded-word length limit', {
      limit: hardLimit,
      actual: token.length
    });
  }
  return token;
}

function normalizeHeaderEntries(headers, findings, opts) {
  const entries = [];
  let totalBytes = 0;
  const pushEntry = (name, value, index, source) => {
    if (entries.length >= opts.maxHeaderCount) {
      findings.push(makeFinding(ERROR.HEADER_COUNT_EXCEEDED, 'error', 'header count exceeds the configured limit', {
        limit: opts.maxHeaderCount,
        actual: entries.length + 1
      }));
      return false;
    }
    entries.push({ name, value, index, source });
    totalBytes += (typeof name === 'string' ? utf8Length(name) : 0) + (typeof value === 'string' ? utf8Length(value) : 0);
    return true;
  };

  if (typeof headers === 'string') {
    if (utf8Length(headers) > opts.maxTotalHeaderBytes) {
      findings.push(makeFinding(ERROR.HEADER_VALUE_TOO_LONG, 'error', 'raw header block exceeds the configured total byte limit', {
        limit: opts.maxTotalHeaderBytes,
        actual: utf8Length(headers)
      }));
      return entries;
    }
    if (SMTP_SMUGGLING_RE.test(headers) || DOT_BREAK_SMUGGLING_RE.test(headers)) {
      findings.push(makeFinding(ERROR.SMTP_SMUGGLING, 'critical', 'raw header block contains an SMTP command smuggling shape'));
    }
    const lines = headers.split(/\r\n|\r|\n/);
    let current = null;
    let index = 0;
    for (const line of lines) {
      if (line.length === 0) continue;
      if ((line[0] === ' ' || line[0] === '\t') && current !== null) {
        current.value += '\n' + line;
        continue;
      }
      const colon = line.indexOf(':');
      if (colon <= 0) {
        findings.push(makeFinding(ERROR.HEADER_NAME_INVALID, 'error', 'raw header line does not contain a header name followed by a colon', { index }));
        index += 1;
        current = null;
        continue;
      }
      const name = line.slice(0, colon);
      const value = line.slice(colon + 1).replace(/^[ \t]+/, '');
      if (!pushEntry(name, value, entries.length, 'raw')) break;
      current = entries[entries.length - 1];
      index += 1;
    }
    return entries;
  }

  if (headers instanceof Map) {
    let index = 0;
    for (const [name, value] of headers.entries()) {
      if (Array.isArray(value)) {
        for (const item of value) {
          if (!pushEntry(name, item, index, 'map')) return entries;
          index += 1;
        }
      } else {
        if (!pushEntry(name, value, index, 'map')) return entries;
        index += 1;
      }
    }
    return entries;
  }

  if (Array.isArray(headers)) {
    for (let index = 0; index < headers.length; index += 1) {
      const item = headers[index];
      if (!Array.isArray(item) || item.length !== 2) {
        findings.push(makeFinding(ERROR.INVALID_INPUT, 'error', 'header entry arrays must contain exactly [name, value]', { index }));
        continue;
      }
      if (!pushEntry(item[0], item[1], index, 'array')) break;
    }
    return entries;
  }

  if (isPlainObject(headers)) {
    let index = 0;
    for (const name of Object.keys(headers)) {
      const value = headers[name];
      if (Array.isArray(value)) {
        for (const item of value) {
          if (!pushEntry(name, item, index, 'object')) return entries;
          index += 1;
        }
      } else {
        if (!pushEntry(name, value, index, 'object')) return entries;
        index += 1;
      }
    }
    return entries;
  }

  findings.push(makeFinding(ERROR.INVALID_INPUT, 'error', 'headers must be a raw header block, tuple array, Map, or plain object', {
    actual: inputTypeName(headers)
  }));
  return entries;
}

function auditOneHeaderValue(value, entry, findings) {
  const details = { header: entry.name, index: entry.index };
  if (typeof value !== 'string') {
    findings.push(makeFinding(ERROR.HEADER_VALUE_INVALID, 'error', 'header value must be a string', Object.assign({ actual: inputTypeName(value) }, details)));
    return;
  }
  if (CR_OR_LF_RE.test(value)) {
    if (/\r\n[ \t]+/.test(value)) {
      findings.push(makeFinding(ERROR.FOLDED_HEADER_INJECTION, 'critical', 'header value contains folded-header injection', Object.assign({ position: firstMatchIndex(value, /\r\n[ \t]+/) }, details)));
    }
    if (SMTP_SMUGGLING_RE.test(value) || DOT_BREAK_SMUGGLING_RE.test(value)) {
      findings.push(makeFinding(ERROR.SMTP_SMUGGLING, 'critical', 'header value contains an SMTP command smuggling shape', Object.assign({ position: firstMatchIndex(value, CR_OR_LF_RE) }, details)));
    }
    if (/[^\r]\n|\r[^\n]/.test(value) || value.startsWith('\n') || value.startsWith('\r') || value.endsWith('\n') || value.endsWith('\r')) {
      findings.push(makeFinding(ERROR.BARE_LINE_BREAK, 'critical', 'header value contains a bare CR or LF line break', Object.assign({ position: firstMatchIndex(value, CR_OR_LF_RE) }, details)));
    }
    findings.push(makeFinding(ERROR.CRLF_INJECTION, 'critical', 'header value contains CR or LF', Object.assign({ position: firstMatchIndex(value, CR_OR_LF_RE) }, details)));
  }
  scanUnicodeSafety(value, 'header', findings, details);
  scanEncodedWords(value, findings, details);
}

export function auditHeaders(headers, options) {
  const opts = resolveOptions(options);
  const findings = [];
  const entries = normalizeHeaderEntries(headers, findings, opts);
  let totalBytes = 0;
  const counts = new Map();
  const securityCounts = new Map();

  for (const entry of entries) {
    const details = { header: entry.name, index: entry.index };
    if (typeof entry.name !== 'string' || entry.name.length === 0 || !HEADER_NAME_RE.test(entry.name)) {
      findings.push(makeFinding(ERROR.HEADER_NAME_INVALID, 'error', 'header name is empty, not a string, or not an RFC token', details));
    } else if (isForbiddenPrototypeHeaderName(entry.name)) {
      findings.push(makeFinding(ERROR.HEADER_NAME_FORBIDDEN, 'error', 'header name collides with a dangerous JavaScript object property', details));
    } else {
      if (entry.name.length > opts.maxHeaderNameLength) {
        findings.push(makeFinding(ERROR.HEADER_NAME_TOO_LONG, 'error', 'header name exceeds the configured length limit', Object.assign({
          limit: opts.maxHeaderNameLength,
          actual: entry.name.length
        }, details)));
      }
      const canonical = entry.name.toLowerCase();
      counts.set(canonical, (counts.get(canonical) || 0) + 1);
      if (SECURITY_SENSITIVE_HEADERS.has(canonical)) {
        securityCounts.set(canonical, (securityCounts.get(canonical) || 0) + 1);
      }
      totalBytes += utf8Length(entry.name);
    }

    if (typeof entry.value === 'string') {
      totalBytes += utf8Length(entry.value);
      if (utf8Length(entry.value) > opts.maxHeaderValueBytes) {
        findings.push(makeFinding(ERROR.HEADER_VALUE_TOO_LONG, 'error', 'header value exceeds the configured byte limit', Object.assign({
          limit: opts.maxHeaderValueBytes,
          actual: utf8Length(entry.value)
        }, details)));
      }
    }
    auditOneHeaderValue(entry.value, entry, findings);
  }

  if (totalBytes > opts.maxTotalHeaderBytes) {
    findings.push(makeFinding(ERROR.HEADER_VALUE_TOO_LONG, 'error', 'header block exceeds the configured total byte limit', {
      limit: opts.maxTotalHeaderBytes,
      actual: totalBytes
    }));
  }

  let duplicateSecurityHeaders = 0;
  for (const [name, count] of securityCounts.entries()) {
    if (count > 1) {
      duplicateSecurityHeaders += 1;
      findings.push(makeFinding(ERROR.DUPLICATE_SECURITY_HEADER, 'error', 'security-sensitive header appears more than once', {
        header: name,
        actual: count
      }));
    }
  }

  const stats = {
    count: entries.length,
    totalBytes,
    duplicateSecurityHeaders,
    securitySensitiveCount: securityCounts.size
  };
  return finalizeReport('headers', findings, opts, { stats });
}

const PUNY_BASE = 36;
const PUNY_TMIN = 1;
const PUNY_TMAX = 26;
const PUNY_SKEW = 38;
const PUNY_DAMP = 700;
const PUNY_INITIAL_BIAS = 72;
const PUNY_INITIAL_N = 128;

function punyAdapt(delta, numPoints, firstTime) {
  delta = firstTime ? Math.floor(delta / PUNY_DAMP) : Math.floor(delta / 2);
  delta += Math.floor(delta / numPoints);
  let steps = 0;
  while (delta > Math.floor(((PUNY_BASE - PUNY_TMIN) * PUNY_TMAX) / 2)) {
    delta = Math.floor(delta / (PUNY_BASE - PUNY_TMIN));
    steps += PUNY_BASE;
  }
  return steps + Math.floor(((PUNY_BASE - PUNY_TMIN + 1) * delta) / (delta + PUNY_SKEW));
}

function punyDigit(codePoint) {
  if (codePoint >= 48 && codePoint <= 57) return codePoint - 22;
  if (codePoint >= 65 && codePoint <= 90) return codePoint - 65;
  if (codePoint >= 97 && codePoint <= 122) return codePoint - 97;
  return -1;
}

function punyBasic(digit) {
  if (digit < 26) return String.fromCharCode(97 + digit);
  return String.fromCharCode(48 + digit - 26);
}

function punycodeEncodeLabel(input) {
  const codePoints = Array.from(input).map((char) => char.codePointAt(0));
  let output = '';
  for (const cp of codePoints) {
    if (cp < 128) output += String.fromCodePoint(cp);
  }
  const basicLength = output.length;
  let handled = basicLength;
  if (basicLength > 0 && handled < codePoints.length) output += '-';
  let n = PUNY_INITIAL_N;
  let delta = 0;
  let bias = PUNY_INITIAL_BIAS;
  while (handled < codePoints.length) {
    let m = Infinity;
    for (const cp of codePoints) {
      if (cp >= n && cp < m) m = cp;
    }
    if (!Number.isFinite(m)) return null;
    delta += (m - n) * (handled + 1);
    n = m;
    for (const cp of codePoints) {
      if (cp < n) delta += 1;
      if (cp === n) {
        let q = delta;
        for (let k = PUNY_BASE; ; k += PUNY_BASE) {
          const t = k <= bias ? PUNY_TMIN : k >= bias + PUNY_TMAX ? PUNY_TMAX : k - bias;
          if (q < t) break;
          output += punyBasic(t + ((q - t) % (PUNY_BASE - t)));
          q = Math.floor((q - t) / (PUNY_BASE - t));
        }
        output += punyBasic(q);
        bias = punyAdapt(delta, handled + 1, handled === basicLength);
        delta = 0;
        handled += 1;
      }
    }
    delta += 1;
    n += 1;
  }
  return output;
}

function punycodeDecodeLabel(input) {
  if (!/^[A-Za-z0-9-]+$/.test(input)) return null;
  const output = [];
  const delimiter = input.lastIndexOf('-');
  let index = 0;
  if (delimiter >= 0) {
    for (const char of input.slice(0, delimiter)) {
      if (char.charCodeAt(0) >= 128) return null;
      output.push(char);
    }
    index = delimiter + 1;
  }
  let n = PUNY_INITIAL_N;
  let i = 0;
  let bias = PUNY_INITIAL_BIAS;
  while (index < input.length) {
    const oldI = i;
    let weight = 1;
    for (let k = PUNY_BASE; ; k += PUNY_BASE) {
      if (index >= input.length) return null;
      const digit = punyDigit(input.charCodeAt(index));
      index += 1;
      if (digit < 0) return null;
      i += digit * weight;
      if (!Number.isSafeInteger(i) || i > 0x10ffff * 0x10000) return null;
      const t = k <= bias ? PUNY_TMIN : k >= bias + PUNY_TMAX ? PUNY_TMAX : k - bias;
      if (digit < t) break;
      weight *= PUNY_BASE - t;
      if (!Number.isSafeInteger(weight) || weight > 0x7fffffff) return null;
    }
    const outLength = output.length + 1;
    bias = punyAdapt(i - oldI, outLength, oldI === 0);
    n += Math.floor(i / outLength);
    i %= outLength;
    if (n < 0 || n > 0x10ffff) return null;
    output.splice(i, 0, String.fromCodePoint(n));
    i += 1;
  }
  return output.join('');
}

const SCRIPT_TESTS = Object.freeze([
  ['Latin', /^\p{Script=Latin}$/u],
  ['Cyrillic', /^\p{Script=Cyrillic}$/u],
  ['Greek', /^\p{Script=Greek}$/u],
  ['Armenian', /^\p{Script=Armenian}$/u],
  ['Hebrew', /^\p{Script=Hebrew}$/u],
  ['Arabic', /^\p{Script=Arabic}$/u],
  ['Devanagari', /^\p{Script=Devanagari}$/u],
  ['Han', /^\p{Script=Han}$/u],
  ['Hiragana', /^\p{Script=Hiragana}$/u],
  ['Katakana', /^\p{Script=Katakana}$/u],
  ['Hangul', /^\p{Script=Hangul}$/u],
  ['Thai', /^\p{Script=Thai}$/u]
]);
const CONFUSABLE_SCRIPTS = new Set(['Cyrillic', 'Greek', 'Armenian']);

function scriptOfChar(char) {
  const cp = char.codePointAt(0);
  if (cp < 128) {
    if ((cp >= 65 && cp <= 90) || (cp >= 97 && cp <= 122)) return 'Latin';
    return 'Common';
  }
  for (const [name, regex] of SCRIPT_TESTS) {
    if (regex.test(char)) return name;
  }
  if (/^\p{L}$/u.test(char)) return 'Other';
  return 'Common';
}

function unicodeLabelCharactersValid(label) {
  for (const char of label) {
    const cp = char.codePointAt(0);
    if (cp < 128) {
      if ((cp >= 48 && cp <= 57) || (cp >= 65 && cp <= 90) || (cp >= 97 && cp <= 122) || char === '-') continue;
      return false;
    }
    if (!/^[\p{L}\p{M}\p{N}]$/u.test(char)) return false;
  }
  return true;
}

function addPolicyFinding(findings, enabled, errorCode, errorSeverity, warningSeverity, message, details) {
  findings.push(makeFinding(errorCode, enabled ? errorSeverity : warningSeverity, message, details));
}

function simpleUnicodeLowercase(value) {
  return Array.from(value).map((char) => char.toLowerCase()).join('');
}

function inspectDomainName(domain, findings, opts, details) {
  if (domain.length === 0) {
    findings.push(makeFinding(ERROR.EMPTY_DOMAIN, 'error', 'domain is empty', details));
    return null;
  }
  if (domain.startsWith('[') || domain.endsWith(']')) {
    findings.push(makeFinding(ERROR.IP_LITERAL_DOMAIN, 'error', 'IP-literal domains are forbidden in the strict safe subset', details));
    return null;
  }
  if (utf8Length(domain) > 253) {
    findings.push(makeFinding(ERROR.DOMAIN_TOO_LONG, 'error', 'domain exceeds 253 octets', Object.assign({ limit: 253, actual: utf8Length(domain) }, details)));
  }
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
    findings.push(makeFinding(ERROR.DOMAIN_DOT_SYNTAX, 'error', 'domain has a leading, trailing, or consecutive dot', details));
  }

  const labels = domain.split('.');
  const asciiLabels = [];
  const unicodeLabels = [];
  const scripts = new Set();
  let mixedScriptLabel = false;
  let hasUnicode = false;
  let hasPunycode = false;
  let hasConfusable = false;

  for (let labelIndex = 0; labelIndex < labels.length; labelIndex += 1) {
    const label = labels[labelIndex];
    const labelDetails = Object.assign({ label: labelIndex }, details);
    if (label.length === 0) continue;
    if (utf8Length(label) > 63) {
      findings.push(makeFinding(ERROR.DOMAIN_LABEL_TOO_LONG, 'error', 'domain label exceeds 63 octets', Object.assign({ limit: 63, actual: utf8Length(label) }, labelDetails)));
    }
    const ascii = /^[\x21-\x7E]+$/.test(label);
    let unicodeLabel = label;
    let asciiLabel = label.toLowerCase();

    if (ascii) {
      if (!/^[A-Za-z0-9-]+$/.test(label) || label.startsWith('-') || label.endsWith('-')) {
        findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'ASCII domain label must use letters, digits, and interior hyphens only', labelDetails));
      }
      if (/^xn--/i.test(label)) {
        hasPunycode = true;
        const decoded = punycodeDecodeLabel(label.slice(4).toLowerCase());
        if (decoded === null || decoded.length === 0) {
          findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'punycode domain label does not decode', labelDetails));
        } else {
          unicodeLabel = decoded.normalize('NFC');
          const reencoded = punycodeEncodeLabel(unicodeLabel);
          if (reencoded === null || 'xn--' + reencoded !== label.toLowerCase()) {
            findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'punycode domain label is not the canonical encoding of its decoded label', labelDetails));
          }
          if (!unicodeLabelCharactersValid(unicodeLabel)) {
            findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'decoded punycode label contains characters outside letters, marks, numbers, and interior hyphens', labelDetails));
          }
          if (unicodeLabel !== simpleUnicodeLowercase(unicodeLabel)) {
            findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'decoded punycode label is not lowercase-normalized', labelDetails));
          }
          if (unicodeLabel.normalize('NFKC') !== unicodeLabel) {
            findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'decoded punycode label contains compatibility-sensitive Unicode characters', labelDetails));
          }
          if (Array.from(unicodeLabel).some((char) => char.codePointAt(0) >= 128)) hasUnicode = true;
        }
        addPolicyFinding(
          findings,
          !opts.allowPunycode,
          ERROR.PUNYCODE_DOMAIN,
          'error',
          'warning',
          'domain contains a punycode label',
          labelDetails
        );
      }
    } else {
      hasUnicode = true;
      if (!unicodeLabelCharactersValid(label)) {
        findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'Unicode domain label contains characters outside letters, marks, numbers, and interior hyphens', labelDetails));
      }
      if (label.startsWith('-') || label.endsWith('-')) {
        findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'Unicode domain label starts or ends with a hyphen', labelDetails));
      }
      const normalizedUnicodeLabel = simpleUnicodeLowercase(label.normalize('NFC')).normalize('NFC');
      if (normalizedUnicodeLabel.normalize('NFKC') !== normalizedUnicodeLabel) {
        findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'Unicode domain label contains compatibility-sensitive characters', labelDetails));
      }
      unicodeLabel = normalizedUnicodeLabel;
      const encoded = punycodeEncodeLabel(normalizedUnicodeLabel);
      if (encoded === null || encoded.length === 0 || encoded.length > 63) {
        findings.push(makeFinding(ERROR.DOMAIN_LABEL_SYNTAX, 'error', 'Unicode domain label cannot be represented as a valid punycode label', labelDetails));
      } else {
        asciiLabel = /^[\x21-\x7E]+$/.test(encoded) && Array.from(label).some((char) => char.codePointAt(0) >= 128) ? 'xn--' + encoded : encoded;
      }
      addPolicyFinding(
        findings,
        !opts.allowUnicodeDomain,
        ERROR.INTERNATIONALIZED_DOMAIN,
        'error',
        'warning',
        'domain contains a non-ASCII Unicode label',
        labelDetails
      );
    }

    const labelScripts = new Set();
    for (const char of unicodeLabel) {
      const script = scriptOfChar(char);
      if (script !== 'Common') {
        scripts.add(script);
        labelScripts.add(script);
      }
      if (CONFUSABLE_SCRIPTS.has(script)) hasConfusable = true;
    }
    if (labelScripts.size > 1) mixedScriptLabel = true;
    asciiLabels.push(asciiLabel.toLowerCase());
    unicodeLabels.push(unicodeLabel);
  }

  if (mixedScriptLabel) {
    addPolicyFinding(
      findings,
      opts.rejectMixedScript,
      ERROR.MIXED_SCRIPT_DOMAIN,
      'error',
      'warning',
      'domain mixes characters from multiple scripts',
      Object.assign({ value: Array.from(scripts).sort().join(',') }, details)
    );
  }
  if (hasConfusable) {
    addPolicyFinding(
      findings,
      opts.rejectConfusableScript,
      ERROR.CONFUSABLE_SCRIPT_DOMAIN,
      'error',
      'warning',
      'domain contains a script with common Latin lookalike characters',
      details
    );
  }

  return {
    ascii: asciiLabels.join('.'),
    unicode: unicodeLabels.join('.'),
    labels: Object.freeze(labels.slice()),
    asciiLabels: Object.freeze(asciiLabels.slice()),
    unicodeLabels: Object.freeze(unicodeLabels.slice()),
    scripts: Object.freeze(Array.from(scripts).sort()),
    hasUnicode,
    hasPunycode,
    hasConfusable
  };
}

function decodeDisplayEncodedWords(value) {
  let output = '';
  let cursor = 0;
  let previousEncodedWord = false;
  while (cursor < value.length) {
    const start = value.indexOf('=?', cursor);
    if (start === -1) {
      output += value.slice(cursor);
      break;
    }
    const between = value.slice(cursor, start);
    const end = value.indexOf('?=', start + 2);
    if (end === -1) {
      output += between + value.slice(start);
      break;
    }
    const token = value.slice(start, end + 2);
    const result = validateEncodedWordToken(token);
    const whitespaceOnly = /^[ \t]*$/.test(between);
    const joinAcrossWhitespace = result.ok && previousEncodedWord && between.length > 0 && whitespaceOnly;
    if (!joinAcrossWhitespace) output += between;
    output += result.ok ? result.decoded : token;
    previousEncodedWord = result.ok;
    cursor = end + 2;
  }
  return output;
}

const DISPLAY_ADDRESS_LIKE_RE = /[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*@[\p{L}\p{M}\p{N}](?:[\p{L}\p{M}\p{N}-]*[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{M}\p{N}](?:[\p{L}\p{M}\p{N}-]*[\p{L}\p{M}\p{N}])?)*/gu;

function displayAddressCompareValue(value) {
  const scratchFindings = [];
  const core = inspectAddressCore(value, scratchFindings, MAILCAGE_DEFAULT_POLICY);
  if (core) return core.canonical;
  return value.normalize('NFKC').toLowerCase();
}

function parseDisplayName(raw, findings, opts, actualAddress) {
  if (raw.length === 0) return null;
  if (!opts.allowDisplayName) {
    findings.push(makeFinding(ERROR.DISPLAY_NAME_INVALID, 'error', 'display names are disabled by policy'));
    return null;
  }
  if (utf8Length(raw) > opts.maxDisplayNameBytes) {
    findings.push(makeFinding(ERROR.DISPLAY_NAME_INVALID, 'error', 'display name exceeds the configured byte limit', {
      limit: opts.maxDisplayNameBytes,
      actual: utf8Length(raw)
    }));
  }
  scanEncodedWords(raw, findings, { header: 'display-name' });
  let display = raw;
  if (raw.startsWith('"')) {
    if (raw.length < 2 || !raw.endsWith('"')) {
      findings.push(makeFinding(ERROR.DISPLAY_NAME_INVALID, 'error', 'quoted display name is not closed'));
      return null;
    }
    const inner = raw.slice(1, -1);
    let unescaped = '';
    for (let index = 0; index < inner.length; index += 1) {
      const char = inner[index];
      if (char === '\\') {
        if (index + 1 >= inner.length || !['\\', '"'].includes(inner[index + 1])) {
          findings.push(makeFinding(ERROR.DISPLAY_NAME_INVALID, 'error', 'quoted display name contains an unsafe escape'));
          return null;
        }
        unescaped += inner[index + 1];
        index += 1;
      } else {
        unescaped += char;
      }
    }
    display = unescaped;
  } else if (/[()<>@,;:\\"\[\]]/.test(raw)) {
    findings.push(makeFinding(ERROR.DISPLAY_NAME_INVALID, 'error', 'unquoted display name contains a forbidden RFC special character'));
  }
  if (display.trim().length === 0) {
    findings.push(makeFinding(ERROR.DISPLAY_NAME_INVALID, 'error', 'display name is empty'));
    return null;
  }
  const decoded = decodeDisplayEncodedWords(display);
  DISPLAY_ADDRESS_LIKE_RE.lastIndex = 0;
  const matches = decoded.match(DISPLAY_ADDRESS_LIKE_RE) || [];
  const actualCompareValue = displayAddressCompareValue(actualAddress);
  for (const candidate of matches) {
    if (displayAddressCompareValue(candidate) !== actualCompareValue) {
      addPolicyFinding(
        findings,
        opts.rejectDisplayNameSpoofing,
        ERROR.DISPLAY_NAME_SPOOFING,
        'error',
        'warning',
        'display name contains an email address different from the angle-bracket address',
        { value: candidate }
      );
    } else {
      findings.push(makeFinding(ERROR.DISPLAY_NAME_CONTAINS_ADDRESS, 'info', 'display name repeats the actual email address', { value: candidate }));
    }
  }
  return display;
}

function inspectAddressCore(address, findings, opts) {
  if (address.includes('(') || address.includes(')')) {
    findings.push(makeFinding(ERROR.COMMENT_FORBIDDEN, 'error', 'RFC 5322 comments are forbidden in the strict safe subset'));
  }
  if (address.includes(',')) {
    findings.push(makeFinding(ERROR.SOURCE_ROUTE_FORBIDDEN, 'error', 'source routes and comma-separated mailbox syntax are forbidden'));
  }
  const atCount = (address.match(/@/g) || []).length;
  if (atCount !== 1) {
    findings.push(makeFinding(ERROR.ADDRESS_SYNTAX, 'error', 'address must contain exactly one at sign', { actual: atCount }));
    return null;
  }
  const separator = address.indexOf('@');
  const local = address.slice(0, separator);
  const domain = address.slice(separator + 1).normalize('NFC');
  if (local.length === 0) findings.push(makeFinding(ERROR.EMPTY_LOCAL_PART, 'error', 'local part is empty'));
  if (domain.length === 0) findings.push(makeFinding(ERROR.EMPTY_DOMAIN, 'error', 'domain is empty'));
  if (utf8Length(address) > 254) {
    findings.push(makeFinding(ERROR.ADDRESS_TOO_LONG, 'error', 'address exceeds 254 octets', { limit: 254, actual: utf8Length(address) }));
  }
  if (utf8Length(local) > 64) {
    findings.push(makeFinding(ERROR.LOCAL_PART_TOO_LONG, 'error', 'local part exceeds 64 octets', { limit: 64, actual: utf8Length(local) }));
  }
  if (local.startsWith('"') || local.includes('"')) {
    findings.push(makeFinding(ERROR.QUOTED_LOCAL_PART, 'error', 'quoted-string local parts are forbidden in the strict safe subset'));
  }
  if (/[^\x00-\x7F]/.test(local)) {
    findings.push(makeFinding(ERROR.INTERNATIONALIZED_LOCAL_PART, 'error', 'non-ASCII local parts are forbidden in the strict safe subset'));
  }
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
    findings.push(makeFinding(ERROR.LOCAL_PART_DOT_SYNTAX, 'error', 'local part has a leading, trailing, or consecutive dot'));
  }
  if (local.length > 0) {
    const atoms = local.split('.');
    for (const atom of atoms) {
      if (atom.length > 0 && !ATOM_TEXT_RE.test(atom)) {
        findings.push(makeFinding(ERROR.LOCAL_PART_SYNTAX, 'error', 'local part contains characters outside the strict dot-atom safe subset'));
        break;
      }
    }
  }
  const inspectedDomain = inspectDomainName(domain, findings, opts, {});
  if (!inspectedDomain) return null;
  const normalized = local + '@' + inspectedDomain.ascii;
  if (utf8Length(address) <= 254 && utf8Length(normalized) > 254) {
    findings.push(makeFinding(ERROR.ADDRESS_TOO_LONG, 'error', 'ASCII-normalized address exceeds 254 octets', { limit: 254, actual: utf8Length(normalized) }));
  }
  return {
    address,
    localPart: local,
    domain,
    asciiDomain: inspectedDomain.ascii,
    unicodeDomain: inspectedDomain.unicode,
    normalized,
    canonical: normalized.toLowerCase(),
    domainInfo: inspectedDomain
  };
}

function inspectEmailAddress(input, overrides, baseOptions) {
  const opts = resolveOptions(overrides, baseOptions);
  const findings = [];
  if (typeof input !== 'string') {
    findings.push(makeFinding(ERROR.INVALID_INPUT, 'error', 'email address input must be a string', { actual: inputTypeName(input) }));
    return { opts, report: finalizeReport('email-address', findings, opts, { normalized: null, parsed: null }) };
  }
  let value = input;
  if (utf8Length(value) > opts.maxAddressInputBytes) {
    findings.push(makeFinding(ERROR.ADDRESS_INPUT_TOO_LONG, 'error', 'email input exceeds the configured input byte limit', {
      limit: opts.maxAddressInputBytes,
      actual: utf8Length(value)
    }));
    value = truncateUtf8(value, opts.maxAddressInputBytes);
  }
  scanUnicodeSafety(value, 'address', findings, {});
  const trimmed = value.trim();
  let displayName = null;
  let addressText = trimmed;
  let angleBrackets = false;

  const lessCount = (trimmed.match(/</g) || []).length;
  const greaterCount = (trimmed.match(/>/g) || []).length;
  if (lessCount > 0 || greaterCount > 0) {
    angleBrackets = true;
    if (lessCount !== 1 || greaterCount !== 1) {
      findings.push(makeFinding(ERROR.MULTIPLE_ANGLE_ADDRESSES, 'error', 'input contains missing or repeated angle brackets', {
        actual: lessCount + greaterCount
      }));
    } else {
      const open = trimmed.indexOf('<');
      const close = trimmed.indexOf('>');
      if (close < open || close !== trimmed.length - 1) {
        findings.push(makeFinding(ERROR.ADDRESS_SYNTAX, 'error', 'angle-bracket address must end after the closing bracket'));
      } else {
        const rawDisplay = trimmed.slice(0, open).trim();
        addressText = trimmed.slice(open + 1, close);
        if (addressText.length === 0 || /^\s|\s$/.test(addressText)) {
          findings.push(makeFinding(ERROR.ADDRESS_SYNTAX, 'error', 'angle-bracket address is empty or contains outer whitespace'));
        }
        const provisional = addressText.trim();
        displayName = parseDisplayName(rawDisplay, findings, opts, provisional);
      }
    }
  } else if (opts.requireAngleBrackets) {
    findings.push(makeFinding(ERROR.ADDRESS_SYNTAX, 'error', 'angle brackets are required by policy'));
  }

  const core = inspectAddressCore(addressText, findings, opts);
  let parsed = null;
  if (core) {
    parsed = {
      input,
      address: core.address,
      localPart: core.localPart,
      domain: core.domain,
      asciiDomain: core.asciiDomain,
      unicodeDomain: core.unicodeDomain,
      normalized: core.normalized,
      canonical: core.canonical,
      displayName,
      angleBrackets,
      homograph: core.domainInfo.hasPunycode || core.domainInfo.hasUnicode || core.domainInfo.hasConfusable,
      scripts: core.domainInfo.scripts
    };
  }
  const hasFatalFinding = findings.some((finding) => finding.severity === 'error' || finding.severity === 'critical');
  const report = finalizeReport('email-address', findings, opts, {
    normalized: core && !hasFatalFinding ? core.normalized : null,
    parsed
  });
  return { opts, report };
}

export function validateEmailAddress(input, options) {
  return inspectEmailAddress(input, options).report;
}

export function parseEmailAddress(input, options) {
  const inspected = inspectEmailAddress(input, options);
  const report = inspected.report;
  const failure = report.findings.find((item) => item.severity === 'critical' || item.severity === 'error') ||
    (inspected.opts.strict ? report.findings.find((item) => item.severity === 'warning') : undefined);
  if (failure) {
    throw new MailCageError(failure.code, failure.message, {
      position: failure.position,
      value: failure.value,
      limit: failure.limit,
      actual: failure.actual
    });
  }
  return deepFreeze(Object.assign({}, report.parsed, { findings: report.findings }));
}

export function normalizeEmailAddress(input, options) {
  const parsed = parseEmailAddress(input, options);
  return parsed.normalized;
}

const MIME_BOUNDARY_SAFE_RE = /^[A-Za-z0-9'()+_,\-./:=?]+$/;
const WINDOWS_RESERVED_FILENAME_RE = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i;
const EXECUTABLE_EXTENSIONS = new Set([
  'exe', 'bat', 'cmd', 'com', 'scr', 'pif', 'msi', 'msp', 'mst', 'msix', 'msixbundle',
  'appx', 'appxbundle', 'ps1', 'psm1', 'psd1', 'ps1xml', 'ps2', 'ps2xml', 'psc1', 'psc2',
  'vbs', 'vbe', 'vb', 'vbp', 'js', 'jse', 'ws', 'wsf', 'wsh', 'wsc', 'hta', 'cpl', 'dll',
  'lnk', 'reg', 'inf', 'ins', 'isp', 'scf', 'sct', 'shb', 'shs', 'msc', 'msh', 'msh1',
  'msh2', 'mshxml', 'msh1xml', 'msh2xml', 'application', 'appref-ms', 'settingcontent-ms',
  'library-ms', 'jar', 'apk', 'app', 'sh', 'command', 'workflow', 'sys', 'ocx', 'xbap'
]);

export function validateMimeBoundary(boundary, options) {
  const opts = resolveOptions(options);
  const findings = [];
  if (typeof boundary !== 'string') {
    findings.push(makeFinding(ERROR.INVALID_INPUT, 'error', 'MIME boundary must be a string', { actual: inputTypeName(boundary) }));
  } else {
    scanUnicodeSafety(boundary, 'mime', findings, {});
    if (boundary.length === 0) {
      findings.push(makeFinding(ERROR.MIME_BOUNDARY_INVALID, 'error', 'MIME boundary is empty'));
    }
    if (boundary.length > opts.maxMimeBoundaryLength) {
      findings.push(makeFinding(ERROR.MIME_BOUNDARY_TOO_LONG, 'error', 'MIME boundary exceeds the configured character limit', {
        limit: opts.maxMimeBoundaryLength,
        actual: boundary.length
      }));
    }
    if (!MIME_BOUNDARY_SAFE_RE.test(boundary)) {
      findings.push(makeFinding(ERROR.MIME_BOUNDARY_CHARACTER, 'error', 'MIME boundary contains whitespace, quotes, semicolons, controls, or characters outside the strict boundary alphabet'));
    }
    if (boundary.startsWith('--') || boundary.endsWith('--')) {
      findings.push(makeFinding(ERROR.MIME_BOUNDARY_CHARACTER, 'error', 'MIME boundary starts or ends with a double hyphen delimiter collision shape'));
    }
    if (boundary.length > 0 && boundary.endsWith(' ')) {
      findings.push(makeFinding(ERROR.MIME_BOUNDARY_CHARACTER, 'error', 'MIME boundary ends with whitespace'));
    }
  }
  return finalizeReport('mime-boundary', findings, opts, {
    normalized: typeof boundary === 'string' && findings.length === 0 ? boundary : null
  });
}

function finalExtension(filename) {
  const index = filename.lastIndexOf('.');
  if (index <= 0 || index === filename.length - 1) return '';
  return filename.slice(index + 1).toLowerCase();
}

function cleanupFilenameEdges(value) {
  let output = value.replace(/^[ .]+/, '').replace(/[ .]+$/, '');
  while (output.startsWith('-')) output = output.slice(1);
  return output;
}

export function sanitizeContentDispositionFilename(filename, options) {
  const opts = resolveOptions(options);
  if (typeof filename !== 'string') {
    throw new MailCageError(ERROR.INVALID_INPUT, 'filename must be a string', { actual: inputTypeName(filename) });
  }
  let input = filename;
  if (utf8Length(input) > opts.maxInputBytes) input = truncateUtf8(input, opts.maxInputBytes);
  input = input.normalize('NFKC');
  input = input.replace(/\\/g, '/');
  const segments = input.split('/');
  let base = segments[segments.length - 1] || '';
  let output = '';
  for (const char of base) {
    if (CONTROL_RE.test(char) || BIDI_OR_FORMAT_RE.test(char)) continue;
    if (/^[\p{L}\p{N}]$/u.test(char) || ['.', '-', '_', ' ', '(', ')', '[', ']'].includes(char)) output += char;
    else output += '_';
  }
  output = output.replace(/\s+/g, ' ').replace(/_+/g, '_');
  output = cleanupFilenameEdges(output);
  if (output.length === 0) output = 'download';

  const extension = finalExtension(output);
  if (EXECUTABLE_EXTENSIONS.has(extension)) {
    const index = output.lastIndexOf('.');
    output = output.slice(0, index) + '_' + output.slice(index + 1);
  }
  output = cleanupFilenameEdges(output);
  if (WINDOWS_RESERVED_FILENAME_RE.test(output)) output = '_' + output;
  output = truncateUtf8(output, opts.maxFilenameBytes);
  output = cleanupFilenameEdges(output);
  if (output.length === 0) output = 'download';
  if (WINDOWS_RESERVED_FILENAME_RE.test(output) && !output.startsWith('_')) output = '_' + output;
  return output;
}

function precheckRecord(record, invalidCode, findings, opts, label) {
  if (typeof record !== 'string') {
    findings.push(makeFinding(ERROR.INVALID_INPUT, 'error', label + ' record must be a string', { actual: inputTypeName(record) }));
    return null;
  }
  if (record.length === 0 || record.trim().length === 0) {
    findings.push(makeFinding(invalidCode, 'error', label + ' record is empty'));
    return null;
  }
  if (utf8Length(record) > opts.maxRecordLength) {
    findings.push(makeFinding(ERROR.RESOURCE_LIMIT, 'error', label + ' record exceeds the configured byte limit', {
      limit: opts.maxRecordLength,
      actual: utf8Length(record)
    }));
    return null;
  }
  const safetyFindingCount = findings.length;
  scanUnicodeSafety(record, 'record', findings, {});
  if (findings.slice(safetyFindingCount).some((finding) => finding.severity === 'error' || finding.severity === 'critical')) return null;
  return record.trim();
}

function stripSpfMacros(value) {
  let output = '';
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (char !== '%') {
      output += char;
      continue;
    }
    if (index + 1 >= value.length) return null;
    const next = value[index + 1];
    if (next === '%' || next === '_' || next === '-') {
      output += 'x';
      index += 1;
      continue;
    }
    if (next !== '{') return null;
    const close = value.indexOf('}', index + 2);
    if (close === -1) return null;
    const body = value.slice(index + 2, close);
    const macroMatch = /^([slodiphv])([0-9]*)([rR]?)([.,/_+\-=]*)$/i.exec(body);
    if (!macroMatch) return null;
    if (macroMatch[2].length > 0 && /^0+$/.test(macroMatch[2])) return null;
    output += 'x';
    index = close;
  }
  return output;
}

function isValidSpfDomainSpec(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 253) return false;
  const stripped = stripSpfMacros(value);
  if (stripped === null || stripped.length === 0) return false;
  let domain = stripped;
  if (domain.endsWith('.')) domain = domain.slice(0, -1);
  if (domain.length === 0 || domain.includes('..')) return false;
  const labels = domain.split('.');
  for (const label of labels) {
    if (label.length === 0 || label.length > 63) return false;
    if (!/^[A-Za-z0-9_-]+$/.test(label)) return false;
    if (label.startsWith('-') || label.endsWith('-')) return false;
  }
  return true;
}

function parseIpv4Address(value) {
  const parts = value.split('.');
  if (parts.length !== 4) return false;
  for (const part of parts) {
    if (!/^[0-9]{1,3}$/.test(part)) return false;
    if (part.length > 1 && part.startsWith('0')) return false;
    const number = Number(part);
    if (number < 0 || number > 255) return false;
  }
  return true;
}

function parseIpv6Side(side) {
  if (side === '') return { valid: true, count: 0 };
  const groups = side.split(':');
  if (groups.some((group) => group.length === 0)) return { valid: false, count: 0 };
  let count = 0;
  for (let index = 0; index < groups.length; index += 1) {
    const group = groups[index];
    if (group.includes('.')) {
      if (index !== groups.length - 1 || !parseIpv4Address(group)) return { valid: false, count: 0 };
      count += 2;
    } else {
      if (!/^[0-9A-Fa-f]{1,4}$/.test(group)) return { valid: false, count: 0 };
      count += 1;
    }
  }
  return { valid: true, count };
}

function parseIpv6Address(value) {
  if (value.length === 0 || value.includes('%')) return false;
  const firstCompression = value.indexOf('::');
  const lastCompression = value.lastIndexOf('::');
  if (firstCompression !== lastCompression) return false;
  if (firstCompression === -1) {
    const parsed = parseIpv6Side(value);
    return parsed.valid && parsed.count === 8;
  }
  const head = parseIpv6Side(value.slice(0, firstCompression));
  const tail = parseIpv6Side(value.slice(firstCompression + 2));
  return head.valid && tail.valid && head.count + tail.count < 8;
}

function parseCidrText(text, maximum) {
  if (!/^[0-9]+$/.test(text)) return null;
  if (text.length > 1 && text.startsWith('0')) return null;
  const value = Number(text);
  if (!Number.isSafeInteger(value) || value < 0 || value > maximum) return null;
  return value;
}

function splitIpCidr(value) {
  const slash = value.indexOf('/');
  if (slash === -1) return { address: value, cidr: null, malformed: value.includes('/') };
  if (value.indexOf('/', slash + 1) !== -1) return { address: value, cidr: null, malformed: true };
  return { address: value.slice(0, slash), cidr: value.slice(slash + 1), malformed: false };
}

function broadCidrFinding(findings, cidr, details) {
  if (cidr !== null && cidr <= 8) {
    findings.push(makeFinding(ERROR.SPF_BROAD_CIDR, 'warning', 'SPF CIDR prefix is broader than or equal to a network octet boundary', Object.assign({ value: '/' + String(cidr) }, details)));
  }
}

function parseDualCidrSuffix(rest) {
  let remaining = rest;
  let domain = null;
  let cidr4 = null;
  let cidr6 = null;
  let malformed = false;
  if (remaining.startsWith(':')) {
    const slash = remaining.indexOf('/');
    if (slash === -1) {
      domain = remaining.slice(1);
      remaining = '';
    } else {
      domain = remaining.slice(1, slash);
      remaining = remaining.slice(slash);
    }
    if (domain.length === 0) malformed = true;
  }
  if (remaining.startsWith('//')) {
    const text = remaining.slice(2);
    if (!/^[0-9]+$/.test(text)) malformed = true;
    else {
      cidr6 = parseCidrText(text, 128);
      if (cidr6 === null) malformed = true;
    }
    remaining = '';
  } else if (remaining.startsWith('/')) {
    const text = remaining.slice(1);
    const second = text.indexOf('/');
    if (second === -1) {
      cidr4 = parseCidrText(text, 32);
      if (cidr4 === null) malformed = true;
      remaining = '';
    } else {
      cidr4 = parseCidrText(text.slice(0, second), 32);
      if (text[second + 1] !== '/') {
        malformed = true;
      } else {
        const v6text = text.slice(second + 2);
        cidr6 = parseCidrText(v6text, 128);
        if (cidr6 === null) malformed = true;
      }
      if (cidr4 === null) malformed = true;
      remaining = '';
    }
  }
  if (remaining.length !== 0) malformed = true;
  return { domain, cidr4, cidr6, malformed };
}

export function auditSpfRecord(record, options) {
  const opts = resolveOptions(options);
  const findings = [];
  const text = precheckRecord(record, ERROR.SPF_RECORD_INVALID, findings, opts, 'SPF');
  const mechanisms = [];
  const modifiers = {};
  let syntaxValid = text !== null;
  let lookupCount = 0;
  let redirectCount = 0;
  let allPosition = -1;
  let mechanismPosition = 0;

  if (text !== null) {
    const terms = text.split(/\s+/).filter((term) => term.length > 0);
    if (terms.length > opts.maxRecordTerms) {
      syntaxValid = false;
      findings.push(makeFinding(ERROR.RESOURCE_LIMIT, 'error', 'SPF term count exceeds the configured limit', {
        limit: opts.maxRecordTerms,
        actual: terms.length
      }));
    }
    if (terms.length === 0 || terms[0] !== 'v=spf1') {
      syntaxValid = false;
      findings.push(makeFinding(ERROR.SPF_VERSION_INVALID, 'error', 'SPF record must start with exact lowercase v=spf1'));
    }
    const seenMechanisms = new Set();
    for (let termIndex = 1; termIndex < terms.length; termIndex += 1) {
      const originalTerm = terms[termIndex];
      const term = originalTerm.toLowerCase();
      const details = { index: termIndex, value: originalTerm };
      if (term === 'v=spf1') {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.SPF_VERSION_INVALID, 'error', 'SPF version term appears more than once', details));
        continue;
      }
      let qualifier = '';
      let body = term;
      if (body.length > 0 && '+-~?'.includes(body[0])) {
        qualifier = body[0];
        body = body.slice(1);
      }
      if (body.length === 0) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF term is only a qualifier', details));
        continue;
      }

      if (body.includes('=')) {
        const equals = body.indexOf('=');
        const name = body.slice(0, equals);
        const value = originalTerm.slice((qualifier ? 1 : 0) + equals + 1);
        if (!/^[a-z][a-z0-9_]*$/.test(name) || value.length === 0) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_MODIFIER_INVALID, 'error', 'SPF modifier is malformed', details));
          continue;
        }
        if (name === 'redirect') {
          redirectCount += 1;
          if (redirectCount > 1 || Object.prototype.hasOwnProperty.call(modifiers, 'redirect')) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_MODIFIER_INVALID, 'error', 'SPF redirect modifier appears more than once', details));
          }
          if (!isValidSpfDomainSpec(value)) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_DOMAIN_INVALID, 'error', 'SPF redirect domain-spec is invalid', details));
          }
          modifiers.redirect = value;
          lookupCount += 1;
        } else if (name === 'exp') {
          if (Object.prototype.hasOwnProperty.call(modifiers, 'exp')) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_MODIFIER_INVALID, 'error', 'SPF exp modifier appears more than once', details));
          }
          if (!isValidSpfDomainSpec(value)) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_DOMAIN_INVALID, 'error', 'SPF exp domain-spec is invalid', details));
          }
          modifiers.exp = value;
        } else {
          findings.push(makeFinding(ERROR.SPF_MODIFIER_INVALID, 'warning', 'SPF record contains an unknown modifier', Object.assign({ mechanism: name }, details)));
          modifiers[name] = value;
        }
        continue;
      }

      const nameMatch = /^[a-z][a-z0-9]*/.exec(body);
      if (!nameMatch) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF mechanism name is malformed', details));
        continue;
      }
      const name = nameMatch[0];
      const rest = body.slice(name.length);
      const originalRest = originalTerm.slice((qualifier ? 1 : 0) + name.length);
      const mechanismDetails = Object.assign({ mechanism: name }, details);
      const known = new Set(['all', 'include', 'a', 'mx', 'ptr', 'ip4', 'ip6', 'exists']);
      if (!known.has(name)) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF mechanism is unknown', mechanismDetails));
        continue;
      }
      const canonical = qualifier + body;
      if (seenMechanisms.has(canonical)) {
        findings.push(makeFinding(ERROR.SPF_DUPLICATE_MECHANISM, 'warning', 'SPF mechanism is duplicated', mechanismDetails));
      }
      seenMechanisms.add(canonical);
      mechanismPosition += 1;
      if (allPosition !== -1) {
        findings.push(makeFinding(ERROR.SPF_UNREACHABLE_AFTER_ALL, 'warning', 'SPF mechanism after all is unreachable', mechanismDetails));
      }

      if (name === 'all') {
        if (rest.length !== 0) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF all mechanism does not accept a value', mechanismDetails));
        }
        allPosition = mechanismPosition;
        if (qualifier === '' || qualifier === '+') {
          findings.push(makeFinding(ERROR.SPF_ALL_PASS, 'error', 'SPF pass-all mechanism allows every sender', mechanismDetails));
        } else if (qualifier === '?') {
          findings.push(makeFinding(ERROR.SPF_ALL_NEUTRAL, 'warning', 'SPF neutral-all mechanism does not reject unauthorized senders', mechanismDetails));
        } else if (qualifier === '~') {
          findings.push(makeFinding(ERROR.SPF_ALL_SOFTFAIL, 'info', 'SPF softfail-all is transitional rather than a hard failure', mechanismDetails));
        }
        mechanisms.push({ name, qualifier: qualifier || '+', value: null, index: termIndex });
        continue;
      }

      if (name === 'include' || name === 'exists') {
        if (!rest.startsWith(':') || rest.length === 1) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF mechanism requires a domain-spec value', mechanismDetails));
        } else {
          const domain = originalRest.slice(1);
          if (!isValidSpfDomainSpec(domain)) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_DOMAIN_INVALID, 'error', 'SPF domain-spec is invalid', mechanismDetails));
          }
          lookupCount += 1;
          mechanisms.push({ name, qualifier: qualifier || '+', value: domain, index: termIndex });
        }
        continue;
      }

      if (name === 'a' || name === 'mx' || name === 'ptr') {
        if (name === 'ptr') {
          if (!(rest.length === 0 || (rest.startsWith(':') && rest.length > 1 && !rest.includes('/')))) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF ptr mechanism accepts only an optional domain-spec', mechanismDetails));
          }
          const ptrDomain = rest.startsWith(':') ? rest.slice(1) : null;
          if (ptrDomain !== null && !isValidSpfDomainSpec(ptrDomain)) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_DOMAIN_INVALID, 'error', 'SPF ptr domain-spec is invalid', mechanismDetails));
          }
          lookupCount += 1;
          findings.push(makeFinding(ERROR.SPF_DEPRECATED_PTR, 'warning', 'SPF ptr mechanism is deprecated by RFC 7208', mechanismDetails));
          mechanisms.push({ name, qualifier: qualifier || '+', value: ptrDomain, index: termIndex });
          continue;
        }
        const parsedSuffix = parseDualCidrSuffix(rest);
        if (parsedSuffix.malformed) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF mechanism suffix or dual CIDR is malformed', mechanismDetails));
        }
        if (parsedSuffix.domain !== null && !isValidSpfDomainSpec(parsedSuffix.domain)) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_DOMAIN_INVALID, 'error', 'SPF mechanism domain-spec is invalid', mechanismDetails));
        }
        broadCidrFinding(findings, parsedSuffix.cidr4, mechanismDetails);
        broadCidrFinding(findings, parsedSuffix.cidr6, mechanismDetails);
        lookupCount += 1;
        mechanisms.push({
          name,
          qualifier: qualifier || '+',
          value: parsedSuffix.domain,
          cidr4: parsedSuffix.cidr4,
          cidr6: parsedSuffix.cidr6,
          index: termIndex
        });
        continue;
      }

      if (name === 'ip4' || name === 'ip6') {
        if (!rest.startsWith(':') || rest.length === 1) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_MECHANISM_INVALID, 'error', 'SPF ip mechanism requires an address value', mechanismDetails));
          continue;
        }
        const valueText = originalRest.slice(1);
        const split = splitIpCidr(valueText);
        let cidr = null;
        if (split.malformed) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_IP_INVALID, 'error', 'SPF ip mechanism CIDR syntax is malformed', mechanismDetails));
        } else if (split.cidr !== null) {
          cidr = parseCidrText(split.cidr, name === 'ip4' ? 32 : 128);
          if (cidr === null) {
            syntaxValid = false;
            findings.push(makeFinding(ERROR.SPF_IP_INVALID, 'error', 'SPF ip mechanism CIDR prefix is out of range', mechanismDetails));
          }
        }
        const addressValid = name === 'ip4' ? parseIpv4Address(split.address) : parseIpv6Address(split.address);
        if (!addressValid) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.SPF_IP_INVALID, 'error', 'SPF ip mechanism address is invalid', mechanismDetails));
        }
        broadCidrFinding(findings, cidr, mechanismDetails);
        mechanisms.push({ name, qualifier: qualifier || '+', value: valueText, cidr, index: termIndex });
      }
    }
    if (lookupCount > opts.spfMaxLookups) {
      findings.push(makeFinding(ERROR.SPF_LOOKUP_LIMIT, 'error', 'SPF static DNS lookup mechanism count exceeds the RFC 7208 limit', {
        limit: opts.spfMaxLookups,
        actual: lookupCount
      }));
    } else if (lookupCount === opts.spfMaxLookups) {
      findings.push(makeFinding(ERROR.SPF_LOOKUP_LIMIT, 'warning', 'SPF static DNS lookup mechanism count is exactly at the RFC 7208 limit', {
        limit: opts.spfMaxLookups,
        actual: lookupCount
      }));
    }
    if (redirectCount > 0 && allPosition !== -1) {
      findings.push(makeFinding(ERROR.SPF_REDIRECT_WITH_ALL, 'warning', 'SPF redirect is shadowed by an all mechanism'));
    }
    if (allPosition === -1 && redirectCount === 0) {
      findings.push(makeFinding(ERROR.SPF_NO_ALL_OR_REDIRECT, 'warning', 'SPF record has no terminal all mechanism or redirect modifier'));
    }
  }

  return finalizeReport('spf', findings, opts, {
    valid: syntaxValid,
    record: typeof record === 'string' ? record : null,
    parsed: {
      version: text !== null && text.startsWith('v=spf1') ? 'spf1' : null,
      mechanisms,
      modifiers,
      lookupCount,
      lookupLimit: opts.spfMaxLookups,
      complete: false,
      note: 'offline static audit; include and redirect targets are not resolved'
    }
  });
}

function parseTagValueRecord(text, invalidCode, findings, kind) {
  const entries = [];
  const seen = new Set();
  const parts = text.split(';');
  for (let index = 0; index < parts.length; index += 1) {
    const rawPart = parts[index];
    const part = rawPart.trim();
    if (part.length === 0) {
      if (index !== parts.length - 1) {
        findings.push(makeFinding(invalidCode, 'error', kind + ' record contains an empty tag segment', { index }));
      }
      continue;
    }
    const equals = part.indexOf('=');
    if (equals <= 0) {
      findings.push(makeFinding(invalidCode, 'error', kind + ' tag is missing an equals sign', { index, value: part }));
      continue;
    }
    const originalName = part.slice(0, equals).trim();
    const name = originalName.toLowerCase();
    const value = part.slice(equals + 1).trim();
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(originalName)) {
      findings.push(makeFinding(invalidCode, 'error', kind + ' tag name is malformed', { index, tag: originalName }));
    }
    if (seen.has(name)) {
      findings.push(makeFinding(kind === 'DMARC' ? ERROR.DMARC_DUPLICATE_TAG : ERROR.DKIM_DUPLICATE_TAG, 'error', kind + ' tag appears more than once', { index, tag: name }));
    }
    seen.add(name);
    entries.push({ name, value, index, originalName });
  }
  return entries;
}

function entriesToTagMap(entries) {
  const map = {};
  for (const entry of entries) {
    if (!Object.prototype.hasOwnProperty.call(map, entry.name)) map[entry.name] = entry.value;
  }
  return map;
}

function isBareAddressSyntax(value) {
  const findings = [];
  const core = inspectAddressCore(value, findings, resolveOptions({
    allowUnicodeDomain: true,
    allowPunycode: true,
    rejectMixedScript: false,
    rejectConfusableScript: false
  }));
  return core !== null && !findings.some((finding) => finding.severity === 'error' || finding.severity === 'critical');
}

function validateDmarcUriList(value, tag, findings) {
  const details = { tag };
  if (value.length === 0) {
    findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'error', 'DMARC URI list is empty', details));
    return [];
  }
  const uris = value.split(',').map((item) => item.trim());
  const parsed = [];
  for (const uri of uris) {
    if (!/^mailto:/i.test(uri)) {
      findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'error', 'DMARC URI must use the mailto scheme', Object.assign({ value: uri }, details)));
      continue;
    }
    const rest = uri.slice(7);
    const bangCount = (rest.match(/!/g) || []).length;
    if (bangCount > 1) {
      findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'error', 'DMARC mailto URI contains more than one size suffix marker', Object.assign({ value: uri }, details)));
      continue;
    }
    const [address, size] = bangCount === 1 ? rest.split('!') : [rest, null];
    if (!isBareAddressSyntax(address)) {
      findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'error', 'DMARC mailto URI does not contain a strict bare email address', Object.assign({ value: uri }, details)));
      continue;
    }
    if (size !== null) {
      const sizeDigits = size.replace(/[kKmMgGtT]$/, '');
      const sizeIsUint64 = /^[0-9]+$/.test(sizeDigits) && BigInt(sizeDigits) <= 18446744073709551615n;
      if (!/^[0-9]+[kKmMgGtT]?$/.test(size) || Number(sizeDigits) <= 0 || !sizeIsUint64) {
        findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'error', 'DMARC mailto URI size suffix is malformed or exceeds the unsigned 64-bit limit', Object.assign({ value: uri }, details)));
        continue;
      }
    }
    parsed.push({ uri, address, size });
  }
  if (parsed.length > 2) {
    findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'warning', 'DMARC receivers are not required to honor more than two URIs', Object.assign({ actual: parsed.length }, details)));
  }
  return parsed;
}

const DMARC_KNOWN_TAGS = new Set(['v', 'p', 'sp', 'pct', 'adkim', 'aspf', 'rua', 'ruf', 'fo', 'rf', 'ri']);
const DMARC_POLICIES = new Set(['none', 'quarantine', 'reject']);

export function auditDmarcRecord(record, options) {
  const opts = resolveOptions(options);
  const findings = [];
  const text = precheckRecord(record, ERROR.DMARC_RECORD_INVALID, findings, opts, 'DMARC');
  let syntaxValid = text !== null;
  const entries = text === null ? [] : parseTagValueRecord(text, ERROR.DMARC_TAG_INVALID, findings, 'DMARC');
  const tags = entriesToTagMap(entries);
  const parsedUris = { rua: [], ruf: [] };

  if (text !== null) {
    if (!entries.some((entry) => entry.name === 'v') || tags.v !== 'DMARC1') {
      syntaxValid = false;
      findings.push(makeFinding(ERROR.DMARC_VERSION_INVALID, 'error', 'DMARC record must contain exact v=DMARC1'));
    }
    if (entries.length > 0 && entries[0].name !== 'v') {
      findings.push(makeFinding(ERROR.DMARC_VERSION_INVALID, 'warning', 'DMARC version tag should be first'));
    }
    for (const entry of entries) {
      if (!DMARC_KNOWN_TAGS.has(entry.name)) {
        findings.push(makeFinding(ERROR.DMARC_UNKNOWN_TAG, 'warning', 'DMARC record contains an unknown tag', { tag: entry.name, index: entry.index }));
      }
    }
    if (!Object.prototype.hasOwnProperty.call(tags, 'p')) {
      syntaxValid = false;
      findings.push(makeFinding(ERROR.DMARC_POLICY_MISSING, 'error', 'DMARC p tag is required'));
    } else {
      tags.p = tags.p.toLowerCase();
      if (!DMARC_POLICIES.has(tags.p)) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DMARC_POLICY_INVALID, 'error', 'DMARC p tag must be none, quarantine, or reject', { value: tags.p }));
      } else if (tags.p === 'none') {
        findings.push(makeFinding(ERROR.DMARC_POLICY_NONE, 'warning', 'DMARC policy none monitors but does not enforce spoofing protection'));
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'sp')) {
      tags.sp = tags.sp.toLowerCase();
      if (!DMARC_POLICIES.has(tags.sp)) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DMARC_POLICY_INVALID, 'error', 'DMARC sp tag must be none, quarantine, or reject', { value: tags.sp }));
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'pct')) {
      if (!/^[0-9]+$/.test(tags.pct)) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DMARC_PERCENT_INVALID, 'error', 'DMARC pct tag must be an integer from 0 to 100', { value: tags.pct }));
      } else {
        const pct = Number(tags.pct);
        if (!Number.isSafeInteger(pct) || pct < 0 || pct > 100) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.DMARC_PERCENT_INVALID, 'error', 'DMARC pct tag must be an integer from 0 to 100', { value: tags.pct }));
        } else if (pct < 100) {
          findings.push(makeFinding(ERROR.DMARC_PARTIAL_PERCENT, 'warning', 'DMARC pct below 100 leaves some mail outside enforcement', { actual: pct }));
        }
      }
    }
    for (const alignment of ['adkim', 'aspf']) {
      if (Object.prototype.hasOwnProperty.call(tags, alignment)) {
        tags[alignment] = tags[alignment].toLowerCase();
        if (!['r', 's'].includes(tags[alignment])) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.DMARC_TAG_VALUE_INVALID, 'error', 'DMARC alignment tag must be r or s', { tag: alignment, value: tags[alignment] }));
        }
      }
    }
    if (!Object.prototype.hasOwnProperty.call(tags, 'rua')) {
      findings.push(makeFinding(ERROR.DMARC_RUA_MISSING, 'warning', 'DMARC record has no aggregate report URI'));
    } else if (tags.rua.length === 0) {
      syntaxValid = false;
      findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'error', 'DMARC aggregate report URI tag is present but empty'));
    } else {
      parsedUris.rua = validateDmarcUriList(tags.rua, 'rua', findings);
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'ruf')) {
      if (tags.ruf.length === 0) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DMARC_URI_INVALID, 'error', 'DMARC forensic report URI tag is present but empty'));
      } else {
        parsedUris.ruf = validateDmarcUriList(tags.ruf, 'ruf', findings);
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'fo')) {
      const parts = tags.fo.split(':');
      const validFo = parts.every((part) => ['0', '1', 'd', 's'].includes(part));
      if (!validFo || new Set(parts).size !== parts.length || parts.length === 0) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DMARC_TAG_VALUE_INVALID, 'error', 'DMARC fo tag must be a unique colon-separated subset of 0, 1, d, and s', { value: tags.fo }));
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'rf')) {
      const parts = tags.rf.split(':');
      if (tags.rf.length === 0) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DMARC_TAG_VALUE_INVALID, 'error', 'DMARC rf report format tag is present but empty', { value: tags.rf }));
      } else if (parts.some((part) => part !== 'afrf')) {
        findings.push(makeFinding(ERROR.DMARC_TAG_VALUE_INVALID, 'warning', 'DMARC rf tag contains a report format other than afrf', { value: tags.rf }));
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'ri')) {
      if (!/^[0-9]+$/.test(tags.ri) || Number(tags.ri) <= 0) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DMARC_TAG_VALUE_INVALID, 'error', 'DMARC ri tag must be a positive integer', { value: tags.ri }));
      }
    }
    if (DMARC_POLICIES.has(tags.p) && DMARC_POLICIES.has(tags.sp)) {
      const rank = { none: 0, quarantine: 1, reject: 2 };
      if (rank[tags.sp] < rank[tags.p]) {
        findings.push(makeFinding(ERROR.DMARC_SUBPOLICY_WEAKER, 'warning', 'DMARC subdomain policy is weaker than the organizational policy'));
      }
    }
  }

  if (findings.some((finding) => finding.code === ERROR.DMARC_TAG_INVALID || finding.code === ERROR.DMARC_DUPLICATE_TAG || (finding.code === ERROR.DMARC_URI_INVALID && finding.severity === 'error'))) syntaxValid = false;
  return finalizeReport('dmarc', findings, opts, {
    valid: syntaxValid,
    record: typeof record === 'string' ? record : null,
    parsed: {
      version: tags.v === 'DMARC1' ? 'DMARC1' : null,
      tags,
      effectivePolicy: DMARC_POLICIES.has(tags.p) ? tags.p : null,
      effectiveSubdomainPolicy: DMARC_POLICIES.has(tags.sp) ? tags.sp : (DMARC_POLICIES.has(tags.p) ? tags.p : null),
      rua: parsedUris.rua,
      ruf: parsedUris.ruf
    }
  });
}

function readDerLength(bytes, position) {
  if (position >= bytes.length) return null;
  const first = bytes[position];
  position += 1;
  if (first < 128) return { length: first, position };
  const count = first & 127;
  if (count === 0 || count > 4 || position + count > bytes.length) return null;
  let length = 0;
  for (let index = 0; index < count; index += 1) {
    length = (length * 256) + bytes[position + index];
  }
  position += count;
  return { length, position };
}

function readDerTlv(bytes, position) {
  if (position >= bytes.length) return null;
  const tag = bytes[position];
  const lengthInfo = readDerLength(bytes, position + 1);
  if (lengthInfo === null) return null;
  const end = lengthInfo.position + lengthInfo.length;
  if (end > bytes.length) return null;
  return { tag, start: lengthInfo.position, end, next: end, length: lengthInfo.length };
}

function integerBitLength(bytes, tlv) {
  let start = tlv.start;
  let end = tlv.end;
  while (start < end && bytes[start] === 0) start += 1;
  if (start >= end) return 0;
  const first = bytes[start];
  const firstBits = 32 - Math.clz32(first);
  return ((end - start - 1) * 8) + firstBits;
}

function extractRsaModulusBits(bytes) {
  const top = readDerTlv(bytes, 0);
  if (top === null || top.tag !== 0x30) return null;
  let cursor = top.start;
  const first = readDerTlv(bytes, cursor);
  if (first === null) return null;
  cursor = first.next;
  const second = readDerTlv(bytes, cursor);
  if (first.tag === 0x02) return integerBitLength(bytes, first);
  if (first.tag !== 0x30 || second === null || second.tag !== 0x03) return null;
  if (second.start >= second.end || bytes[second.start] !== 0) return null;
  const inner = readDerTlv(bytes, second.start + 1);
  if (inner === null || inner.tag !== 0x30) return null;
  const modulus = readDerTlv(bytes, inner.start);
  if (modulus === null || modulus.tag !== 0x02) return null;
  return integerBitLength(bytes, modulus);
}

const DKIM_KNOWN_TAGS = new Set(['v', 'k', 'h', 'n', 'p', 's', 't']);

export function auditDkimRecord(record, options) {
  const opts = resolveOptions(options);
  const findings = [];
  const text = precheckRecord(record, ERROR.DKIM_RECORD_INVALID, findings, opts, 'DKIM');
  let syntaxValid = text !== null;
  const entries = text === null ? [] : parseTagValueRecord(text, ERROR.DKIM_TAG_INVALID, findings, 'DKIM');
  const tags = entriesToTagMap(entries);
  let keyBytes = null;
  let modulusBits = null;
  let revoked = false;

  if (text !== null) {
    for (const entry of entries) {
      if (!DKIM_KNOWN_TAGS.has(entry.name)) {
        findings.push(makeFinding(ERROR.DKIM_UNKNOWN_TAG, 'warning', 'DKIM key record contains an unknown tag', { tag: entry.name, index: entry.index }));
      }
    }
    if (!Object.prototype.hasOwnProperty.call(tags, 'v')) {
      findings.push(makeFinding(ERROR.DKIM_VERSION_MISSING, 'warning', 'DKIM key record has no v=DKIM1 version tag'));
    } else if (tags.v !== 'DKIM1') {
      syntaxValid = false;
      findings.push(makeFinding(ERROR.DKIM_VERSION_INVALID, 'error', 'DKIM version tag must be exact v=DKIM1', { value: tags.v }));
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'k')) {
      tags.k = tags.k.toLowerCase();
      if (!['rsa', 'ed25519'].includes(tags.k)) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DKIM_TAG_VALUE_INVALID, 'error', 'DKIM k tag must be rsa or ed25519', { value: tags.k }));
      }
    }
    const keyType = Object.prototype.hasOwnProperty.call(tags, 'k') ? tags.k : 'rsa';
    if (!Object.prototype.hasOwnProperty.call(tags, 'p')) {
      syntaxValid = false;
      findings.push(makeFinding(ERROR.DKIM_KEY_MISSING, 'error', 'DKIM p public key tag is required'));
    } else if (tags.p.length === 0) {
      revoked = true;
      findings.push(makeFinding(ERROR.DKIM_KEY_REVOKED, 'warning', 'DKIM public key is empty, which explicitly revokes the key'));
    } else {
      const compactKey = tags.p.replace(/[ \t]/g, '');
      keyBytes = decodeBase64Strict(compactKey);
      if (keyBytes === null) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DKIM_KEY_BASE64_INVALID, 'error', 'DKIM public key is not strict canonical base64'));
      } else if (keyType === 'rsa') {
        modulusBits = extractRsaModulusBits(keyBytes);
        if (modulusBits === null) {
          findings.push(makeFinding(ERROR.DKIM_KEY_PARSE_UNUSUAL, 'info', 'DKIM RSA key is not recognized as a DER RSAPublicKey or SubjectPublicKeyInfo structure'));
          if (keyBytes.length < 200) {
            findings.push(makeFinding(ERROR.DKIM_WEAK_RSA_KEY, 'warning', 'DKIM RSA key length is consistent with a key smaller than 2048 bits', { actual: keyBytes.length * 8 }));
          }
        } else if (modulusBits < 2048) {
          findings.push(makeFinding(ERROR.DKIM_WEAK_RSA_KEY, 'warning', 'DKIM RSA modulus is smaller than 2048 bits', { actual: modulusBits }));
        }
      } else if (keyType === 'ed25519' && keyBytes.length !== 32) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DKIM_TAG_VALUE_INVALID, 'error', 'DKIM Ed25519 public key material must decode to exactly 32 bytes', { actual: keyBytes.length }));
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 't')) {
      const flags = tags.t.split(':').filter((flag) => flag.length > 0);
      if (flags.length === 0 || new Set(flags).size !== flags.length || flags.some((flag) => !['y', 's'].includes(flag))) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DKIM_TAG_VALUE_INVALID, 'error', 'DKIM t tag must be a unique colon-separated subset of y and s', { value: tags.t }));
      } else if (flags.includes('y')) {
        findings.push(makeFinding(ERROR.DKIM_TEST_MODE, 'warning', 'DKIM key is marked as test mode with t=y'));
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 's')) {
      const services = tags.s.split(':').filter((service) => service.length > 0);
      if (services.length === 0 || services.some((service) => !['email', '*'].includes(service))) {
        findings.push(makeFinding(ERROR.DKIM_TAG_VALUE_INVALID, 'warning', 'DKIM s service tag contains a service other than email or wildcard', { value: tags.s }));
      }
    }
    if (Object.prototype.hasOwnProperty.call(tags, 'h')) {
      const hashes = tags.h.split(':').filter((hash) => hash.length > 0);
      if (hashes.length === 0) {
        syntaxValid = false;
        findings.push(makeFinding(ERROR.DKIM_TAG_VALUE_INVALID, 'error', 'DKIM h hash tag is empty'));
      }
      for (const hash of hashes) {
        if (!['sha1', 'sha256'].includes(hash)) {
          syntaxValid = false;
          findings.push(makeFinding(ERROR.DKIM_TAG_VALUE_INVALID, 'error', 'DKIM h hash tag contains an unknown hash algorithm', { value: hash }));
        } else if (hash === 'sha1') {
          findings.push(makeFinding(ERROR.DKIM_TAG_VALUE_INVALID, 'warning', 'DKIM h tag permits SHA-1, which is obsolete for new signatures'));
        }
      }
    }
  }

  if (findings.some((finding) => finding.code === ERROR.DKIM_TAG_INVALID || finding.code === ERROR.DKIM_DUPLICATE_TAG)) syntaxValid = false;
  return finalizeReport('dkim', findings, opts, {
    valid: syntaxValid,
    record: typeof record === 'string' ? record : null,
    parsed: {
      version: tags.v === 'DKIM1' ? 'DKIM1' : null,
      tags,
      keyType: Object.prototype.hasOwnProperty.call(tags, 'k') ? tags.k : 'rsa',
      keyBytes: keyBytes === null ? null : keyBytes.length,
      modulusBits,
      revoked
    }
  });
}

function mergePolicyOptions(base, overrides) {
  return resolveOptions(overrides, base);
}

function copyFindingWithSection(finding, section) {
  const details = {};
  for (const key of Object.keys(finding)) {
    if (!['code', 'severity', 'message'].includes(key)) details[key] = finding[key];
  }
  details.section = section;
  return makeFinding(finding.code, finding.severity, finding.message, details);
}

export function auditMailPolicy(input, options) {
  const opts = resolveOptions(options);
  const findings = [];
  const sections = {};
  if (!isPlainObject(input)) {
    findings.push(makeFinding(ERROR.INVALID_INPUT, 'error', 'mail policy audit input must be a plain object', { actual: inputTypeName(input) }));
  } else {
    const jobs = [
      ['address', input.address, validateEmailAddress],
      ['headers', input.headers, auditHeaders],
      ['spf', input.spf, auditSpfRecord],
      ['dmarc', input.dmarc, auditDmarcRecord],
      ['dkim', input.dkim, auditDkimRecord]
    ];
    for (const [section, value, auditor] of jobs) {
      if (!Object.prototype.hasOwnProperty.call(input, section)) continue;
      const report = auditor(value, opts);
      sections[section] = report;
      for (const finding of report.findings) findings.push(copyFindingWithSection(finding, section));
    }
  }
  const sectionNames = Object.keys(sections);
  return finalizeReport('mail-policy', findings, opts, {
    sections,
    stats: {
      sections: sectionNames.length,
      sectionNames: Object.freeze(sectionNames),
      unsafeSections: Object.freeze(sectionNames.filter((name) => !sections[name].safe))
    }
  });
}

export function createMailPolicy(options) {
  const resolved = resolveOptions(options);
  const instance = {
    options: resolved,
    parseEmailAddress(input, overrides) {
      return parseEmailAddress(input, mergePolicyOptions(resolved, overrides));
    },
    validateEmailAddress(input, overrides) {
      return validateEmailAddress(input, mergePolicyOptions(resolved, overrides));
    },
    normalizeEmailAddress(input, overrides) {
      return normalizeEmailAddress(input, mergePolicyOptions(resolved, overrides));
    },
    validateHeaderName(name, overrides) {
      return validateHeaderName(name, mergePolicyOptions(resolved, overrides));
    },
    sanitizeHeaderValue(value, overrides) {
      return sanitizeHeaderValue(value, mergePolicyOptions(resolved, overrides));
    },
    encodeHeaderWord(value, overrides) {
      return encodeHeaderWord(value, mergePolicyOptions(resolved, overrides));
    },
    auditHeaders(headers, overrides) {
      return auditHeaders(headers, mergePolicyOptions(resolved, overrides));
    },
    validateMimeBoundary(boundary, overrides) {
      return validateMimeBoundary(boundary, mergePolicyOptions(resolved, overrides));
    },
    sanitizeContentDispositionFilename(filename, overrides) {
      return sanitizeContentDispositionFilename(filename, mergePolicyOptions(resolved, overrides));
    },
    auditSpfRecord(record, overrides) {
      return auditSpfRecord(record, mergePolicyOptions(resolved, overrides));
    },
    auditDmarcRecord(record, overrides) {
      return auditDmarcRecord(record, mergePolicyOptions(resolved, overrides));
    },
    auditDkimRecord(record, overrides) {
      return auditDkimRecord(record, mergePolicyOptions(resolved, overrides));
    },
    auditMailPolicy(input, overrides) {
      return auditMailPolicy(input, mergePolicyOptions(resolved, overrides));
    }
  };
  return Object.freeze(instance);
}

const mailcage = Object.freeze({
  MAILCAGE_VERSION,
  MAILCAGE_ERROR_CODES,
  MAILCAGE_DEFAULT_POLICY,
  CODE,
  MailCageError,
  parseEmailAddress,
  validateEmailAddress,
  normalizeEmailAddress,
  validateHeaderName,
  sanitizeHeaderValue,
  encodeHeaderWord,
  auditHeaders,
  validateMimeBoundary,
  sanitizeContentDispositionFilename,
  auditSpfRecord,
  auditDmarcRecord,
  auditDkimRecord,
  auditMailPolicy,
  createMailPolicy
});

export default mailcage;
