import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Tier } from '../data/schema';
import { type LessonMode, lessonStars, nextStreak, quizStars } from '../logic/scoring';
import { type Card, gradeFromMistakes, newCard, relearned, review } from '../logic/srs';
import { type Slips, updateSlips } from '../logic/slips';

export interface LessonProgress {
  done: LessonMode[];
  recallMistakes?: number;
  stars: number;
}

export interface QuizProgress {
  best: number; // 0..1
  stars: number;
  passed: boolean;
  attempts: number;
  /**
   * The level drill after the quiz: every line of the level from memory, with no mistake. false = quiz passed, drill
   * still to do. Missing = passed before level drills existed, so it counts as done (nobody loses an unlocked level).
   */
  drilled?: boolean;
}

/** A level is cleared, and the next one unlocks, once its checkpoint quiz is passed and its level drill is done. */
export const levelCleared = (q: QuizProgress | undefined) => !!q?.passed && q.drilled !== false;

export type Theme = 'dark' | 'light' | 'system';

interface Settings {
  sound: boolean;
  engineSkill: number;
  showCoordinates: boolean;
  boardTheme: 'rose' | 'green' | 'blue' | 'wood';
  /** App colours; 'system' follows the device's light/dark setting. */
  theme: Theme;
  /** Daily review reminder (Android app only), at "HH:MM" local time. */
  reminder: { on: boolean; time: string };
}

interface ProgressState {
  xp: number;
  streak: { count: number; lastDay: string | null };
  lessons: Record<string, LessonProgress>;
  quizzes: Record<string, QuizProgress>;
  cards: Record<string, Card>;
  /** Fingerprint of each practised lesson's moves, to spot lines that changed in an update. */
  lineVersions: Record<string, string>;
  /** Lessons whose moves changed since they were practised; cleared once played again. */
  updated: Record<string, true>;
  /** Set once line versions have been recorded; before that, a missing version may mean an old line. */
  linesTracked: boolean;
  /** Your most-missed moves per lesson (see logic/slips). */
  slips: Slips;
  /** Openings marked as part of your repertoire. */
  starred: string[];
  /** Personal bests in Drill and Time Trial (see logic/drill bestKey). */
  bests: Record<string, number>;
  settings: Settings;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string, mode: LessonMode, mistakes?: number) => void;
  recordQuiz: (openingId: string, tier: Tier, ratio: number) => void;
  /** The level drill for this checkpoint was cleared. */
  recordLevelDrill: (openingId: string, tier: Tier) => void;
  /** `retry`: the in-session second try of a line you got wrong; it doesn't count as another review. */
  reviewLine: (lessonId: string, mistakes: number, retry?: boolean) => void;
  /** Make lines due in Daily Review now. With `onlyStudied`, lines never practised are skipped. Returns how many were queued. */
  queueLines: (lessonIds: string[], onlyStudied?: boolean) => number;
  /** After a Practice/Recall/Review run: which of your plies were played and which of them you got wrong. */
  recordSlips: (lessonId: string, myPlies: number[], missed: number[]) => void;
  toggleStar: (openingId: string) => void;
  /** Saves `score` if it beats the best for `key`. Returns true when it's a new best. */
  recordBest: (key: string, score: number) => boolean;
  updateSettings: (s: Partial<Settings>) => void;
  /** Clears progress, XP and review cards; keeps starred openings and settings. */
  reset: () => void;
}

export const quizKey = (openingId: string, tier: Tier) => `${openingId}:${tier}`;

const initial = {
  xp: 0,
  streak: { count: 0, lastDay: null as string | null },
  lessons: {} as Record<string, LessonProgress>,
  quizzes: {} as Record<string, QuizProgress>,
  cards: {} as Record<string, Card>,
  lineVersions: {} as Record<string, string>,
  updated: {} as Record<string, true>,
  linesTracked: false,
  slips: {} as Slips,
  starred: [] as string[],
  bests: {} as Record<string, number>,
  settings: { sound: true, engineSkill: 6, showCoordinates: true, boardTheme: 'rose', theme: 'dark', reminder: { on: false, time: '19:00' } } as Settings,
};

