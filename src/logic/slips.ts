/**
 * Trouble spots: for each lesson, the few moves of yours you keep getting wrong, as small counts keyed by ply.
 * Kept tiny on purpose (at most MAX_SLIPS plies per lesson, no history) so the saved progress stays light.
 */
export type Slips = Record<string, Record<number, number>>;

export const MAX_SLIPS = 3;

/**
 * After a run of a line: each missed ply counts up, each of your moves played cleanly halves its count (and is
 * dropped at 0). Only the MAX_SLIPS most-missed plies are kept.
 */
export function updateSlips(slips: Slips, lessonId: string, myPlies: number[], missed: number[]): Slips {
  const counts: Record<number, number> = { ...slips[lessonId] };
  const miss = new Set(missed);
  for (const p of myPlies) {
    if (miss.has(p)) counts[p] = (counts[p] ?? 0) + 1;
    else if (counts[p]) {
      const half = Math.floor(counts[p] / 2);
      if (half) counts[p] = half;
      else delete counts[p];
    }
  }
  const kept = Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || Number(a[0]) - Number(b[0]))
    .slice(0, MAX_SLIPS);
  const { [lessonId]: _, ...rest } = slips;
  return kept.length ? { ...rest, [lessonId]: Object.fromEntries(kept) } : rest;
}

export interface TroubleSpot {
  lessonId: string;
  ply: number;
  count: number;
}

/** The moves you miss most often across all lessons, worst first. */
export function troubleSpots(slips: Slips, limit = 10): TroubleSpot[] {
  return Object.entries(slips)
    .flatMap(([lessonId, plies]) => Object.entries(plies).map(([ply, count]) => ({ lessonId, ply: Number(ply), count })))
    .sort((a, b) => b.count - a.count || a.lessonId.localeCompare(b.lessonId) || a.ply - b.ply)
    .slice(0, limit);
}
