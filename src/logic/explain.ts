import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import { materialFromFen } from './material';

/**
 * Rule-based "why this move" explainer. It looks only at the board (no engine), so it describes what a move does —
 * develops, takes the centre, attacks, pins, defends, prepares castling — rather than deep strategy.
 */

const NAME: Record<PieceSymbol, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const CENTRE: Square[] = ['d4', 'e4', 'd5', 'e5'];
const FILES = 'abcdefgh';

type Board = ReturnType<Chess['board']>;

function pieceAt(board: Board, sq: Square) {
  return board[8 - Number(sq[1])][FILES.indexOf(sq[0])];
}

function allSquares(): Square[] {
  const out: Square[] = [];
  for (const f of FILES) for (let r = 1; r <= 8; r++) out.push(`${f}${r}` as Square);
  return out;
}
const SQUARES = allSquares();

/** The same position with the other side to move (a "null move"); en passant is cleared. */
export function nullMoveFen(fen: string): string {
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-';
  return parts.join(' ');
}

/** Squares a piece standing on `from` attacks in this position. */
function attackedBy(chess: Chess, from: Square, color: Color): Square[] {
  return SQUARES.filter((sq) => sq !== from && chess.attackers(sq, color).includes(from));
}

function isDefended(chess: Chess, sq: Square, color: Color) {
  return chess.attackers(sq, color).length > 0;
}

function homeSquares(color: Color, type: PieceSymbol): Square[] {
  const r = color === 'w' ? '1' : '8';
  if (type === 'n') return [`b${r}`, `g${r}`] as Square[];
  if (type === 'b') return [`c${r}`, `f${r}`] as Square[];
  return [];
}

function opp(color: Color): Color {
  return color === 'w' ? 'b' : 'w';
}

function sideName(color: Color) {
  return color === 'w' ? 'White' : 'Black';
}

/** The move played just before, to recognise recaptures. */
export interface PrevMove {
  to: string;
  capture: boolean;
}

