/**
 * Drill and Time Trial: fast rounds over the lines you've already practised.
 * - Drill: lines in random order; the run ends at your first mistake (a wrong move or "show move"). Score = lines cleared.
 * - Time Trial: a 60-second clock. Every line played without a mistake wins back seconds; the clock runs faster as
 *   your score grows. Score = clean lines.
 * - Level drill: the last step of a checkpoint. Every line of the level once, in random order, from memory; one
 *   mistake and you start over. Clearing it unlocks the next level.
 */
export type DrillMode = 'drill' | 'trial' | 'level';

export const DRILL_MODES: Record<DrillMode, { icon: string; name: string; blurb: string }> = {
  drill: { icon: '🎯', name: 'Drill', blurb: 'Lines in random order. One mistake ends the run.' },
  trial: { icon: '⏱', name: 'Time Trial', blurb: '60 seconds. Clean lines win back time; the clock speeds up.' },
  level: {
    icon: '🎯',
    name: 'Level drill',
    blurb: 'Play every line of this level from memory, in random order. One mistake and you start over.',
  },
};

/** The level drill is cleared once every line of the level has been played in one run. */
export function levelDrillCleared(score: number, lines: number): boolean {
  return lines > 0 && score >= lines;
}

/** A run needs at least this many practised lines, or it would just repeat one line. */
export const MIN_LINES = 2;
export const TRIAL_START_MS = 60_000;
export const TRIAL_BONUS_MS = 6_000;
/** The clock never runs more than this many times faster than real time. */
export const MAX_RATE = 2;

/** How fast the trial clock runs after `score` clean lines: 10% faster per line, capped. */
export function clockRate(score: number): number {
  return Math.min(MAX_RATE, 1 + score * 0.1);
}

/** Time left after `elapsedMs` of real time at the current score. Never below 0. */
export function tick(leftMs: number, elapsedMs: number, score: number): number {
  return Math.max(0, leftMs - elapsedMs * clockRate(score));
}

/** Time left after finishing a line: a clean line earns the bonus. */
export function afterLine(leftMs: number, clean: boolean): number {
  return clean ? leftMs + TRIAL_BONUS_MS : leftMs;
}

/** Key for the saved personal best: per mode, and per opening when the run is limited to one. */
export function bestKey(mode: DrillMode, openingId?: string | null): string {
  return openingId ? `${mode}:${openingId}` : mode;
}

/**
 * The next lines of a run: a shuffled pass over the pool, then another, never putting the same line twice in a row
 * across the seam between passes.
 */
export function nextBatch(pool: string[], last: string | undefined, shuffle: <T>(a: T[]) => T[]): string[] {
  const batch = shuffle(pool);
  if (batch.length > 1 && batch[0] === last) [batch[0], batch[1]] = [batch[1], batch[0]];
  return batch;
}

/** "0:42" from milliseconds (rounded up, so it shows 0:00 only when the time is really out). */
export function formatClock(ms: number): string {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
