import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';
import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import { doc, getDocFromServer, getFirestore, initializeFirestore } from 'firebase/firestore';

export const firebaseConfig: FirebaseOptions = {
  apiKey: 'AIzaSyA0MvLiY1FjgkvLQgx9OIA8pW1ANFgmEww',
  authDomain: 'the-bright-spark-b6189.firebaseapp.com',
  projectId: 'the-bright-spark-b6189',
  storageBucket: 'the-bright-spark-b6189.firebasestorage.app',
  messagingSenderId: '851105527801',
  appId: '1:851105527801:web:745f459b66627997632f28',
  measurementId: 'G-PV99V7B4KE',
};

const existingApps = getApps();
export const app = existingApps.length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db =
  existingApps.length > 0
    ? getFirestore(app)
    : initializeFirestore(app, {
        experimentalAutoDetectLongPolling: true,
      });

let analyticsInstance: Analytics | null = null;

export const analyticsPromise: Promise<Analytics | null> =
  typeof window !== 'undefined'
    ? isSupported()
        .then((supported) => {
          if (supported) {
            analyticsInstance = getAnalytics(app);
          }
          return analyticsInstance;
        })
        .catch(() => null)
    : Promise.resolve(null);

export function getAnalyticsInstance(): Analytics | null {
  return analyticsInstance;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: null;
    email: null;
    emailVerified: null;
    isAnonymous: null;
    tenantId: null;
    providerInfo: [];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}
