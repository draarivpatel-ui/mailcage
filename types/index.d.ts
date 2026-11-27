export const MAILCAGE_VERSION: '1.0.0';

export interface MailCageErrorCodes {
  readonly INVALID_INPUT: 'MAILCAGE_INVALID_INPUT';
  readonly INVALID_OPTIONS: 'MAILCAGE_INVALID_OPTIONS';
  readonly RESOURCE_LIMIT: 'MAILCAGE_RESOURCE_LIMIT';
  readonly CONTROL_CHARACTER: 'MAILCAGE_CONTROL_CHARACTER';
  readonly BIDI_CONTROL: 'MAILCAGE_BIDI_CONTROL';
  readonly UNPAIRED_SURROGATE: 'MAILCAGE_UNPAIRED_SURROGATE';
  readonly CRLF_INJECTION: 'MAILCAGE_CRLF_INJECTION';
  readonly FOLDED_HEADER_INJECTION: 'MAILCAGE_FOLDED_HEADER_INJECTION';
  readonly SMTP_SMUGGLING: 'MAILCAGE_SMTP_SMUGGLING';
  readonly BARE_LINE_BREAK: 'MAILCAGE_BARE_LINE_BREAK';
  readonly HEADER_NAME_INVALID: 'MAILCAGE_HEADER_NAME_INVALID';
  readonly HEADER_NAME_FORBIDDEN: 'MAILCAGE_HEADER_NAME_FORBIDDEN';
  readonly HEADER_NAME_TOO_LONG: 'MAILCAGE_HEADER_NAME_TOO_LONG';
  readonly HEADER_VALUE_INVALID: 'MAILCAGE_HEADER_VALUE_INVALID';
  readonly HEADER_VALUE_TOO_LONG: 'MAILCAGE_HEADER_VALUE_TOO_LONG';
  readonly HEADER_COUNT_EXCEEDED: 'MAILCAGE_HEADER_COUNT_EXCEEDED';
  readonly DUPLICATE_SECURITY_HEADER: 'MAILCAGE_DUPLICATE_SECURITY_HEADER';
  readonly ENCODED_WORD_MALFORMED: 'MAILCAGE_ENCODED_WORD_MALFORMED';
  readonly ENCODED_WORD_UNSUPPORTED_CHARSET: 'MAILCAGE_ENCODED_WORD_UNSUPPORTED_CHARSET';
  readonly ENCODED_WORD_UNSUPPORTED_ENCODING: 'MAILCAGE_ENCODED_WORD_UNSUPPORTED_ENCODING';
  readonly ENCODED_WORD_UNSAFE_CONTENT: 'MAILCAGE_ENCODED_WORD_UNSAFE_CONTENT';
  readonly ENCODED_WORD_TOO_LONG: 'MAILCAGE_ENCODED_WORD_TOO_LONG';
  readonly ADDRESS_INPUT_TOO_LONG: 'MAILCAGE_ADDRESS_INPUT_TOO_LONG';
  readonly ADDRESS_TOO_LONG: 'MAILCAGE_ADDRESS_TOO_LONG';
  readonly ADDRESS_SYNTAX: 'MAILCAGE_ADDRESS_SYNTAX';
  readonly EMPTY_LOCAL_PART: 'MAILCAGE_EMPTY_LOCAL_PART';
  readonly EMPTY_DOMAIN: 'MAILCAGE_EMPTY_DOMAIN';
  readonly LOCAL_PART_TOO_LONG: 'MAILCAGE_LOCAL_PART_TOO_LONG';
  readonly LOCAL_PART_SYNTAX: 'MAILCAGE_LOCAL_PART_SYNTAX';
  readonly LOCAL_PART_DOT_SYNTAX: 'MAILCAGE_LOCAL_PART_DOT_SYNTAX';
  readonly INTERNATIONALIZED_LOCAL_PART: 'MAILCAGE_INTERNATIONALIZED_LOCAL_PART';
  readonly QUOTED_LOCAL_PART: 'MAILCAGE_QUOTED_LOCAL_PART';
  readonly COMMENT_FORBIDDEN: 'MAILCAGE_COMMENT_FORBIDDEN';
  readonly SOURCE_ROUTE_FORBIDDEN: 'MAILCAGE_SOURCE_ROUTE_FORBIDDEN';
  readonly IP_LITERAL_DOMAIN: 'MAILCAGE_IP_LITERAL_DOMAIN';
  readonly DOMAIN_TOO_LONG: 'MAILCAGE_DOMAIN_TOO_LONG';
  readonly DOMAIN_LABEL_TOO_LONG: 'MAILCAGE_DOMAIN_LABEL_TOO_LONG';
  readonly DOMAIN_SYNTAX: 'MAILCAGE_DOMAIN_SYNTAX';
  readonly DOMAIN_LABEL_SYNTAX: 'MAILCAGE_DOMAIN_LABEL_SYNTAX';
  readonly DOMAIN_DOT_SYNTAX: 'MAILCAGE_DOMAIN_DOT_SYNTAX';
  readonly PUNYCODE_DOMAIN: 'MAILCAGE_PUNYCODE_DOMAIN';
  readonly INTERNATIONALIZED_DOMAIN: 'MAILCAGE_INTERNATIONALIZED_DOMAIN';
  readonly MIXED_SCRIPT_DOMAIN: 'MAILCAGE_MIXED_SCRIPT_DOMAIN';
  readonly CONFUSABLE_SCRIPT_DOMAIN: 'MAILCAGE_CONFUSABLE_SCRIPT_DOMAIN';
  readonly DISPLAY_NAME_INVALID: 'MAILCAGE_DISPLAY_NAME_INVALID';
  readonly DISPLAY_NAME_SPOOFING: 'MAILCAGE_DISPLAY_NAME_SPOOFING';
  readonly DISPLAY_NAME_CONTAINS_ADDRESS: 'MAILCAGE_DISPLAY_NAME_CONTAINS_ADDRESS';
  readonly MULTIPLE_ANGLE_ADDRESSES: 'MAILCAGE_MULTIPLE_ANGLE_ADDRESSES';
  readonly MIME_BOUNDARY_INVALID: 'MAILCAGE_MIME_BOUNDARY_INVALID';
  readonly MIME_BOUNDARY_TOO_LONG: 'MAILCAGE_MIME_BOUNDARY_TOO_LONG';
  readonly MIME_BOUNDARY_CHARACTER: 'MAILCAGE_MIME_BOUNDARY_CHARACTER';
  readonly SPF_RECORD_INVALID: 'MAILCAGE_SPF_RECORD_INVALID';
  readonly SPF_VERSION_INVALID: 'MAILCAGE_SPF_VERSION_INVALID';
  readonly SPF_MECHANISM_INVALID: 'MAILCAGE_SPF_MECHANISM_INVALID';
  readonly SPF_MODIFIER_INVALID: 'MAILCAGE_SPF_MODIFIER_INVALID';
  readonly SPF_DOMAIN_INVALID: 'MAILCAGE_SPF_DOMAIN_INVALID';
  readonly SPF_IP_INVALID: 'MAILCAGE_SPF_IP_INVALID';
  readonly SPF_LOOKUP_LIMIT: 'MAILCAGE_SPF_LOOKUP_LIMIT';
  readonly SPF_DEPRECATED_PTR: 'MAILCAGE_SPF_DEPRECATED_PTR';
  readonly SPF_ALL_PASS: 'MAILCAGE_SPF_ALL_PASS';
  readonly SPF_ALL_NEUTRAL: 'MAILCAGE_SPF_ALL_NEUTRAL';
  readonly SPF_ALL_SOFTFAIL: 'MAILCAGE_SPF_ALL_SOFTFAIL';
  readonly SPF_NO_ALL_OR_REDIRECT: 'MAILCAGE_SPF_NO_ALL_OR_REDIRECT';
  readonly SPF_BROAD_CIDR: 'MAILCAGE_SPF_BROAD_CIDR';
  readonly SPF_DUPLICATE_MECHANISM: 'MAILCAGE_SPF_DUPLICATE_MECHANISM';
  readonly SPF_REDIRECT_WITH_ALL: 'MAILCAGE_SPF_REDIRECT_WITH_ALL';
  readonly SPF_UNREACHABLE_AFTER_ALL: 'MAILCAGE_SPF_UNREACHABLE_AFTER_ALL';
  readonly DMARC_RECORD_INVALID: 'MAILCAGE_DMARC_RECORD_INVALID';
  readonly DMARC_VERSION_INVALID: 'MAILCAGE_DMARC_VERSION_INVALID';
  readonly DMARC_TAG_INVALID: 'MAILCAGE_DMARC_TAG_INVALID';
  readonly DMARC_DUPLICATE_TAG: 'MAILCAGE_DMARC_DUPLICATE_TAG';
  readonly DMARC_UNKNOWN_TAG: 'MAILCAGE_DMARC_UNKNOWN_TAG';
  readonly DMARC_POLICY_MISSING: 'MAILCAGE_DMARC_POLICY_MISSING';
  readonly DMARC_POLICY_INVALID: 'MAILCAGE_DMARC_POLICY_INVALID';
  readonly DMARC_POLICY_NONE: 'MAILCAGE_DMARC_POLICY_NONE';
  readonly DMARC_SUBPOLICY_WEAKER: 'MAILCAGE_DMARC_SUBPOLICY_WEAKER';
  readonly DMARC_PERCENT_INVALID: 'MAILCAGE_DMARC_PERCENT_INVALID';
  readonly DMARC_PARTIAL_PERCENT: 'MAILCAGE_DMARC_PARTIAL_PERCENT';
  readonly DMARC_RUA_MISSING: 'MAILCAGE_DMARC_RUA_MISSING';
  readonly DMARC_URI_INVALID: 'MAILCAGE_DMARC_URI_INVALID';
  readonly DMARC_TAG_VALUE_INVALID: 'MAILCAGE_DMARC_TAG_VALUE_INVALID';
  readonly DKIM_RECORD_INVALID: 'MAILCAGE_DKIM_RECORD_INVALID';
  readonly DKIM_VERSION_INVALID: 'MAILCAGE_DKIM_VERSION_INVALID';
  readonly DKIM_VERSION_MISSING: 'MAILCAGE_DKIM_VERSION_MISSING';
  readonly DKIM_TAG_INVALID: 'MAILCAGE_DKIM_TAG_INVALID';
  readonly DKIM_DUPLICATE_TAG: 'MAILCAGE_DKIM_DUPLICATE_TAG';
  readonly DKIM_UNKNOWN_TAG: 'MAILCAGE_DKIM_UNKNOWN_TAG';
  readonly DKIM_KEY_MISSING: 'MAILCAGE_DKIM_KEY_MISSING';
  readonly DKIM_KEY_REVOKED: 'MAILCAGE_DKIM_KEY_REVOKED';
  readonly DKIM_KEY_BASE64_INVALID: 'MAILCAGE_DKIM_KEY_BASE64_INVALID';
  readonly DKIM_KEY_PARSE_UNUSUAL: 'MAILCAGE_DKIM_KEY_PARSE_UNUSUAL';
  readonly DKIM_WEAK_RSA_KEY: 'MAILCAGE_DKIM_WEAK_RSA_KEY';
  readonly DKIM_TEST_MODE: 'MAILCAGE_DKIM_TEST_MODE';
  readonly DKIM_TAG_VALUE_INVALID: 'MAILCAGE_DKIM_TAG_VALUE_INVALID';
  readonly FILENAME_INPUT_TOO_LONG: 'MAILCAGE_FILENAME_INPUT_TOO_LONG';
}

