import { Chess } from 'chess.js';
import { MOTIVATIONS } from '../data/motivations';
import { WHY } from '../data/why';
import { whyKey } from './whyKey';


/**
 * Index every note by the position it's played from. The notes' move lists share long openings, so they're walked
 * in sorted order on one board, undoing back to the shared part and playing only the new moves (replaying every list
 * from the start took seconds on a phone).
 */
export function buildWhyIndex(): [string, string][] {
  const entries = [...Object.entries(WHY), ...Object.entries(MOTIVATIONS)].map(([moves, text], order) => ({
    sans: moves
      .split(/\s+/)
      .map((t) => t.replace(/^\d+\.(\.\.)?/, ''))
      .filter(Boolean),
    text,
    order,
    key: '',
  }));
  const walk = [...entries].sort((a, b) => (a.sans.join(' ') < b.sans.join(' ') ? -1 : 1));
  const c = new Chess();
  const on: string[] = [];
  for (const e of walk) {
    let same = 0;
    while (same < on.length && same < e.sans.length - 1 && on[same] === e.sans[same]) same++;
    while (on.length > same) {
      c.undo();
      on.pop();
    }
    for (let i = same; i < e.sans.length - 1; i++) {
      c.move(e.sans[i]);
      on.push(e.sans[i]);
    }
    const before = c.fen();
    const mv = c.move(e.sans[e.sans.length - 1]);
    c.undo();
    e.key = whyKey(before, mv.san);
  }
  // Applied in the original order: shared book notes win over the per-opening ones when both cover a position.
  return entries.map((e) => [e.key, e.text]);
}
