import type { Side } from '../data/schema';

/** The Play vs Stockfish screen, continuing from a position reached by `sans`, with a way back to where you came from. */
export function playOnPath(sans: string[], side: Side, back?: string): string {
  const q = new URLSearchParams({ moves: sans.join(' '), side });
  if (back) q.set('back', back);
  return `/play?${q}`;
}

/** What the "back" link on the Play screen says, from the path it goes back to. */
export function backLabel(back: string): string {
  if (back.startsWith('/review')) return '↩ Back to Daily Review';
  if (back.startsWith('/quiz')) return '↩ Back to the quiz';
  if (back.startsWith('/games')) return '↩ Back to the game';
  return '↩ Back to the lesson';
}