/** Explain a move in 1–3 short sentences. Returns [] for an illegal move. */
export function explainMove(beforeFen: string, san: string, prev?: PrevMove | null): string[] {
  const before = new Chess(beforeFen);
  let m: Move;
  try {
    m = before.move(san);
  } catch {
    return [];
  }
  before.undo();
  const after = new Chess(beforeFen);
  after.move(san);
  const me = m.color;
  const them = opp(me);
  const out: string[] = [];
  const add = (s: string) => {
    if (!out.includes(s)) out.push(s);
  };

  if (after.isCheckmate()) return ['Checkmate!'];

  // Captures: what did it win, and was it a recapture?
  if (m.captured) {
    const balance = materialFromFen(after.fen()).diff * (me === 'w' ? 1 : -1);
    const target = `${NAME[m.captured]} on ${m.to}`;
    if (prev?.capture && prev.to === m.to) add(`Recaptures on ${m.to}${balance === 0 ? ', restoring the material balance' : ''}.`);
    else if (!isDefended(before, m.to, them)) add(`Grabs the undefended ${target}.`);
    else if (VALUE[m.captured] > VALUE[m.piece]) add(`Wins material: the ${NAME[m.piece]} takes a ${NAME[m.captured]}.`);
    else if (VALUE[m.captured] === VALUE[m.piece]) add(`Trades ${NAME[m.piece]}s on ${m.to}.`);
    else add(`Takes the ${target}.`);
  }

  if (m.san.startsWith('O-O')) {
    add(`Castles${m.san === 'O-O-O' ? ' queenside' : ''}: the king gets to safety and the rook joins the game.`);
  }

  if (after.isCheck()) add(`Check! ${sideName(them)} must deal with the king before anything else.`);

  // New attacks made by the moved piece (or uncovered behind it).
  const board = after.board();
  const attacks: string[] = [];
  for (const sq of SQUARES) {
    const p = pieceAt(board, sq);
    if (!p || p.color !== them || p.type === 'k') continue;
    const nowBy = after.attackers(sq, me);
    if (!nowBy.length) continue;
    const wasBy = new Set(before.attackers(sq, me));
    const fresh = nowBy.filter((a) => a === m.to || !wasBy.has(a));
    if (!fresh.length) continue;
    const attacker = pieceAt(board, fresh[0])!;
    const undefended = !isDefended(after, sq, them);
    if (VALUE[p.type] > VALUE[attacker.type] || (undefended && p.type !== 'p')) {
      const disc = fresh[0] !== m.to ? 'Uncovers an attack on' : 'Attacks';
      attacks.push(`${disc} the ${undefended && VALUE[p.type] <= VALUE[attacker.type] ? 'undefended ' : ''}${NAME[p.type]} on ${sq}${p.type === 'q' ? ', gaining time on the queen' : ''}.`);
    }
  }
  if (attacks.length >= 2) add(`Double attack! ${attacks.slice(0, 2).join(' ')}`);
  else attacks.forEach(add);

  // What it threatens next move, if the opponent does nothing.
  const threat = !after.isCheck() ? nextMoveThreat(after.fen(), me) : null;
  const already = threat ? nextMoveThreat(beforeFen, me) : null;
  if (threat && already?.square !== threat.square && !out.some((s) => s.includes(` on ${threat.square}`))) add(threat.text);

  // Pins: a slider that now lines up through an enemy piece to the king or queen.
  if ('brq'.includes(m.piece)) {
    for (const sq of attackedBy(after, m.to, me)) {
      const p = pieceAt(board, sq);
      if (!p || p.color !== them || p.type === 'k' || p.type === 'q' || p.type === 'p') continue;
      const probe = new Chess(after.fen());
      probe.remove(sq);
      for (const behind of attackedBy(probe, m.to, me)) {
        const b = pieceAt(probe.board(), behind);
        if (b && b.color === them && (b.type === 'k' || b.type === 'q') && !after.attackers(behind, me).includes(m.to)) {
          add(`Pins the ${NAME[p.type]} on ${sq} to the ${NAME[b.type]}${b.type === 'k' ? ': it can’t move' : ''}.`);
        }
      }
    }
  }

  // Getting a piece out of trouble.
  if (m.piece !== 'p' && m.piece !== 'k' && !m.captured && underFire(before, m.from, me)) {
    add(`Moves the ${NAME[m.piece]} out of attack.`);
  }

  // Development and piece placement.
  if ((m.piece === 'n' || m.piece === 'b') && homeSquares(me, m.piece).includes(m.from)) {
    const fianchetto = m.piece === 'b' && ['g2', 'b2', 'g7', 'b7'].includes(m.to);
    add(
      fianchetto
        ? `Fianchettoes the bishop: from ${m.to} it rakes the long diagonal.`
        : `Develops the ${NAME[m.piece]} — a new piece joins the game${centreHits(after, m.to, me) ? ' and eyes the centre' : ''}.`,
    );
  }

  if (m.piece === 'p') {
    if (CENTRE.includes(m.to)) add(`Claims the centre with a pawn on ${m.to}.`);
    const hits = attackedBy(after, m.to, me).filter((sq) => {
      const p = pieceAt(board, sq);
      return p && p.color === them && p.type === 'p';
    });
    if (hits.length && !m.captured) add(`Challenges the pawn on ${hits[0]}: a pawn break to open the position.`);
    const lines = openedLines(before, after, me, m.from);
    if (lines) add(lines);
    const stops = CENTRE.includes(m.to) ? null : deniedSquares(beforeFen, after, m);
    if (stops) add(stops);
  } else if (m.piece !== 'k' && !m.captured) {
    const c = centreHits(after, m.to, me);
    if (c >= 2 && !out.some((s) => s.startsWith('Develops'))) add(`Puts more pressure on the centre.`);
  }

  // Defending a piece that was hanging.
  for (const sq of attackedBy(after, m.to, me)) {
    const p = pieceAt(board, sq);
    if (!p || p.color !== me || p.type === 'k' || sq === m.to) continue;
    if (before.attackers(sq, them).length && !before.attackers(sq, me).length) add(`Defends the ${NAME[p.type]} on ${sq}.`);
  }

  // Getting ready to castle.
  if (!m.san.startsWith('O-O') && m.piece !== 'k' && m.piece !== 'r') {
    const r = me === 'w' ? '1' : '8';
    const rights = beforeFen.split(' ')[2];
    const short = me === 'w' ? 'K' : 'k';
    const fromKingside = m.from === `f${r}` || m.from === `g${r}`;
    if (rights.includes(short) && fromKingside && !pieceAt(board, `f${r}` as Square) && !pieceAt(board, `g${r}` as Square)) {
      add('Clears the way to castle short.');
    }
  }

  if (!out.length) {
    if (m.piece === 'k') add('A king move — usually to improve its safety.');
    else if (m.piece === 'p') add('A useful pawn move that adds control of key squares.');
    else add(`Improves the ${NAME[m.piece]}, putting it on a better square.`);
  }
  return out.slice(0, 3);
}

