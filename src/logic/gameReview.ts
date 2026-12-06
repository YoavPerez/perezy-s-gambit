import { Chess } from 'chess.js';
import type { Opening, Side } from '../data/schema';
import { OPENINGS } from '../data/openings';
import type { GameResult, ImportedGame } from './chesscom';
import { openingFamily } from './chesscom';
import { formatMoves, parseLine } from './pgn';

/** Board, side to move and castling rights: equal keys mean the same position, whatever the move order. */
function positionKey(fen: string) {
  return fen.split(' ').slice(0, 3).join(' ');
}

export interface BookMove {
  san: string;
  lessonId: string;
  title: string;
}

interface BookNode {
  /** Fewest plies a lesson needs to reach this position. */
  ply: number;
  /** Book moves from this position, first lesson to play each one. */
  next: Map<string, BookMove>;
  /** The lesson that ends here, if any. */
  end?: { lessonId: string; title: string };
}

const bookCache = new Map<string, Map<string, BookNode>>();
/** Full FEN after each lesson move sequence ("e4 e5 Nf3" → FEN), so games that follow a lesson need no replay. */
const fenByMoves = new Map<string, string>();

/** Every position reached in the opening's lessons, keyed by position. */
function book(opening: Opening): Map<string, BookNode> {
  let nodes = bookCache.get(opening.id);
  if (nodes) return nodes;
  nodes = new Map();
  for (const level of opening.levels) {
    for (const lesson of level.lessons) {
      const plies = parseLine(lesson.line);
      let path = '';
      for (const p of plies) {
        path = path ? `${path} ${p.san}` : p.san;
        fenByMoves.set(path, p.fen);
      }
      const fens = [plies[0].before, ...plies.map((p) => p.fen)];
      fens.forEach((fen, i) => {
        const key = positionKey(fen);
        let node = nodes!.get(key);
        if (!node) nodes!.set(key, (node = { ply: i, next: new Map() }));
        node.ply = Math.min(node.ply, i);
        if (i < plies.length) {
          const san = plies[i].san;
          if (!node.next.has(san)) node.next.set(san, { san, lessonId: lesson.id, title: lesson.title });
        } else {
          node.end ??= { lessonId: lesson.id, title: lesson.title };
        }
      });
    }
  }
  bookCache.set(opening.id, nodes);
  return nodes;
}

/** Book moves from this position in any of the opening's lessons (by position, so transpositions count). */
export function bookMovesAt(opening: Opening, fen: string): BookMove[] {
  return [...(book(opening).get(positionKey(fen))?.next.values() ?? [])];
}

const definingLength = new Map<string, number>();
function definingPlies(o: Opening) {
  let n = definingLength.get(o.id);
  if (n === undefined) definingLength.set(o.id, (n = parseLine(o.moves).length));
  return n;
}

/** Longer than any lesson line, so positions past it can't be in book. */
const MAX_BOOK_PLIES = 60;
/** Stop replaying once a game has been outside every lesson for this many plies. */
const OUT_OF_BOOK_PLIES = 6;
const positionCache = new WeakMap<string[], string[]>();
let anyBook: Set<string> | null = null;

/** Every position from every opening's lessons. */
function allBookPositions(): Set<string> {
  anyBook ??= new Set(OPENINGS.flatMap((o) => [...book(o).keys()]));
  return anyBook;
}

/** Position keys before the first move and after each ply, until the game has clearly left all the lessons. */
function gamePositions(sans: string[]): string[] {
  let keys = positionCache.get(sans);
  if (!keys) {
    const known = allBookPositions();
    let fen = new Chess().fen();
    keys = [positionKey(fen)];
    // Look positions up while the game follows a lesson move for move; replay only after it diverges.
    let path = '';
    let chess: Chess | null = null;
    let outside = 0;
    for (const san of sans.slice(0, MAX_BOOK_PLIES)) {
      if (!chess) {
        path = path ? `${path} ${san}` : san;
        const next = fenByMoves.get(path);
        if (next) fen = next;
        else chess = new Chess(fen);
      }
      if (chess) {
        try {
          chess.move(san);
        } catch {
          break;
        }
        fen = chess.fen();
      }
      const key = positionKey(fen);
      keys.push(key);
      outside = known.has(key) ? 0 : outside + 1;
      if (outside >= OUT_OF_BOOK_PLIES) break;
    }
    positionCache.set(sans, keys);
  }
  return keys;
}

const matchCache = new WeakMap<string[], Partial<Record<Side, Opening | null>>>();

