/*
 Sync progress to Firestore leaderboards collection.
 Call syncProgress(userId, displayName, xp) to update or create leaderboard entry.
 Requires Firebase config to be set up in src/services/firebase.ts
*/
import { db } from './firebase';
import { doc, setDoc, updateDoc, getDoc, serverTimestamp } from 'firebase/firestore';

export async function syncProgress(userId: string, displayName: string | null, xp: number) {
  if (!userId) return;
  try {
    const ref = doc(db, 'leaderboards', userId);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, { displayName: displayName || 'User', xp, createdAt: serverTimestamp() });
    } else {
      await updateDoc(ref, { displayName: displayName || 'User', xp, updatedAt: serverTimestamp() });
    }
  } catch (e) {
    // Firestore not configured or offline — ignore
    console.warn('syncProgress failed', e);
  }
}