export const MAILCAGE_ERROR_CODES: MailCageErrorCodes;
export const CODE: MailCageErrorCodes;
export type MailCageErrorCode = MailCageErrorCodes[keyof MailCageErrorCodes];

export class MailCageError extends Error {
  constructor(code: MailCageErrorCode, message: string, details?: Record<string, unknown>);
  readonly name: 'MailCageError';
  readonly code: MailCageErrorCode;
  readonly reason: string;
  readonly position?: number;
  readonly index?: number;
  readonly header?: string;
  readonly tag?: string;
  readonly mechanism?: string;
  readonly value?: string;
  readonly limit?: number;
  readonly actual?: number | string;
  readonly line?: number;
  readonly column?: number;
  toJSON(): Record<string, unknown>;
}

export interface MailCageOptions {
  readonly strict?: boolean;
  readonly maxFindings?: number;
  readonly maxInputBytes?: number;
  readonly maxHeaderCount?: number;
  readonly maxHeaderNameLength?: number;
  readonly maxHeaderValueBytes?: number;
  readonly maxTotalHeaderBytes?: number;
  readonly maxAddressInputBytes?: number;
  readonly maxDisplayNameBytes?: number;
  readonly requireAngleBrackets?: boolean;
  readonly allowDisplayName?: boolean;
  readonly allowUnicodeDomain?: boolean;
  readonly allowPunycode?: boolean;
  readonly rejectMixedScript?: boolean;
  readonly rejectConfusableScript?: boolean;
  readonly rejectDisplayNameSpoofing?: boolean;
  readonly maxMimeBoundaryLength?: number;
  readonly maxFilenameBytes?: number;
  readonly spfMaxLookups?: number;
  readonly maxRecordLength?: number;
  readonly maxRecordTerms?: number;
  readonly maxEncodedWordLength?: number;
}

