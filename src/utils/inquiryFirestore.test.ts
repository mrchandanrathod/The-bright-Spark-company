import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFirestoreInquiryDocument,
  diagnoseFirestoreWriteError,
  INQUIRY_COLLECTION,
  submitInquiryToFirestore,
} from './inquiryFirestore.ts';
import { buildInquiryPayload, INQUIRY_FIELD_LIMITS } from './inquiryValidation.ts';

describe('inquiryFirestore', () => {
  it('uses the website_inquiries collection name', () => {
    assert.equal(INQUIRY_COLLECTION, 'website_inquiries');
  });

  it('builds a blueprint-compliant Firestore inquiry document with length clamping', () => {
    const payload = buildInquiryPayload(
      {
        name: `  ${'A'.repeat(140)} `,
        phone: '+91 98765 43210',
        email: '  CLIENT@Example.COM ',
        service: 'Website Development',
        budget: '₹15,000 – ₹25,000',
        message: 'M'.repeat(2100),
      },
      new Date('2026-12-17T08:00:00.000Z'),
    );

    const doc = buildFirestoreInquiryDocument(payload, 'SERVER_TS');
    assert.equal(doc.name.length, INQUIRY_FIELD_LIMITS.name);
    assert.equal(doc.email, 'client@example.com');
    assert.equal(doc.message.length, INQUIRY_FIELD_LIMITS.message);
    assert.equal(doc.source, 'website');
    assert.equal(doc.createdAt, 'SERVER_TS');
  });

  it('saves valid inquiry through injected Firestore writer and returns doc id', async () => {
    const payload = buildInquiryPayload({
      name: 'Aarav Mehta',
      phone: '+91 98765 43210',
      email: 'aarav@example.com',
      service: 'CRM Development',
      budget: 'Custom Quotation',
      message: 'Need a full CRM workflow with automated lead tracking.',
    });

    let writtenEmail = '';
    const result = await submitInquiryToFirestore(
      payload,
      async (docData) => {
        writtenEmail = docData.email;
        return { id: 'inq_12345' };
      },
      () => {
        throw new Error('should not be called');
      },
    );

    assert.equal(writtenEmail, 'aarav@example.com');
    assert.equal(result.ok, true);
    assert.equal(result.status, 'success');
    assert.equal(result.id, 'inq_12345');
  });

  it('rejects oversized payload fields cleanly before calling Firestore writer', async () => {
    let called = false;
    const result = await submitInquiryToFirestore(
      {
        submittedAt: '2026-12-17 13:30:00 IST',
        name: 'A'.repeat(130),
        phone: '+91 98765 43210',
        email: 'aarav@example.com',
        service: 'Website Development',
        budget: '₹5,000 – ₹15,000',
        message: 'Looking for a brand website launch.',
      },
      async () => {
        called = true;
        return { id: 'never' };
      },
    );

    assert.equal(called, false);
    assert.equal(result.ok, false);
    assert.equal(result.status, 'error');
    assert.ok(result.message.includes('120'));
  });

  it('diagnoses permission-denied, missing database, quota, timeout, and offline errors clearly', async () => {
    assert.ok(
      diagnoseFirestoreWriteError({ code: 'permission-denied' }).includes('website_inquiries'),
    );
    assert.ok(
      diagnoseFirestoreWriteError({ code: 'not-found' }).includes('the-bright-spark-b6189'),
    );
    assert.ok(
      diagnoseFirestoreWriteError({ code: 'resource-exhausted' }).includes('quota'),
    );
    assert.ok(
      diagnoseFirestoreWriteError(new Error('Failed because the client is offline')).includes('WhatsApp'),
    );

    let loggedPath: string | null = null;
    const failResult = await submitInquiryToFirestore(
      buildInquiryPayload({
        name: 'Aarav Mehta',
        phone: '+91 98765 43210',
        email: 'aarav@example.com',
        service: 'Website Redesign',
        budget: '₹5,000 – ₹15,000',
        message: 'Redesigning our existing studio website.',
      }),
      async () => {
        throw Object.assign(new Error('Missing or insufficient permissions.'), {
          code: 'permission-denied',
        });
      },
      (_err, _op, path) => {
        loggedPath = path;
        throw new Error('structured-logged');
      },
    );

    assert.equal(loggedPath, 'website_inquiries');
    assert.equal(failResult.ok, false);
    assert.equal(failResult.status, 'error');
    assert.ok(failResult.message.includes('firestore.rules'));
  });

  it('recovers cleanly with diagnostic message if Firestore write stalls past timeout', async () => {
    const timeoutResult = await submitInquiryToFirestore(
      buildInquiryPayload({
        name: 'Aarav Mehta',
        phone: '+91 98765 43210',
        email: 'aarav@example.com',
        service: 'Website Development',
        budget: '₹5,000 – ₹15,000',
        message: 'Testing stalled Firestore write timeout handling.',
      }),
      () => new Promise<{ id: string }>(() => undefined),
      () => {
        throw new Error('structured-logged');
      },
      25,
    );

    assert.equal(timeoutResult.ok, false);
    assert.equal(timeoutResult.status, 'error');
    assert.ok(timeoutResult.message.includes('Create database'));
  });
});