/**
 * The repertoire opening (for the player's colour) the game belongs to. Matching is by position, so a
 * transposition such as 1.d4 e6 2.c4 d5 still counts. The opening whose lessons the game stays in longest wins;
 * the game must get past the opening's defining moves (and past move one) to count at all.
 */
export function matchRepertoire(sans: string[], color: Side, openings: Opening[] = OPENINGS): Opening | null {
  const cached = openings === OPENINGS ? matchCache.get(sans) : undefined;
  if (cached && color in cached) return cached[color]!;
  const keys = gamePositions(sans);
  let best: Opening | null = null;
  let bestPly = -1;
  let bestDefining = -1;
  for (const o of openings) {
    if (o.side !== color) continue;
    const nodes = book(o);
    const defining = definingPlies(o);
    const minPly = Math.max(defining, 2);
    for (let k = keys.length - 1; k >= minPly; k--) {
      const node = nodes.get(keys[k]);
      if (!node || node.ply < minPly) continue;
      if (k > bestPly || (k === bestPly && defining > bestDefining)) {
        best = o;
        bestPly = k;
        bestDefining = defining;
      }
      break;
    }
  }
  if (openings === OPENINGS) matchCache.set(sans, { ...cached, [color]: best });
  return best;
}

export type BookReview =
  /** Someone played a move that isn't in any lesson line. */
  | {
      kind: 'deviation';
      ply: number;
      by: 'me' | 'opponent';
      played: string;
      expected: BookMove[];
    }
  /** The game followed a lesson line to its very end. */
  | { kind: 'complete'; ply: number; lessonId: string; title: string }
  /** The game ended while still in book. */
  | { kind: 'short'; ply: number };

/**
 * Compare a game with the opening's lessons and report where it left the book for good. Positions are compared,
 * so an early detour that transposes back into a lesson isn't reported as the deviation.
 */
export function reviewBook(sans: string[], opening: Opening, color: Side): BookReview {
  const mine = color === 'white' ? 0 : 1;
  const nodes = book(opening);
  const keys = gamePositions(sans);
  let last = 0;
  keys.forEach((key, k) => {
    if (nodes.has(key)) last = k;
  });
  if (last >= sans.length) return { kind: 'short', ply: sans.length };
  const node = nodes.get(keys[last])!;
  if (!node.next.size) {
    const end = node.end!;
    return { kind: 'complete', ply: last, lessonId: end.lessonId, title: end.title };
  }
  return {
    kind: 'deviation',
    ply: last,
    by: last % 2 === mine ? 'me' : 'opponent',
    played: sans[last],
    expected: [...node.next.values()],
  };
}

/** Lessons to drill after games that ended after `sinceSec`: the lines the player should have followed where they left book. */
export function linesToDrill(games: Pick<ImportedGame, 'sans' | 'myColor' | 'endTime'>[], sinceSec: number): string[] {
  const ids = new Set<string>();
  for (const g of games) {
    if (g.endTime <= sinceSec) continue;
    const rep = matchRepertoire(g.sans, g.myColor);
    const r = rep && reviewBook(g.sans, rep, g.myColor);
    if (r?.kind === 'deviation' && r.by === 'me') for (const e of r.expected) ids.add(e.lessonId);
  }
  return [...ids];
}

/** "5.Nc3" or "5...Nc3" for a 0-based ply. */
export function moveLabel(ply: number, san: string) {
  return `${Math.floor(ply / 2) + 1}.${ply % 2 ? '..' : ''}${san}`;
}

/** One-line description of a book review for game lists. */
export function bookSummary(r: BookReview | null): { text: string; tone: 'good' | 'bad' | 'neutral' } {
  if (!r) return { text: 'Not in your repertoire', tone: 'neutral' };
  if (r.kind === 'complete') return { text: `Followed “${r.title}” to the end`, tone: 'good' };
  if (r.kind === 'short') return { text: 'Still in book when the game ended', tone: 'good' };
  if (r.by === 'me') return { text: `You left book with ${moveLabel(r.ply, r.played)}`, tone: 'bad' };
  return { text: `Opponent left book with ${moveLabel(r.ply, r.played)}`, tone: 'good' };
}

export interface OpeningStat {
  key: string;
  label: string;
  color: Side;
  /** Set when the opening is part of the Dojo repertoire. */
  openingId?: string;
  games: number;
  wins: number;
  draws: number;
  losses: number;
}

export function emptyStat(key: string, label: string, color: Side, openingId?: string): OpeningStat {
  return { key, label, color, openingId, games: 0, wins: 0, draws: 0, losses: 0 };
}

