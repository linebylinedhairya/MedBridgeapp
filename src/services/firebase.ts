import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, signInAnonymously, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

/** Firebase initializes only when a complete public web config is supplied. Never put admin credentials here. */
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
export const firebaseReady = Object.values(config).every(Boolean);
export const firebaseApp: FirebaseApp | null = firebaseReady ? initializeApp(config) : null;
export const auth: Auth | null = firebaseApp ? getAuth(firebaseApp) : null;
export const db: Firestore | null = firebaseApp ? getFirestore(firebaseApp) : null;

/** Anonymous demo identity; real patient accounts and role claims need production Auth flows. */
export async function ensureDemoUser() {
  if (!auth) throw new Error('Firebase Auth is not configured.');
  return auth.currentUser ?? (await signInAnonymously(auth)).user;
}

export type CareRepository = {
  mode: 'demo' | 'firebase';
  /** UI components use this seam to switch from browser demo state to Firestore-backed data. */
};
export const repository: CareRepository = { mode: firebaseReady ? 'firebase' : 'demo' };