export interface ResolvedMailCageOptions {
  readonly strict: boolean;
  readonly maxFindings: number;
  readonly maxInputBytes: number;
  readonly maxHeaderCount: number;
  readonly maxHeaderNameLength: number;
  readonly maxHeaderValueBytes: number;
  readonly maxTotalHeaderBytes: number;
  readonly maxAddressInputBytes: number;
  readonly maxDisplayNameBytes: number;
  readonly requireAngleBrackets: boolean;
  readonly allowDisplayName: boolean;
  readonly allowUnicodeDomain: boolean;
  readonly allowPunycode: boolean;
  readonly rejectMixedScript: boolean;
  readonly rejectConfusableScript: boolean;
  readonly rejectDisplayNameSpoofing: boolean;
  readonly maxMimeBoundaryLength: number;
  readonly maxFilenameBytes: number;
  readonly spfMaxLookups: number;
  readonly maxRecordLength: number;
  readonly maxRecordTerms: number;
  readonly maxEncodedWordLength: number;
}

export const MAILCAGE_DEFAULT_POLICY: ResolvedMailCageOptions;

export type MailCageSeverity = 'critical' | 'error' | 'warning' | 'info';
export type MailCageRisk = 'critical' | 'high' | 'medium' | 'low' | 'safe';

export interface MailCageFinding {
  readonly code: MailCageErrorCode;
  readonly severity: MailCageSeverity;
  readonly message: string;
  readonly position?: number;
  readonly index?: number;
  readonly header?: string;
  readonly tag?: string;
  readonly mechanism?: string;
  readonly value?: string;
  readonly limit?: number;
  readonly actual?: number | string;
  readonly label?: number;
  readonly section?: string;
}

