import type { Tier } from '../data/schema';
import { TIERS } from '../data/schema';

export const XP = {
  practiceMove: 2,
  recallMove: 4,
  quizCorrect: 10,
  lessonComplete: 20,
  quizPassed: 50,
  reviewLine: 15,
} as const;

export const QUIZ_PASS = 0.7;

export type LessonMode = 'learn' | 'practice' | 'recall';

/** Stars for a lesson from the modes finished: learn = 1, practice = 2, clean recall = 3. */
export function lessonStars(done: LessonMode[], recallMistakes: number | undefined): number {
  if (done.includes('recall') && (recallMistakes ?? 99) <= 1) return 3;
  if (done.includes('practice') || done.includes('recall')) return 2;
  if (done.includes('learn')) return 1;
  return 0;
}

export function quizStars(ratio: number): number {
  if (ratio >= 1) return 3;
  if (ratio >= 0.85) return 2;
  if (ratio >= QUIZ_PASS) return 1;
  return 0;
}

/** Player level from total XP: each level needs 100 more XP than the previous. */
export function levelFromXp(xp: number): { level: number; into: number; needed: number } {
  let level = 1;
  let needed = 100;
  let rest = xp;
  while (rest >= needed) {
    rest -= needed;
    level++;
    needed += 100;
  }
  return { level, into: rest, needed };
}

export const RANKS = ['Pawn', 'Knight', 'Bishop', 'Rook', 'Queen', 'King', 'Grandmaster'];
export function rankForLevel(level: number): string {
  return RANKS[Math.min(RANKS.length - 1, Math.floor((level - 1) / 3))];
}

export function tierUnlocked(tier: Tier, passed: (t: Tier) => boolean): boolean {
  const i = TIERS.indexOf(tier);
  return i === 0 || passed(TIERS[i - 1]);
}

export function dayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** The day key of the day before `day` ("YYYY-MM-DD"). */
function dayBefore(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d - 1));
}

export function nextStreak(streak: { count: number; lastDay: string | null }, today = dayKey()) {
  if (streak.lastDay === today) return streak;
  const continued = streak.lastDay === dayBefore(today);
  return { count: continued ? streak.count + 1 : 1, lastDay: today };
}

/** The streak as it stands today: the saved count only lasts until the end of the day after the last practice. */
export function liveStreak(streak: { count: number; lastDay: string | null }, today = dayKey()): number {
  return streak.lastDay === today || streak.lastDay === dayBefore(today) ? streak.count : 0;
}
