import { initializeApp } from 'firebase/app';
import { getAuth, sendEmailVerification, onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, onSnapshot, collection, query, where, updateDoc, deleteDoc, getDocs, orderBy, limit, addDoc, Timestamp } from 'firebase/firestore';

const env = import.meta.env;
const clean = (v?: string) => (v ?? '').trim().replace(/^["']|["']$/g, '');

const firebaseConfig = {
  apiKey: clean(env.VITE_FIREBASE_API_KEY),
  authDomain: clean(env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: clean(env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: clean(env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: clean(env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: clean(env.VITE_FIREBASE_APP_ID),
};

const missing = Object.entries(firebaseConfig)
  .filter(([k, v]) => !v && k !== 'storageBucket' && k !== 'messagingSenderId')
  .map(([k]) => k);
if (missing.length) {
  console.error('Firebase config missing (check VITE_FIREBASE_* env vars):', missing.join(', '));
}

// Leave VITE_FIREBASE_DATABASE_ID empty to use the "(default)" database.
const databaseId = clean(env.VITE_FIREBASE_DATABASE_ID);

const app = initializeApp(firebaseConfig);
export const db = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
export const auth = getAuth(app);
export { sendEmailVerification, onAuthStateChanged, signOut, doc, getDoc, setDoc, serverTimestamp, onSnapshot, collection, query, where, updateDoc, deleteDoc, getDocs, orderBy, limit, addDoc, Timestamp };
export type { FirebaseUser };