export interface MailCageReport {
  readonly valid: boolean;
  readonly safe: boolean;
  readonly risk: MailCageRisk;
  readonly score: number;
  readonly findings: readonly MailCageFinding[];
  readonly code: MailCageErrorCode | null;
  readonly kind: string;
}

export interface HeaderNameReport extends MailCageReport {
  readonly kind: 'header-name';
  readonly normalized: string | null;
}

export interface HeaderAuditStats {
  readonly count: number;
  readonly totalBytes: number;
  readonly duplicateSecurityHeaders: number;
  readonly securitySensitiveCount: number;
}

export interface HeaderAuditReport extends MailCageReport {
  readonly kind: 'headers';
  readonly stats: HeaderAuditStats;
}

export type HeaderInput = string | readonly (readonly [string, string])[] | ReadonlyMap<string, string | readonly string[]> | {
  readonly [name: string]: string | readonly string[];
};

export interface DomainInfo {
  readonly ascii: string;
  readonly unicode: string;
  readonly labels: readonly string[];
  readonly asciiLabels: readonly string[];
  readonly unicodeLabels: readonly string[];
  readonly scripts: readonly string[];
  readonly hasUnicode: boolean;
  readonly hasPunycode: boolean;
  readonly hasConfusable: boolean;
}

export interface ParsedEmailAddress {
  readonly input: string;
  readonly address: string;
  readonly localPart: string;
  readonly domain: string;
  readonly asciiDomain: string;
  readonly unicodeDomain: string;
  readonly normalized: string;
  readonly canonical: string;
  readonly displayName: string | null;
  readonly angleBrackets: boolean;
  readonly homograph: boolean;
  readonly scripts: readonly string[];
  readonly findings?: readonly MailCageFinding[];
}

