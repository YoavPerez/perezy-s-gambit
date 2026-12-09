/**
 * Generates "Punish the slip" puzzles: positions from the lessons where the opponent leaves the line with a
 * natural-looking move (fine at a shallow search) that loses to one clear refutation (at a deep search, then
 * re-checked deeper for the ones kept).
 *
 *   npx vite-node scripts/gen-puzzles.ts [openingId ...]
 *
 * Needs native Stockfish at /usr/games/stockfish. Writes src/data/puzzles.ts (all openings) unless opening ids are
 * given, in which case it only prints what it found.
 */
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { OPENINGS } from '../src/data/openings';
import { parseLine } from '../src/logic/pgn';
import type { Puzzle } from '../src/data/schema';

const STOCKFISH = '/usr/games/stockfish';
const WORKERS = 7;
const SHALLOW = 6;
const DEEP = Number(process.env.DEEP ?? 14);
/** The puzzles that make the cut are checked again this deep; any that no longer qualify are dropped. */
const VERIFY = Number(process.env.VERIFY ?? 20);
/** Only the shallow search's top moves can be "natural"; at most this many get the deep check. */
const TOP = 6;
const CANDIDATES = 3;
/** A candidate slip must look within this many centipawns of the best move at the shallow depth. */
const NATURAL_CP = 80;
/** ...and swing the deep eval by at least this much for us, */
const SWING_CP = 200;
/** ...leave us at least this much better, */
const AFTER_CP = 150;
/** ...with only one good answer: the best reply beats the second by this much. */
const UNIQUE_CP = 150;
/** Positions where we're already winning this much aren't interesting. */
const ALREADY_WON_CP = 600;
const PER_OPENING = 12;
const MATE = 10_000;

interface Line {
  move: string;
  cp: number;
  pv: string[];
}

class Engine {
  private p = spawn(STOCKFISH, [], { stdio: ['pipe', 'pipe', 'ignore'] });
  private buf = '';
  private waiter: ((lines: string[]) => void) | null = null;
  private lines: string[] = [];
  constructor() {
    this.p.stdout.on('data', (d) => {
      this.buf += d;
      let i;
      while ((i = this.buf.indexOf('\n')) >= 0) {
        const line = this.buf.slice(0, i).trim();
        this.buf = this.buf.slice(i + 1);
        this.lines.push(line);
        if (line.startsWith('bestmove') && this.waiter) {
          const w = this.waiter;
          this.waiter = null;
          w(this.lines);
          this.lines = [];
        }
      }
    });
    this.send('setoption name Threads value 1');
    this.send('setoption name Hash value 64');
  }
  send(s: string) {
    this.p.stdin.write(s + '\n');
  }
  /** Every root move's score at `depth` (side to move's view), best first, for up to `multipv` moves. */
  analyse(fen: string, depth: number, multipv: number): Promise<Line[]> {
    return new Promise((resolve) => {
      this.lines = [];
      this.waiter = (out) => {
        const byPv = new Map<number, Line>();
        for (const l of out) {
          if (!l.startsWith('info') || !l.includes(` depth ${depth} `) || !l.includes(' pv ')) continue;
          const mpv = Number(/ multipv (\d+)/.exec(l)?.[1] ?? 1);
          const cpM = / score cp (-?\d+)/.exec(l);
          const mateM = / score mate (-?\d+)/.exec(l);
          const cp = cpM ? Number(cpM[1]) : mateM ? Math.sign(Number(mateM[1])) * (MATE - Math.abs(Number(mateM[1])) * 10) : 0;
          const pv = l.split(' pv ')[1].split(' ');
          byPv.set(mpv, { move: pv[0], cp, pv });
        }
        resolve([...byPv.values()].sort((a, b) => b.cp - a.cp));
      };
      this.send(`setoption name MultiPV value ${multipv}`);
      this.send(`position fen ${fen}`);
      this.send(`go depth ${depth}`);
    });
  }
  quit() {
    this.send('quit');
  }
}

/** UCI moves → SAN, from `fen`. */
function toSan(fen: string, uci: string[]): string[] {
  const c = new Chess(fen);
  const out: string[] = [];
  for (const m of uci) {
    try {
      out.push(c.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }).san);
    } catch {
      break;
    }
  }
  return out;
}

/**
 * True when the answer is a quiet piece move away from an attack the slip just made: saving a piece isn't punishing a slip.
 * Exported for scripts/filter-puzzles.ts.
 */
export function isEscape(moves: string[], answer: string): boolean {
  const c = new Chess();
  for (const m of moves.slice(0, -1)) c.move(m);
  const beforeSlip = new Chess(c.fen());
  c.move(moves[moves.length - 1]);
  const them = c.turn() === 'w' ? 'b' : 'w';
  const mv = new Chess(c.fen()).move(answer);
  // Pawn pushes that answer an attack usually hit back (e.g. e5 against a knight on f6), so they stay.
  if (mv.piece === 'p' || mv.captured || mv.san.includes('+') || mv.san.includes('#')) return false;
  return c.isAttacked(mv.from, them) && !beforeSlip.isAttacked(mv.from, them);
}

const key = (fen: string) => fen.split(' ').slice(0, 4).join(' ');

interface Spot {
  openingId: string;
  /** SAN moves from the start to the position (opponent to move). */
  path: string[];
  fen: string;
  /** Opponent moves that some lesson of this opening plays here. */
  book: Set<string>;
}