function without<T>(rec: Record<string, T>, key: string): Record<string, T> {
  if (!(key in rec)) return rec;
  const { [key]: _, ...rest } = rec;
  return rest;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initial,
      addXp: (amount) => set((s) => ({ xp: s.xp + amount, streak: nextStreak(s.streak) })),
      completeLesson: (lessonId, mode, mistakes) =>
        set((s) => {
          const prev = s.lessons[lessonId] ?? { done: [], stars: 0 };
          const done = prev.done.includes(mode) ? prev.done : [...prev.done, mode];
          const recallMistakes =
            mode === 'recall' && mistakes !== undefined ? Math.min(prev.recallMistakes ?? 99, mistakes) : prev.recallMistakes;
          const stars = Math.max(prev.stars, lessonStars(done, recallMistakes));
          // Once a line has been practised, it enters the spaced-repetition deck.
          const cards = mode !== 'learn' && !s.cards[lessonId] ? { ...s.cards, [lessonId]: newCard(Date.now() + 86_400_000) } : s.cards;
          return { lessons: { ...s.lessons, [lessonId]: { done, recallMistakes, stars } }, cards, updated: without(s.updated, lessonId) };
        }),
      recordQuiz: (openingId, tier, ratio) =>
        set((s) => {
          const key = quizKey(openingId, tier);
          const prev = s.quizzes[key] ?? { best: 0, stars: 0, passed: false, attempts: 0 };
          const stars = quizStars(ratio);
          return {
            quizzes: {
              ...s.quizzes,
              [key]: {
                best: Math.max(prev.best, ratio),
                stars: Math.max(prev.stars, stars),
                passed: prev.passed || stars > 0,
                attempts: prev.attempts + 1,
                // A first pass starts the level drill; once cleared (or passed before drills existed) it stays cleared.
                ...(prev.passed ? (prev.drilled === undefined ? {} : { drilled: prev.drilled }) : stars > 0 ? { drilled: false } : {}),
              },
            },
          };
        }),
      recordLevelDrill: (openingId, tier) =>
        set((s) => {
          const key = quizKey(openingId, tier);
          const q = s.quizzes[key];
          return q?.passed ? { quizzes: { ...s.quizzes, [key]: { ...q, drilled: true } } } : {};
        }),
      reviewLine: (lessonId, mistakes, retry = false) =>
        set((s) => {
          const card = s.cards[lessonId] ?? newCard();
          // A retry with mistakes leaves the first try's schedule alone (it comes back again in the session).
          const next = !retry ? review(card, gradeFromMistakes(mistakes)) : mistakes === 0 ? relearned(card) : card;
          return { cards: { ...s.cards, [lessonId]: next }, updated: without(s.updated, lessonId) };
        }),
      queueLines: (lessonIds, onlyStudied = false) => {
        const now = Date.now();
        let n = 0;
        set((s) => {
          const cards = { ...s.cards };
          for (const id of lessonIds) {
            const c = cards[id];
            if (c ? c.due <= now : onlyStudied && !s.lessons[id]) continue;
            cards[id] = c ? { ...c, due: now } : newCard(now);
            n++;
          }
          return n ? { cards } : {};
        });
        return n;
      },
      recordSlips: (lessonId, myPlies, missed) => set((s) => ({ slips: updateSlips(s.slips, lessonId, myPlies, missed) })),
      toggleStar: (id) =>
        set((s) => ({ starred: s.starred.includes(id) ? s.starred.filter((x) => x !== id) : [...s.starred, id] })),
      recordBest: (key, score) => {
        if (score <= (get().bests[key] ?? 0)) return false;
        set((s) => ({ bests: { ...s.bests, [key]: score } }));
        return true;
      },
      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      // Your repertoire and settings (theme, sound, reminder…) aren't progress, so a reset keeps them.
      reset: () => set((s) => ({ ...initial, linesTracked: true, starred: s.starred, settings: s.settings })),
    }),
    {
      name: 'opening-dojo-progress',
      version: 1,
      // Saved progress from before a setting existed gets that setting's default.
      merge: (saved, current) => {
        const p = (saved ?? {}) as Partial<ProgressState>;
        return { ...current, ...p, settings: { ...current.settings, ...p.settings } };
      },
    },
  ),
);
