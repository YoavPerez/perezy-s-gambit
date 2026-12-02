import { type MoveLabel, classifyMove, winningChances } from './gameReview';

export type Phase = 'opening' | 'middlegame' | 'endgame';
export const PHASES: Phase[] = ['opening', 'middlegame', 'endgame'];
export const PHASE_LABEL: Record<Phase, string> = { opening: 'Opening', middlegame: 'Middlegame', endgame: 'Endgame' };

type Score = { cp: number | null; mate: number | null };

/** Knights, bishops, rooks and queens on the board, both sides together. */
function majorsAndMinors(board: string) {
  return (board.match(/[nbrqNBRQ]/g) ?? []).length;
}

/** Fewer than four pieces left on either side's back rank: the pieces have come out. */
function backRankSparse(board: string) {
  const ranks = board.split('/');
  const count = (rank: string, re: RegExp) => (rank.match(re) ?? []).length;
  return count(ranks[7], /[A-Z]/g) < 4 || count(ranks[0], /[a-z]/g) < 4;
}

/**
 * Position indexes (0 = start) where the middlegame and the endgame begin, in the spirit of lichess's divider:
 * the opening ends once development is done (or pieces start coming off, or by move 15); the endgame starts
 * when at most six pieces are left, or eight with the queens gone.
 */
export function phaseBoundaries(fens: string[]): { middle: number; end: number } {
  let middle = fens.length;
  let end = fens.length;
  fens.forEach((fen, i) => {
    const board = fen.split(' ')[0];
    const pieces = majorsAndMinors(board);
    const queens = (board.match(/[qQ]/g) ?? []).length;
    if (middle === fens.length && (pieces <= 10 || backRankSparse(board) || i >= 30)) middle = i;
    if (end === fens.length && (pieces <= 6 || (queens === 0 && pieces <= 8))) end = i;
  });
  return { middle: Math.min(middle, end), end };
}

/** Which phase the move from position `ply` belongs to. */
export function phaseOf(ply: number, b: { middle: number; end: number }): Phase {
  return ply < b.middle ? 'opening' : ply < b.end ? 'middlegame' : 'endgame';
}

/** Lichess-style accuracy (0–100) of one move, from the mover's winning chances before and after it. */
export function moveAccuracy(before: Score, after: Score, mover: 'w' | 'b'): number {
  const sign = mover === 'w' ? 1 : -1;
  const winBefore = 50 + 50 * sign * winningChances(before);
  const winAfter = 50 + 50 * sign * winningChances(after);
  const loss = Math.max(0, winBefore - winAfter);
  return Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669));
}

export interface PhaseScore {
  phase: Phase;
  /** Average accuracy of the player's moves in this phase; null if the game never got there. */
  score: number | null;
  moves: number;
  inaccuracies: number;
  mistakes: number;
  blunders: number;
  /** Ply (move index) of the player's worst move in the phase. */
  worst: number | null;
  /** First position of the phase, for jumping to it. */
  start: number;
}

export interface GameReport {
  boundaries: { middle: number; end: number };
  overall: number | null;
  phases: PhaseScore[];
}

/** Score one side's play phase by phase. `evals` has one entry per position (start included), White's view. */
export function gameReport(fens: string[], evals: Score[], color: 'w' | 'b'): GameReport {
  const boundaries = phaseBoundaries(fens);
  const starts: Record<Phase, number> = { opening: 0, middlegame: boundaries.middle, endgame: boundaries.end };
  const phases = PHASES.map(
    (phase): PhaseScore & { total: number; worstAcc: number } => ({
      phase,
      score: null,
      moves: 0,
      inaccuracies: 0,
      mistakes: 0,
      blunders: 0,
      worst: null,
      start: starts[phase],
      total: 0,
      worstAcc: 101,
    }),
  );
  let all = 0;
  let n = 0;
  for (let ply = color === 'w' ? 0 : 1; ply + 1 < evals.length; ply += 2) {
    const p = phases[PHASES.indexOf(phaseOf(ply, boundaries))];
    const acc = moveAccuracy(evals[ply], evals[ply + 1], color);
    const label: MoveLabel = classifyMove(evals[ply], evals[ply + 1], color);
    p.moves++;
    p.total += acc;
    if (label === 'inaccuracy') p.inaccuracies++;
    if (label === 'mistake') p.mistakes++;
    if (label === 'blunder') p.blunders++;
    if (acc < p.worstAcc) {
      p.worstAcc = acc;
      p.worst = ply;
    }
    all += acc;
    n++;
  }
  return {
    boundaries,
    overall: n ? all / n : null,
    phases: phases.map(({ total, worstAcc: _w, ...p }) => ({ ...p, score: p.moves ? total / p.moves : null })),
  };
}

export function grade(score: number): { label: string; tone: 'great' | 'good' | 'ok' | 'bad' } {
  if (score >= 90) return { label: 'Excellent', tone: 'great' };
  if (score >= 80) return { label: 'Good', tone: 'good' };
  if (score >= 65) return { label: 'Okay', tone: 'ok' };
  if (score >= 50) return { label: 'Shaky', tone: 'bad' };
  return { label: 'Rough', tone: 'bad' };
}

/** One sentence of advice for the player's weakest phase. */
export function phaseAdvice(p: PhaseScore): string {
  const errors = p.mistakes + p.blunders;
  if (p.phase === 'opening') {
    return errors
      ? 'You lost ground early. Replay the opening lessons for this line and use Explore mode to see why the book moves work.'
      : 'Small slips in the opening — check that you develop every piece and castle before starting operations.';
  }
  if (p.phase === 'middlegame') {
    return p.blunders
      ? 'The middlegame blunders cost the most. Before each move, ask: what does my opponent threaten, and is every piece protected?'
      : 'Look for a clear plan: improve your worst piece, target a weakness, and calculate captures and checks first.';
  }
  return p.blunders
    ? 'Endgame blunders are expensive. Activate your king, push passed pawns, and count tempi before trading down.'
    : 'Endgames reward precision: centralise the king, keep rooks active and trade pieces (not pawns) when ahead.';
}
