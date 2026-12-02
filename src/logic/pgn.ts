import { Chess, type Move, type Square } from 'chess.js';

export interface ParsedPly {
  san: string;
  from: Square;
  to: Square;
  /** FEN after this move. */
  fen: string;
  /** FEN before this move. */
  before: string;
  note?: string;
  arrows: [Square, Square][];
  highlights: Square[];
  color: 'w' | 'b';
}

const ARROW_RE = /\[\[([a-h][1-8])([a-h][1-8])\]\]/g;
const HL_RE = /\(\(([a-h][1-8])\)\)/g;

function tokenize(text: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '{') {
      const end = text.indexOf('}', i);
      if (end < 0) throw new Error(`Unclosed comment in: ${text}`);
      tokens.push(text.slice(i, end + 1));
      i = end + 1;
    } else if (/\s/.test(ch)) {
      i++;
    } else {
      let j = i;
      while (j < text.length && !/\s|\{/.test(text[j])) j++;
      tokens.push(text.slice(i, j));
      i = j;
    }
  }
  return tokens;
}

/** Parse a PGN-ish line into plies with FENs, notes and annotations. Throws on illegal moves. */
export function parseLine(text: string): ParsedPly[] {
  const chess = new Chess();
  const plies: ParsedPly[] = [];
  for (const tok of tokenize(text)) {
    if (tok.startsWith('{')) {
      const last = plies[plies.length - 1];
      if (!last) throw new Error(`Comment before first move: ${tok}`);
      const raw = tok.slice(1, -1);
      for (const m of raw.matchAll(ARROW_RE)) last.arrows.push([m[1] as Square, m[2] as Square]);
      for (const m of raw.matchAll(HL_RE)) last.highlights.push(m[1] as Square);
      const clean = raw.replace(ARROW_RE, '').replace(HL_RE, (_, sq) => sq).replace(/\s+/g, ' ').trim();
      last.note = last.note ? `${last.note} ${clean}` : clean;
      continue;
    }
    const san = tok.replace(/^\d+\.(\.\.)?/, '');
    if (!san || /^\d+\.+$/.test(tok)) continue;
    const before = chess.fen();
    let mv: Move;
    try {
      mv = chess.move(san);
    } catch {
      throw new Error(`Illegal move "${san}" after: ${plies.map((p) => p.san).join(' ')}`);
    }
    plies.push({ san: mv.san, from: mv.from, to: mv.to, fen: chess.fen(), before, arrows: [], highlights: [], color: mv.color });
  }
  return plies;
}

/** FEN reached after playing a SAN move list from the start position. */
export function fenAfter(moves: string): string {
  const plies = parseLine(moves);
  return plies.length ? plies[plies.length - 1].fen : new Chess().fen();
}

export function sideToMove(fen: string): 'white' | 'black' {
  return fen.split(' ')[1] === 'w' ? 'white' : 'black';
}

/** Format plies as numbered move text: "1. e4 e5 2. Nf3". */
export function formatMoves(sans: string[], startPly = 0): string {
  const out: string[] = [];
  sans.forEach((san, i) => {
    const ply = startPly + i;
    if (ply % 2 === 0) out.push(`${ply / 2 + 1}. ${san}`);
    else out.push(i === 0 ? `${Math.floor(ply / 2) + 1}... ${san}` : san);
  });
  return out.join(' ');
}

/** Try a move in a position, returning the resulting move or null if illegal. */
export function tryMove(fen: string, from: string, to: string, promotion = 'q'): Move | null {
  const c = new Chess(fen);
  try {
    return c.move({ from, to, promotion });
  } catch {
    return null;
  }
}

export function sanToMove(fen: string, san: string): Move | null {
  const c = new Chess(fen);
  try {
    return c.move(san);
  } catch {
    return null;
  }
}