function spots(openingId: string): Spot[] {
  const o = OPENINGS.find((x) => x.id === openingId)!;
  const opp = o.side === 'white' ? 'b' : 'w';
  const byKey = new Map<string, Spot>();
  for (const lesson of o.levels.flatMap((l) => l.lessons)) {
    const plies = parseLine(lesson.line);
    plies.forEach((p, i) => {
      if (p.color !== opp || i < 2) return;
      const k = key(p.before);
      const s = byKey.get(k) ?? { openingId, path: plies.slice(0, i).map((x) => x.san), fen: p.before, book: new Set<string>() };
      s.book.add(p.san);
      byKey.set(k, s);
    });
  }
  return [...byKey.values()];
}

type Found = Puzzle & { openingId: string; baseline: number };

async function search(engine: Engine, s: Spot): Promise<Found[]> {
  const found: Found[] = [];
  const shallow = await engine.analyse(s.fen, SHALLOW, TOP);
  if (!shallow.length) return found;
  const best = shallow[0].cp;
  const baseline = -(await engine.analyse(s.fen, DEEP, 1))[0].cp; // our view, with best play
  if (baseline >= ALREADY_WON_CP) return found;
  const natural = shallow
    .filter((c) => c.cp >= best - NATURAL_CP)
    .map((c) => toSan(s.fen, [c.move])[0])
    .filter((san) => san && !s.book.has(san))
    .slice(0, CANDIDATES);
  for (const san of natural) {
    const c = new Chess(s.fen);
    c.move(san);
    const after = c.fen();
    const deep = await engine.analyse(after, DEEP, 2);
    if (deep.length < 2) continue;
    const [r1, r2] = deep;
    if (r1.cp - baseline < SWING_CP || r1.cp < AFTER_CP || r1.cp - r2.cp < UNIQUE_CP) continue;
    const pv = toSan(after, r1.pv.slice(0, 5));
    found.push({
      id: '',
      openingId: s.openingId,
      baseline,
      moves: [...s.path, san].join(' '),
      slip: san,
      book: [...s.book][0],
      answer: pv[0],
      pv,
      swing: Math.min(MATE, r1.cp) - baseline,
      eval: r1.cp,
    });
  }
  return found;
}

async function main() {
  const only = process.argv.slice(2);
  const ids = only.length ? only : OPENINGS.map((o) => o.id);
  const jobs = ids.flatMap(spots);
  console.error(`${ids.length} openings, ${jobs.length} positions`);
  const results: Found[] = [];
  let done = 0;
  const t0 = Date.now();
  await Promise.all(
    Array.from({ length: WORKERS }, async () => {
      const engine = new Engine();
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        results.push(...(await search(engine, job)));
        if (++done % 5 === 0) console.error(`  ${done} positions, ${results.length} puzzles, ${Math.round((Date.now() - t0) / 1000)} s`);
      }
      engine.quit();
    }),
  );

  // Shortlist per opening (a few spare for ones the deeper check drops), then verify deeper.
  const shortlist: Found[] = [];
  for (const id of ids) {
    const seen = new Set<string>();
    shortlist.push(
      ...results
        .filter((p) => p.openingId === id)
        .sort((a, b) => b.swing - a.swing)
        .filter((p) => !seen.has(p.moves) && !!seen.add(p.moves))
        .slice(0, PER_OPENING + 6),
    );
  }
  console.error(`verifying ${shortlist.length} puzzles at depth ${VERIFY}`);
  const verified: Found[] = [];
  const queue = [...shortlist];
  await Promise.all(
    Array.from({ length: WORKERS }, async () => {
      const engine = new Engine();
      for (let p = queue.shift(); p; p = queue.shift()) {
        const c = new Chess();
        for (const m of p.moves.split(' ')) c.move(m);
        const after = c.fen();
        const [r1, r2] = await engine.analyse(after, VERIFY, 2);
        if (!r1 || !r2) continue;
        if (r1.cp - p.baseline < SWING_CP || r1.cp < AFTER_CP || r1.cp - r2.cp < UNIQUE_CP) continue;
        const pv = toSan(after, r1.pv.slice(0, 5));
        if (pv[0] !== p.answer || isEscape(p.moves.split(' '), p.answer)) continue;
        verified.push({ ...p, pv, eval: r1.cp, swing: Math.min(MATE, r1.cp) - p.baseline });
      }
      engine.quit();
    }),
  );

  const byOpening: Record<string, Puzzle[]> = {};
  for (const id of ids) {
    byOpening[id] = verified
      .filter((p) => p.openingId === id)
      .sort((a, b) => b.swing - a.swing)
      .slice(0, PER_OPENING)
      .map(({ openingId: _o, baseline: _b, ...p }, i) => ({ ...p, id: `pz-${id}-${i + 1}` }));
    if (!byOpening[id].length) delete byOpening[id];
  }
  if (only.length) {
    console.log(JSON.stringify(byOpening, null, 1));
    return;
  }
  const out = `// Generated by scripts/gen-puzzles.ts with Stockfish (depth ${SHALLOW} for "natural", ${DEEP} to check). Do not edit by hand.
import type { Puzzle } from './schema';

export const PUZZLES: Record<string, Puzzle[]> = ${JSON.stringify(byOpening, null, 1)};
`;
  writeFileSync('src/data/puzzles.ts', out);
  console.error(`wrote ${Object.values(byOpening).flat().length} puzzles for ${Object.keys(byOpening).length} openings`);
}

if (process.argv[1]?.includes('gen-puzzles')) main();
