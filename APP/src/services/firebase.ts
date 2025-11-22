/*
  Placeholder firebase initialization (modular SDK).
  Replace the config object with your project's config and enable Auth+Firestore.
*/
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID'
};

let app;
try {
  app = initializeApp(firebaseConfig);
} catch (e) {
  // ignore if already initialized in native environments
}

export const auth = getAuth(app);
export const db = getFirestore(app);

// Example usage (not invoked here):
// import { collection, addDoc } from 'firebase/firestore';
// await addDoc(collection(db, 'leaderboards'), { userId, xp, displayName });
