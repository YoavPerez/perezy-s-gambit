/**
 * Spaced repetition for opening lines, scheduled with FSRS-5 (the Free Spaced Repetition Scheduler, default
 * weights, 90% target recall). Each card tracks the line's memory stability `s` (days until recall drops to 90%)
 * and difficulty `d` (1–10).
 *
 * Cards saved before FSRS (SM-2: ease/interval/reps only) are converted the first time they're reviewed, so no
 * one's schedule resets: stability starts from the old interval and difficulty from the old ease.
 */
export interface Card {
  /** Legacy SM-2 ease, kept so old saves still load; FSRS doesn't use it after conversion. */
  ease: number;
  /** Days until the next review, as scheduled at the last review (0 after a lapse). */
  interval: number;
  /** Reviews in a row without forgetting the line. */
  reps: number;
  due: number; // epoch ms
  /** FSRS stability in days; absent until the card's first FSRS review. */
  s?: number;
  /** FSRS difficulty, 1 (easy) – 10 (hard). */
  d?: number;
  /** When the card was last reviewed (epoch ms). */
  last?: number;
}

const DAY = 86_400_000;
/** A line you forgot comes back this soon (and again in the same review session, see reviewQueue). */
const LAPSE_DELAY = 10 * 60_000;
const MAX_INTERVAL = 365;

/** FSRS-5 default weights. */
const W = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605,
  2.2698, 0.2315, 2.9898, 0.51655, 0.6621,
];
const DECAY = -0.5;
const FACTOR = 19 / 81;

/** FSRS ratings. */
export type Rating = 1 | 2 | 3 | 4; // again, hard, good, easy

const clampD = (d: number) => Math.min(10, Math.max(1, d));

/** Probability of recalling a line `days` after the last review, given its stability. */
export function retrievability(days: number, s: number): number {
  return Math.pow(1 + (FACTOR * days) / s, DECAY);
}

const initStability = (g: Rating) => Math.max(0.1, W[g - 1]);
const initDifficulty = (g: Rating) => clampD(W[4] - Math.exp(W[5] * (g - 1)) + 1);

function nextDifficulty(d: number, g: Rating): number {
  const delta = -W[6] * (g - 3);
  const damped = d + (delta * (10 - d)) / 9;
  return clampD(W[7] * initDifficulty(4) + (1 - W[7]) * damped);
}

function recallStability(d: number, s: number, r: number, g: Rating): number {
  const hard = g === 2 ? W[15] : 1;
  const easy = g === 4 ? W[16] : 1;
  return s * (Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
}

function forgetStability(d: number, s: number, r: number): number {
  return Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
}

export function newCard(now = Date.now()): Card {
  return { ease: 2.5, interval: 0, reps: 0, due: now };
}

/** Grade 0–5 from the number of mistakes made while recalling a line. */
export function gradeFromMistakes(mistakes: number): number {
  if (mistakes === 0) return 5;
  if (mistakes === 1) return 4;
  if (mistakes === 2) return 3;
  return 1;
}

/** A clean line is "good"; one or two slips "hard" (remembered, with effort); more is a lapse. */
export function ratingFromGrade(grade: number): Rating {
  if (grade >= 5) return 3;
  if (grade >= 3) return 2;
  return 1;
}

/** FSRS memory state of a card, converting a pre-FSRS card from its SM-2 interval and ease. */
function memory(card: Card): { s: number; d: number; last: number } | null {
  if (card.s !== undefined && card.d !== undefined) return { s: card.s, d: card.d, last: card.last ?? card.due - card.interval * DAY };
  if (card.reps === 0) return null; // never remembered yet: starts fresh
  return {
    s: Math.max(1, card.interval),
    d: clampD(5 + (2.5 - card.ease) * 4),
    last: card.due - card.interval * DAY,
  };
}

export function review(card: Card, grade: number, now = Date.now()): Card {
  const g = ratingFromGrade(grade);
  const m = memory(card);
  let s: number;
  let d: number;
  if (!m) {
    s = initStability(g);
    d = initDifficulty(g);
  } else {
    const r = retrievability(Math.max(0, (now - m.last) / DAY), m.s);
    d = nextDifficulty(m.d, g);
    s = g === 1 ? forgetStability(m.d, m.s, r) : recallStability(m.d, m.s, r, g);
  }
  if (g === 1) return { ...card, s, d, last: now, interval: 0, reps: 0, due: now + LAPSE_DELAY };
  // At 90% target recall the FSRS interval equals the stability.
  const interval = Math.min(MAX_INTERVAL, Math.max(1, Math.round(s)));
  return { ...card, s, d, last: now, interval, reps: card.reps + 1, due: now + interval * DAY };
}

/**
 * A line you got wrong and then fixed in the same session: the session's first try already counted as the review,
 * so the fix only brings it back tomorrow to check it stuck (no second step up the intervals).
 */
export function relearned(card: Card, now = Date.now()): Card {
  return { ...card, interval: 1, due: now + DAY };
}

/** A card whose line changed: due now and scheduled as if new (the old memory was of different moves). */
export function resetCard(card: Card, now = Date.now()): Card {
  const { s: _s, d: _d, last: _l, ...rest } = card;
  return { ...rest, interval: 0, reps: 0, due: now };
}

export function isDue(card: Card, now = Date.now()): boolean {
  return card.due <= now;
}
