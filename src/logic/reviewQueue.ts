import { type Card, isDue } from './srs';

/** Lines per Daily Review session; the rest wait for "Keep going" or the next day. */
export const SESSION_CAP = 20;
/** A line you get wrong comes back this many lines later in the same session. */
export const RETRY_GAP = 3;

/** Due lines, most overdue first. */
export function dueIds(cards: Record<string, Card>, now = Date.now(), exclude: ReadonlySet<string> = new Set()): string[] {
  return Object.entries(cards)
    .filter(([id, c]) => isDue(c, now) && !exclude.has(id))
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}

/** Put a failed line back into the queue a few lines after the current one (or at the end). */
export function requeue(queue: string[], pos: number, id: string, gap = RETRY_GAP): string[] {
  const at = Math.min(queue.length, pos + 1 + gap);
  return [...queue.slice(0, at), id, ...queue.slice(at)];
}

/** Random lines for extra practice, taken from your starred openings first. */
export function pickExtra(ids: string[], isStarred: (id: string) => boolean, n: number, shuffle: <T>(a: T[]) => T[]): string[] {
  const mine = shuffle(ids.filter(isStarred));
  const rest = shuffle(ids.filter((id) => !isStarred(id)));
  return [...mine, ...rest].slice(0, n);
}