export function addResult(s: OpeningStat, r: GameResult) {
  s.games++;
  if (r === 'win') s.wins++;
  else if (r === 'draw') s.draws++;
  else s.losses++;
}

export const winRate = (s: Pick<OpeningStat, 'games' | 'wins'>) => (s.games ? s.wins / s.games : 0);
export const lossRate = (s: Pick<OpeningStat, 'games' | 'losses'>) => (s.games ? s.losses / s.games : 0);
export const scoreRate = (s: Pick<OpeningStat, 'games' | 'wins' | 'draws'>) => (s.games ? (s.wins + s.draws / 2) / s.games : 0);

/** Group games by repertoire opening (or chess.com opening family) and colour, most played first. */
export function openingStats(games: ImportedGame[]): OpeningStat[] {
  const groups = new Map<string, OpeningStat>();
  for (const g of games) {
    const rep = matchRepertoire(g.sans, g.myColor);
    const family = openingFamily(g.ecoName);
    const key = rep ? `rep:${rep.id}` : `eco:${g.myColor}:${family}`;
    let s = groups.get(key);
    if (!s) groups.set(key, (s = emptyStat(key, rep ? rep.name : family, g.myColor, rep?.id)));
    addResult(s, g.result);
  }
  return [...groups.values()].sort((a, b) => b.games - a.games || winRate(b) - winRate(a));
}

export type StatSort = 'games' | 'wins' | 'losses';

/** Order opening stats by games played, win % or loss %; percentage ties go to the more-played opening. */
export function sortStats(stats: OpeningStat[], by: StatSort): OpeningStat[] {
  const metric = by === 'wins' ? winRate : by === 'losses' ? lossRate : (s: OpeningStat) => s.games;
  return [...stats].sort((a, b) => metric(b) - metric(a) || b.games - a.games);
}

export interface MissingLine {
  key: string;
  color: Side;
  /** The shared first moves, e.g. "1. e4 g6 2. Bc4". */
  moves: string;
  /** chess.com’s name for the most recent game in the group. */
  name: string;
  games: number;
}

/** Games outside the repertoire, grouped by colour and first moves, most common first. */
export function missingOpenings(games: ImportedGame[], plies = 3): MissingLine[] {
  const groups = new Map<string, MissingLine>();
  for (const g of games) {
    if (matchRepertoire(g.sans, g.myColor)) continue;
    const first = g.sans.slice(0, plies);
    const key = `${g.myColor}:${first.join(' ')}`;
    let line = groups.get(key);
    if (!line) groups.set(key, (line = { key, color: g.myColor, moves: formatMoves(first), name: g.ecoName, games: 0 }));
    line.games++;
  }
  return [...groups.values()].sort((a, b) => b.games - a.games);
}

export type MoveLabel = 'good' | 'inaccuracy' | 'mistake' | 'blunder';

/** Lichess-style winning chances in [-1, 1] from White's point of view. */
export function winningChances(s: { cp: number | null; mate: number | null }): number {
  if (s.mate !== null) return s.mate > 0 ? 1 : s.mate < 0 ? -1 : 0;
  const cp = Math.max(-1000, Math.min(1000, s.cp ?? 0));
  return 2 / (1 + Math.exp(-0.00368208 * cp)) - 1;
}

/** Classify a move by how much it dropped the mover's winning chances. */
export function classifyMove(
  before: { cp: number | null; mate: number | null },
  after: { cp: number | null; mate: number | null },
  mover: 'w' | 'b',
): MoveLabel {
  const sign = mover === 'w' ? 1 : -1;
  const drop = sign * (winningChances(before) - winningChances(after));
  if (drop >= 0.3) return 'blunder';
  if (drop >= 0.2) return 'mistake';
  if (drop >= 0.1) return 'inaccuracy';
  return 'good';
}

/** The full grade of a move, chess.com style, from best to worst. */
export type MoveGrade = 'book' | 'brilliant' | 'great' | 'best' | 'good' | 'inaccuracy' | 'mistake' | 'miss' | 'blunder';

export const GRADES: MoveGrade[] = ['book', 'brilliant', 'great', 'best', 'good', 'inaccuracy', 'mistake', 'miss', 'blunder'];

let theory: Set<string> | null = null;
/** Every position + move played in the app's lessons and traps, for either side: the opening "book". */
function theoryMoves(openings: Opening[]): Set<string> {
  if (theory && openings === OPENINGS) return theory;
  const set = new Set<string>();
  for (const o of openings)
    for (const l of [...o.levels.flatMap((x) => x.lessons), ...(o.traps ?? [])])
      for (const p of parseLine(l.line)) set.add(`${positionKey(p.before)}|${p.san}`);
  if (openings === OPENINGS) theory = set;
  return set;
}