/** How many of the four centre squares a piece on `sq` attacks. */
function centreHits(chess: Chess, sq: Square, color: Color) {
  return CENTRE.filter((c) => chess.attackers(c, color).includes(sq)).length;
}

/** "Opens the diagonal for the f1-bishop" when a pawn move frees one of our bishops or the queen. */
function openedLines(before: Chess, after: Chess, me: Color, from: Square): string | null {
  const board = after.board();
  for (const sq of SQUARES) {
    const p = pieceAt(board, sq);
    if (!p || p.color !== me || (p.type !== 'b' && p.type !== 'q')) continue;
    const gained = attackedBy(after, sq, me).length - attackedBy(before, sq, me).length;
    if (gained >= 2 && before.attackers(from, me).includes(sq)) {
      return `Opens a line for the ${NAME[p.type]} on ${sq}.`;
    }
  }
  return null;
}

/** "Takes g4 away from the bishop" when a pawn now guards a square an enemy minor piece wanted. */
function deniedSquares(beforeFen: string, after: Chess, m: Move): string | null {
  const them = opp(m.color);
  let theirMoves: Move[];
  try {
    theirMoves = new Chess(nullMoveFen(beforeFen)).moves({ verbose: true });
  } catch {
    return null;
  }
  const covered = attackedBy(after, m.to, m.color);
  for (const tm of theirMoves) {
    if ((tm.piece === 'n' || tm.piece === 'b') && covered.includes(tm.to) && !tm.captured && tm.color === them) {
      return `Takes ${tm.to} away from the ${NAME[tm.piece]} (no ${them === 'b' ? '...' : ''}${tm.piece.toUpperCase()}${tm.to}).`;
    }
  }
  return null;
}

/** Is the piece of `color` on `sq` attacked by something cheaper, or attacked and undefended? */
function underFire(chess: Chess, sq: Square, color: Color): boolean {
  const p = pieceAt(chess.board(), sq);
  if (!p) return false;
  const attackers = chess.attackers(sq, opp(color));
  if (!attackers.length) return false;
  if (!isDefended(chess, sq, color)) return true;
  return attackers.some((a) => VALUE[pieceAt(chess.board(), a)!.type] < VALUE[p.type]);
}

/**
 * The strongest thing `me` could do if it were their move again in this position: a mate, or a capture that wins
 * material (an undefended piece, or a more valuable one).
 */
export function nextMoveThreat(fen: string, me: Color): { san: string; square: Square; text: string } | null {
  let probe: Chess;
  try {
    probe = new Chess(fen.split(' ')[1] === me ? fen : nullMoveFen(fen));
  } catch {
    return null;
  }
  let best: { san: string; square: Square; text: string; gain: number } | null = null;
  for (const mv of probe.moves({ verbose: true })) {
    if (mv.san.endsWith('#')) return { san: mv.san, square: mv.to, text: `Threatens mate with ${mv.san}.` };
    if (!mv.captured || mv.captured === 'k') continue;
    const defended = isDefended(probe, mv.to, opp(me));
    const gain = defended ? VALUE[mv.captured] - VALUE[mv.piece] : VALUE[mv.captured];
    if (gain <= 0 || (best && best.gain >= gain)) continue;
    const what = `${defended ? '' : 'the undefended '}${NAME[mv.captured]} on ${mv.to}`;
    best = { san: mv.san, square: mv.to, text: `Threatens ${mv.san}, winning ${what}.`, gain };
  }
  return best;
}