export interface EmailAddressReport extends MailCageReport {
  readonly kind: 'email-address';
  readonly normalized: string | null;
  readonly parsed: ParsedEmailAddress | null;
}

export interface MimeBoundaryReport extends MailCageReport {
  readonly kind: 'mime-boundary';
  readonly normalized: string | null;
}

export interface SpfMechanism {
  readonly name: string;
  readonly qualifier: '+' | '-' | '~' | '?';
  readonly value: string | null;
  readonly cidr4?: number | null;
  readonly cidr6?: number | null;
  readonly index: number;
}

export interface SpfParsed {
  readonly version: 'spf1' | null;
  readonly mechanisms: readonly SpfMechanism[];
  readonly modifiers: Record<string, string>;
  readonly lookupCount: number;
  readonly lookupLimit: number;
  readonly complete: false;
  readonly note: string;
}

export interface SpfAuditReport extends MailCageReport {
  readonly kind: 'spf';
  readonly record: string | null;
  readonly parsed: SpfParsed;
}

export interface DmarcUri {
  readonly uri: string;
  readonly address: string;
  readonly size: string | null;
}

export interface DmarcParsed {
  readonly version: 'DMARC1' | null;
  readonly tags: Record<string, string>;
  readonly effectivePolicy: 'none' | 'quarantine' | 'reject' | null;
  readonly effectiveSubdomainPolicy: 'none' | 'quarantine' | 'reject' | null;
  readonly rua: readonly DmarcUri[];
  readonly ruf: readonly DmarcUri[];
}

export interface DmarcAuditReport extends MailCageReport {
  readonly kind: 'dmarc';
  readonly record: string | null;
  readonly parsed: DmarcParsed;
}

export interface DkimParsed {
  readonly version: 'DKIM1' | null;
  readonly tags: Record<string, string>;
  readonly keyType: string;
  readonly keyBytes: number | null;
  readonly modulusBits: number | null;
  readonly revoked: boolean;
}

export interface DkimAuditReport extends MailCageReport {
  readonly kind: 'dkim';
  readonly record: string | null;
  readonly parsed: DkimParsed;
}

export interface MailPolicyInput {
  readonly address?: string;
  readonly headers?: HeaderInput;
  readonly spf?: string;
  readonly dmarc?: string;
  readonly dkim?: string;
}

export interface MailPolicyReport extends MailCageReport {
  readonly kind: 'mail-policy';
  readonly sections: {
    readonly address?: EmailAddressReport;
    readonly headers?: HeaderAuditReport;
    readonly spf?: SpfAuditReport;
    readonly dmarc?: DmarcAuditReport;
    readonly dkim?: DkimAuditReport;
  };
  readonly stats: {
    readonly sections: number;
    readonly sectionNames: readonly string[];
    readonly unsafeSections: readonly string[];
  };
}