/**
 * How many moves from the start of the game are book moves: moves the lessons play (in any opening, for either
 * side) from that position. Book ends at the first move that isn't one, even if the game later transposes back.
 */
export function bookLength(sans: string[], openings: Opening[] = OPENINGS): number {
  const set = theoryMoves(openings);
  const c = new Chess();
  for (let i = 0; i < sans.length; i++) {
    let san: string;
    const before = c.fen();
    try {
      san = c.move(sans[i]).san;
    } catch {
      return i;
    }
    if (!set.has(`${positionKey(before)}|${san}`)) return i;
  }
  return sans.length;
}

/** A book move keeps the "book" grade unless the engine calls it a real error (lessons show some traps). */
export function withBook(grades: MoveGrade[], book: number): MoveGrade[] {
  return grades.map((g, i) => (i < book && g !== 'mistake' && g !== 'miss' && g !== 'blunder' ? 'book' : g));
}

type Score = { cp: number | null; mate: number | null };
export interface GradeInput {
  /** Position before the move. */
  fen: string;
  san: string;
  /** Engine score of the position before the move, with its best move (UCI) and, if known, the second-best line. */
  before: Score & { best: string | null; second?: Score | null };
  /** Engine score of the position after the move. */
  after: Score;
  /** The grade of the opponent's previous move, if any. */
  prev?: MoveGrade;
  /** The square the opponent's previous move went to (a recapture there is rarely "great", just obvious). */
  prevTo?: string;
}

const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

/** True when the move leaves the moved piece (knight or more) where the opponent can win it: a sacrifice. */
export function isSacrifice(fen: string, san: string): boolean {
  let m;
  const c = new Chess(fen);
  try {
    m = c.move(san);
  } catch {
    return false;
  }
  const piece = m.promotion ?? m.piece;
  const v = VALUE[piece];
  if (v < 3) return false;
  // Taking something worth as much is a trade, not a sacrifice.
  if (m.captured && VALUE[m.captured] >= v) return false;
  if (c.isCheckmate()) return false;
  const defended = c.attackers(m.to, m.color).length > 0;
  // A king can only take an undefended piece.
  const attackers = c.attackers(m.to, c.turn()).filter((sq) => !defended || c.get(sq)?.type !== 'k');
  if (!attackers.length) return false;
  const cheapest = Math.min(...attackers.map((sq) => VALUE[c.get(sq)!.type]));
  return !defended || cheapest < v;
}

/**
 * Grade a move by how much it changed the mover's winning chances, chess.com style:
 * - brilliant: a best (or as good) move that sacrifices a piece, when the game wasn't already won;
 * - great: the engine's move when it was the only good one (the next best was much worse);
 * - best / good: the engine's move, or close to it;
 * - miss: after the opponent's mistake, a move that let the chance go (without blundering the game away);
 * - inaccuracy / mistake / blunder: by how much the winning chances dropped.
 */
export function gradeMove({ fen, san, before, after, prev, prevTo }: GradeInput): MoveGrade {
  const mover = fen.split(' ')[1] === 'w' ? 'w' : 'b';
  const sign = mover === 'w' ? 1 : -1;
  const wcBefore = sign * winningChances(before);
  const wcAfter = sign * winningChances(after);
  const drop = wcBefore - wcAfter;
  let uci = '';
  let recapture = false;
  try {
    const m = new Chess(fen).move(san);
    uci = m.from + m.to + (m.promotion ?? '');
    recapture = !!m.captured && m.to === prevTo;
  } catch {
    // Unreadable move: grade by the score alone.
  }
  const isBest = !!before.best && uci === before.best;
  if (drop >= 0.1) {
    const punishable = prev === 'mistake' || prev === 'blunder';
    if (punishable && wcAfter > -0.2) return 'miss';
    return classifyMove(before, after, mover);
  }
  if (isBest || drop <= 0.02) {
    if (wcBefore < 0.8 && wcAfter > -0.3 && isSacrifice(fen, san)) return 'brilliant';
    if (isBest && before.second && !recapture) {
      const gap = wcBefore - sign * winningChances(before.second);
      if (gap >= 0.25 && wcAfter > -0.5 && wcBefore < 0.9) return 'great';
    }
    return 'best';
  }
  return 'good';
}
