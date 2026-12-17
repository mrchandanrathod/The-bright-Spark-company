import { logEvent } from 'firebase/analytics';
import { addDoc, collection, serverTimestamp, type FieldValue } from 'firebase/firestore';
import { analyticsPromise, db, handleFirestoreError, OperationType } from '../firebase';
import {
  INQUIRY_FIELD_LIMITS,
  normalizeInquiryForm,
  validateInquiryForm,
  type InquiryPayload,
  type InquirySubmitResult,
} from './inquiryValidation';

export const INQUIRY_COLLECTION = 'website_inquiries';

export interface FirestoreInquiryDocument<TTimestamp = FieldValue> {
  submittedAt: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  source: 'website';
  createdAt: TTimestamp;
}

export function buildFirestoreInquiryDocument<TTimestamp = FieldValue>(
  payload: InquiryPayload,
  createdAt: TTimestamp,
): FirestoreInquiryDocument<TTimestamp> {
  const normalized = normalizeInquiryForm({
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    service: payload.service,
    budget: payload.budget,
    message: payload.message,
  });

  return {
    submittedAt: payload.submittedAt.trim().slice(0, INQUIRY_FIELD_LIMITS.submittedAt),
    name: normalized.name.slice(0, INQUIRY_FIELD_LIMITS.name),
    phone: normalized.phone.slice(0, INQUIRY_FIELD_LIMITS.phone),
    email: normalized.email.toLowerCase().slice(0, INQUIRY_FIELD_LIMITS.email),
    service: normalized.service.slice(0, INQUIRY_FIELD_LIMITS.service),
    budget: normalized.budget.slice(0, INQUIRY_FIELD_LIMITS.budget),
    message: normalized.message.slice(0, INQUIRY_FIELD_LIMITS.message),
    source: 'website',
    createdAt,
  };
}

export function diagnoseFirestoreWriteError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '').toLowerCase()
      : '';
  const message =
    error instanceof Error
      ? error.message.toLowerCase()
      : typeof error === 'string'
        ? error.toLowerCase()
        : '';

  if (code.includes('permission-denied') || message.includes('missing or insufficient permissions')) {
    return 'Firebase Firestore denied write access to "website_inquiries". Open Firebase Console (the-bright-spark-b6189) → Firestore Database → Rules and publish the rules from firestore.rules.';
  }

  if (
    code.includes('not-found') ||
    code.includes('failed-precondition') ||
    message.includes('does not exist') ||
    message.includes('cloud firestore api')
  ) {
    return 'Firestore database is not created yet for "the-bright-spark-b6189". Open Firebase Console → Build → Firestore Database → Create database, then submit again.';
  }

  if (code.includes('resource-exhausted') || message.includes('quota exceeded')) {
    return 'Daily Firebase Firestore write quota was exceeded (resets midnight Pacific). Please reach us directly on WhatsApp for now.';
  }

  if (code.includes('deadline-exceeded') || message.includes('timed out')) {
    return 'Firebase Firestore did not respond in time. Ensure Firestore Database is created in Firebase Console (the-bright-spark-b6189 → Build → Firestore Database → Create database) and publish the rules from firestore.rules, or reach us directly on WhatsApp.';
  }

  if (code.includes('unavailable') || message.includes('client is offline') || message.includes('network')) {
    return 'Unable to reach Firebase Firestore right now. Check your internet connection or send your inquiry directly via WhatsApp.';
  }

  return 'Could not save your inquiry to the database right now. Please try again or reach us directly on WhatsApp.';
}

export type FirestoreInquiryWriter = (
  documentData: FirestoreInquiryDocument<FieldValue>,
) => Promise<{ id: string }>;

const defaultInquiryWriter: FirestoreInquiryWriter = (documentData) =>
  addDoc(collection(db, INQUIRY_COLLECTION), documentData);

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  if (timeoutMs <= 0) {
    return promise;
  }
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Firestore write timed out.'));
    }, timeoutMs);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

export async function submitInquiryToFirestore(
  payload: InquiryPayload,
  writer: FirestoreInquiryWriter = defaultInquiryWriter,
  errorHandler: (error: unknown, op: OperationType, path: string | null) => never = handleFirestoreError,
  timeoutMs: number = 8000,
): Promise<InquirySubmitResult> {
  const validationErrors = validateInquiryForm({
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    service: payload.service,
    budget: payload.budget,
    message: payload.message,
  });

  if (Object.keys(validationErrors).length > 0) {
    const firstError = Object.values(validationErrors)[0];
    return {
      ok: false,
      status: 'error',
      message: firstError ?? 'Please complete all required fields before submitting.',
    };
  }

  const documentData = buildFirestoreInquiryDocument(payload, serverTimestamp());

  try {
    const createdRef = await withTimeout(writer(documentData), timeoutMs);

    void analyticsPromise
      .then((analytics) => {
        if (analytics) {
          logEvent(analytics, 'generate_lead', {
            service: documentData.service,
            budget: documentData.budget,
          });
        }
      })
      .catch(() => undefined);

    return {
      ok: true,
      status: 'success',
      id: createdRef.id,
      submittedAt: documentData.submittedAt,
      message:
        'Your project inquiry has been saved to our database. Our studio team will respond within 24 hours.',
    };
  } catch (error) {
    try {
      errorHandler(error, OperationType.CREATE, INQUIRY_COLLECTION);
    } catch {
      // Structured FirestoreErrorInfo logged; return user-safe banner message below
    }

    return {
      ok: false,
      status: 'error',
      message: diagnoseFirestoreWriteError(error),
    };
  }
}
