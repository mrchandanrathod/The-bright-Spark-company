import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildInquiryPayload,
  buildWhatsAppUrl,
  createInquiryFingerprint,
  formatSubmissionTimestamp,
  isDuplicateWithinCooldown,
  validateInquiryForm,
  type InquiryFormData,
} from './inquiryValidation.ts';

const validSample: InquiryFormData = {
  name: 'Aarav Mehta',
  phone: '+91 98765 43210',
  email: 'aarav@brightclient.in',
  service: 'Website Development',
  budget: '₹15,000 – ₹25,000',
  message: 'Looking for a high-craft website launch within 3 weeks.',
};

describe('validateInquiryForm', () => {
  it('passes with zero errors for valid inquiry data', () => {
    const errors = validateInquiryForm(validSample);
    assert.deepEqual(errors, {});
  });

  it('requires all mandatory fields when blank', () => {
    const errors = validateInquiryForm({
      name: '   ',
      phone: '',
      email: '',
      service: '',
      budget: '',
      message: '',
    });
    assert.ok(errors.name);
    assert.ok(errors.phone);
    assert.ok(errors.email);
    assert.ok(errors.service);
    assert.ok(errors.budget);
    assert.ok(errors.message);
  });

  it('rejects malformed email, short phone numbers, and oversized text', () => {
    const errors = validateInquiryForm({
      ...validSample,
      name: 'A'.repeat(130),
      phone: '12345',
      email: 'not-an-email',
      message: 'Hi',
    });
    assert.ok(errors.name?.includes('120'));
    assert.ok(errors.phone?.includes('valid phone'));
    assert.ok(errors.email?.includes('valid email'));
    assert.ok(errors.message?.includes('at least 10 characters'));
  });
});

describe('payload & timestamp formatting', () => {
  it('formats IST timestamp consistently', () => {
    const fixedDate = new Date('2026-04-10T10:30:00.000Z');
    const formatted = formatSubmissionTimestamp(fixedDate);
    assert.equal(formatted, '2026-04-10 16:00:00 IST');
  });

  it('builds normalized payload for Firestore website_inquiries', () => {
    const fixedDate = new Date('2026-04-10T10:30:00.000Z');
    const payload = buildInquiryPayload(
      {
        ...validSample,
        name: '  Aarav Mehta ',
        email: '  AARAV@BrightClient.in ',
      },
      fixedDate,
    );
    assert.deepEqual(payload, {
      submittedAt: '2026-04-10 16:00:00 IST',
      name: 'Aarav Mehta',
      phone: '+91 98765 43210',
      email: 'aarav@brightclient.in',
      service: 'Website Development',
      budget: '₹15,000 – ₹25,000',
      message: 'Looking for a high-craft website launch within 3 weeks.',
    });
  });
});

describe('duplicate submission guard', () => {
  it('flags identical inquiry within cooldown window and allows after cooldown', () => {
    const fp = createInquiryFingerprint(validSample);
    const now = 1_700_000_000_000;
    const record = { fingerprint: fp, timestampMs: now };

    assert.equal(isDuplicateWithinCooldown(fp, record, now + 10_000, 60_000), true);
    assert.equal(isDuplicateWithinCooldown(fp, record, now + 65_000, 60_000), false);

    const changedFp = createInquiryFingerprint({
      ...validSample,
      service: 'CRM Development',
    });
    assert.equal(isDuplicateWithinCooldown(changedFp, record, now + 5_000, 60_000), false);
  });
});

describe('buildWhatsAppUrl', () => {
  it('returns base URL when no context is passed and encoded query when context is passed', () => {
    const base = 'https://wa.me/917383321457';
    assert.equal(buildWhatsAppUrl(base), base);

    const withContext = buildWhatsAppUrl(base, {
      service: 'Website Redesign',
      budget: '₹5,000 – ₹15,000',
    });
    assert.ok(withContext.startsWith(`${base}?text=`));
    assert.ok(withContext.includes('Website+Redesign'));
  });
});
