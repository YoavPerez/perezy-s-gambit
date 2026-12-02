/** SM-2 style spaced repetition for opening lines. */
export interface Card {
  ease: number;
  interval: number; // days
  reps: number;
  due: number; // epoch ms
}

const DAY = 86_400_000;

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

export function review(card: Card, grade: number, now = Date.now()): Card {
  if (grade < 3) {
    return { ease: Math.max(1.3, card.ease - 0.2), interval: 0, reps: 0, due: now + 10 * 60_000 };
  }
  const reps = card.reps + 1;
  const interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(card.interval * card.ease);
  const ease = Math.max(1.3, card.ease + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));
  return { ease, interval, reps, due: now + interval * DAY };
}

/**
 * A line you got wrong and then fixed in the same session: the session's first try already counted as the review,
 * so the fix only brings it back tomorrow to check it stuck (no second step up the intervals).
 */
export function relearned(card: Card, now = Date.now()): Card {
  return { ...card, interval: 1, due: now + DAY };
}

export function isDue(card: Card, now = Date.now()): boolean {
  return card.due <= now;
}
