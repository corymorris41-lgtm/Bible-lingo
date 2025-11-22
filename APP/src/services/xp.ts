import { load, save } from './storage';

export type Progress = {
  xp: number;
  streakDays: number;
  lastPracticeISO?: string;
  completedExercises: Record<string, { mastered: boolean; nextDueISO?: string }>;
};

const KEY = 'progress-v1';

export async function getProgress(): Promise<Progress> {
  return (await load(KEY, { xp: 0, streakDays: 0, lastPracticeISO: undefined, completedExercises: {} })) as Progress;
}

export async function addXp(amount: number) {
  const p = await getProgress();
  p.xp = (p.xp || 0) + amount;
  await save(KEY, p);
  try {
    const user = auth?.currentUser;
    if (user) await syncProgress(user.uid, (user.displayName || null), p.xp || 0);
  } catch (e) {
    // ignore sync errors
  }
  return p;
}

import { auth } from './firebase';
import { syncProgress } from './sync';

export async function recordPractice(exerciseId: string, correct: boolean) {
  const p = await getProgress();
  const today = new Date().toISOString().slice(0,10);
  if (p.lastPracticeISO !== today) {
    // new day practice: increment streak if yesterday practiced
    const yesterday = new Date(Date.now() - 24*3600*1000).toISOString().slice(0,10);
    if (p.lastPracticeISO === yesterday) p.streakDays = (p.streakDays || 0) + 1;
    else p.streakDays = 1;
    p.lastPracticeISO = today;
  }
  // award XP
  const xpGain = correct ? 10 : 2;
  p.xp = (p.xp || 0) + xpGain;

  // mark exercise progression
  p.completedExercises = p.completedExercises || {};
  const record = p.completedExercises[exerciseId] || { mastered: false };
  if (correct) record.mastered = record.mastered || false;
  p.completedExercises[exerciseId] = record;

  await save(KEY, p);
  try {
    const user = auth?.currentUser;
    if (user) await syncProgress(user.uid, (user.displayName || null), p.xp || 0);
  } catch (e) {
    // ignore sync errors
  }
  return p;
}