export function parseEmailAddress(input: string, options?: MailCageOptions): ParsedEmailAddress;
export function validateEmailAddress(input: unknown, options?: MailCageOptions): EmailAddressReport;
export function normalizeEmailAddress(input: string, options?: MailCageOptions): string;
export function validateHeaderName(name: unknown, options?: MailCageOptions): HeaderNameReport;
export function sanitizeHeaderValue(value: string, options?: MailCageOptions): string;
export function encodeHeaderWord(value: string, options?: MailCageOptions): string;
export function auditHeaders(headers: HeaderInput, options?: MailCageOptions): HeaderAuditReport;
export function validateMimeBoundary(boundary: unknown, options?: MailCageOptions): MimeBoundaryReport;
export function sanitizeContentDispositionFilename(filename: string, options?: MailCageOptions): string;
export function auditSpfRecord(record: unknown, options?: MailCageOptions): SpfAuditReport;
export function auditDmarcRecord(record: unknown, options?: MailCageOptions): DmarcAuditReport;
export function auditDkimRecord(record: unknown, options?: MailCageOptions): DkimAuditReport;
export function auditMailPolicy(input: MailPolicyInput, options?: MailCageOptions): MailPolicyReport;

export interface MailCageInstance {
  readonly options: ResolvedMailCageOptions;
  parseEmailAddress(input: string, overrides?: MailCageOptions): ParsedEmailAddress;
  validateEmailAddress(input: unknown, overrides?: MailCageOptions): EmailAddressReport;
  normalizeEmailAddress(input: string, overrides?: MailCageOptions): string;
  validateHeaderName(name: unknown, overrides?: MailCageOptions): HeaderNameReport;
  sanitizeHeaderValue(value: string, overrides?: MailCageOptions): string;
  encodeHeaderWord(value: string, overrides?: MailCageOptions): string;
  auditHeaders(headers: HeaderInput, overrides?: MailCageOptions): HeaderAuditReport;
  validateMimeBoundary(boundary: unknown, overrides?: MailCageOptions): MimeBoundaryReport;
  sanitizeContentDispositionFilename(filename: string, overrides?: MailCageOptions): string;
  auditSpfRecord(record: unknown, overrides?: MailCageOptions): SpfAuditReport;
  auditDmarcRecord(record: unknown, overrides?: MailCageOptions): DmarcAuditReport;
  auditDkimRecord(record: unknown, overrides?: MailCageOptions): DkimAuditReport;
  auditMailPolicy(input: MailPolicyInput, overrides?: MailCageOptions): MailPolicyReport;
}

export function createMailPolicy(options?: MailCageOptions): MailCageInstance;

declare const mailcage: {
  readonly MAILCAGE_VERSION: typeof MAILCAGE_VERSION;
  readonly MAILCAGE_ERROR_CODES: typeof MAILCAGE_ERROR_CODES;
  readonly MAILCAGE_DEFAULT_POLICY: typeof MAILCAGE_DEFAULT_POLICY;
  readonly CODE: typeof CODE;
  readonly MailCageError: typeof MailCageError;
  readonly parseEmailAddress: typeof parseEmailAddress;
  readonly validateEmailAddress: typeof validateEmailAddress;
  readonly normalizeEmailAddress: typeof normalizeEmailAddress;
  readonly validateHeaderName: typeof validateHeaderName;
  readonly sanitizeHeaderValue: typeof sanitizeHeaderValue;
  readonly encodeHeaderWord: typeof encodeHeaderWord;
  readonly auditHeaders: typeof auditHeaders;
  readonly validateMimeBoundary: typeof validateMimeBoundary;
  readonly sanitizeContentDispositionFilename: typeof sanitizeContentDispositionFilename;
  readonly auditSpfRecord: typeof auditSpfRecord;
  readonly auditDmarcRecord: typeof auditDmarcRecord;
  readonly auditDkimRecord: typeof auditDkimRecord;
  readonly auditMailPolicy: typeof auditMailPolicy;
  readonly createMailPolicy: typeof createMailPolicy;
};

export default mailcage;
