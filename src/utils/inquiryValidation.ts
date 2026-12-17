export const SERVICE_OPTIONS = [
  'Website Development',
  'Website Redesign',
  'CRM Development',
  'Ad Video Creation',
] as const;

export const BUDGET_OPTIONS = [
  '₹5,000 – ₹15,000',
  '₹15,000 – ₹25,000',
  '₹25,000 – ₹30,000+',
  'Custom Quotation',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];
export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export interface InquiryFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

export type InquiryField = keyof InquiryFormData;
export type InquiryValidationErrors = Partial<Record<InquiryField, string>>;

export interface InquiryPayload {
  submittedAt: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

export interface SubmissionRecord {
  fingerprint: string;
  timestampMs: number;
}

export interface InquirySubmitResult {
  ok: boolean;
  status: 'success' | 'duplicate' | 'error';
  message: string;
  submittedAt?: string;
  id?: string;
}

export const INQUIRY_FIELD_LIMITS = {
  submittedAt: 64,
  name: 120,
  phone: 24,
  email: 160,
  service: 80,
  budget: 80,
  message: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeInquiryForm(data: InquiryFormData): InquiryFormData {
  return {
    name: data.name.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    service: data.service.trim(),
    budget: data.budget.trim(),
    message: data.message.trim(),
  };
}

export function validateInquiryForm(data: InquiryFormData): InquiryValidationErrors {
  const normalized = normalizeInquiryForm(data);
  const errors: InquiryValidationErrors = {};

  if (!normalized.name) {
    errors.name = 'Please enter your full name.';
  } else if (normalized.name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (normalized.name.length > INQUIRY_FIELD_LIMITS.name) {
    errors.name = `Name must be ${INQUIRY_FIELD_LIMITS.name} characters or fewer.`;
  }

  const digitsOnly = normalized.phone.replace(/\D/g, '');
  if (!normalized.phone) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (
    normalized.phone.length > INQUIRY_FIELD_LIMITS.phone ||
    digitsOnly.length < 7 ||
    digitsOnly.length > 15
  ) {
    errors.phone = 'Enter a valid phone number (7 to 15 digits).';
  }

  if (!normalized.email) {
    errors.email = 'Please enter your email address.';
  } else if (
    normalized.email.length > INQUIRY_FIELD_LIMITS.email ||
    !EMAIL_PATTERN.test(normalized.email)
  ) {
    errors.email = 'Enter a valid email address (e.g. you@company.com).';
  }

  if (!normalized.service) {
    errors.service = 'Please select a required service.';
  }

  if (!normalized.budget) {
    errors.budget = 'Please choose an estimated budget range.';
  }

  if (!normalized.message) {
    errors.message = 'Please share a brief overview of your project.';
  } else if (normalized.message.length < 10) {
    errors.message = 'Please enter at least 10 characters about your goals or timeline.';
  } else if (normalized.message.length > INQUIRY_FIELD_LIMITS.message) {
    errors.message = `Project overview must be ${INQUIRY_FIELD_LIMITS.message} characters or fewer.`;
  }

  return errors;
}

export function formatSubmissionTimestamp(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '00';

  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')} IST`;
}

export function buildInquiryPayload(
  data: InquiryFormData,
  now: Date = new Date(),
): InquiryPayload {
  const normalized = normalizeInquiryForm(data);
  return {
    submittedAt: formatSubmissionTimestamp(now),
    name: normalized.name,
    phone: normalized.phone,
    email: normalized.email.toLowerCase(),
    service: normalized.service,
    budget: normalized.budget,
    message: normalized.message,
  };
}

export function createInquiryFingerprint(data: InquiryFormData): string {
  const normalized = normalizeInquiryForm(data);
  return [
    normalized.email.toLowerCase(),
    normalized.phone.replace(/\D/g, ''),
    normalized.service.toLowerCase(),
    normalized.budget.toLowerCase(),
    normalized.message.toLowerCase(),
  ].join('|');
}

export function isDuplicateWithinCooldown(
  fingerprint: string,
  lastSubmission: SubmissionRecord | null,
  nowMs: number = Date.now(),
  cooldownMs: number = 60_000,
): boolean {
  if (!lastSubmission) {
    return false;
  }
  return (
    lastSubmission.fingerprint === fingerprint &&
    nowMs - lastSubmission.timestampMs < cooldownMs
  );
}

export function buildWhatsAppUrl(
  baseUrl: string,
  context?: { service?: string; budget?: string; note?: string },
): string {
  if (!context || (!context.service && !context.budget && !context.note)) {
    return baseUrl;
  }
  const lines = ['Hello THE BRIGHT SPARK team, I would like to discuss a project.'];
  if (context.service) {
    lines.push(`Service: ${context.service}`);
  }
  if (context.budget) {
    lines.push(`Estimated Budget: ${context.budget}`);
  }
  if (context.note) {
    lines.push(`Notes: ${context.note}`);
  }
  const params = new URLSearchParams({ text: lines.join('\n') });
  return `${baseUrl}?${params.toString()}`;
}
