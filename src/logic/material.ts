export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q';

export const PIECE_VALUE: Record<PieceType, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 };
const START: Record<PieceType, number> = { p: 8, n: 2, b: 2, r: 2, q: 1 };
const ORDER: PieceType[] = ['q', 'r', 'b', 'n', 'p'];

export interface Material {
  /** Opponent pieces each side has captured, most valuable first. */
  captured: { w: PieceType[]; b: PieceType[] };
  /** Material on the board, in points. */
  points: { w: number; b: number };
  /** White's lead in points (negative when Black is ahead). */
  diff: number;
}

/** Captured pieces and point balance for a position. Promotions count as the promoted piece. */
export function materialFromFen(fen: string): Material {
  const count = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
  for (const ch of fen.split(' ')[0]) {
    const t = ch.toLowerCase() as PieceType;
    if (!(t in PIECE_VALUE)) continue;
    count[ch === t ? 'b' : 'w'][t]++;
  }
  const points = { w: 0, b: 0 };
  const captured = { w: [] as PieceType[], b: [] as PieceType[] };
  for (const side of ['w', 'b'] as const) {
    const other = side === 'w' ? 'b' : 'w';
    // A promoted piece replaces a pawn, so count missing pawns net of any extra pieces.
    const promoted = ORDER.slice(0, 4).reduce((n, t) => n + Math.max(0, count[other][t] - START[t]), 0);
    for (const t of ORDER) {
      points[side] += count[side][t] * PIECE_VALUE[t];
      const missing = t === 'p' ? START.p - count[other].p - promoted : START[t] - count[other][t];
      for (let i = 0; i < missing; i++) captured[side].push(t);
    }
  }
  return { captured, points, diff: points.w - points.b };
}
