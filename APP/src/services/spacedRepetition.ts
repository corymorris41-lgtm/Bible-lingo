/*
 Very small spaced repetition helper:
 - each exercise has a difficulty 1..5
 - next interval (days) = base * difficulty * multiplier depending on correctness
*/
import { addDays } from './utils';

export function nextDueDate(currentISO: string, difficulty = 2, correct = true) {
  const base = 1; // base day
  const multiplier = correct ? 2 : 0.5;
  const days = Math.max(1, Math.round(base * difficulty * multiplier));
  return addDays(new Date(currentISO), days).toISOString();
}
