import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { gameReport, moveAccuracy, phaseBoundaries, phaseOf } from '../logic/phases';
import { explainMove, nextMoveThreat } from '../logic/explain';
import { fenAfter } from '../logic/pgn';

function fensOf(moves: string[]) {
  const c = new Chess();
  return [c.fen(), ...moves.map((m) => (c.move(m), c.fen()))];
}

describe('game phases', () => {
  it('keeps the first moves in the opening', () => {
    const fens = fensOf(['e4', 'e5', 'Nf3', 'Nc6']);
    const b = phaseBoundaries(fens);
    expect(phaseOf(0, b)).toBe('opening');
    expect(phaseOf(3, b)).toBe('opening');
  });

  it('detects an endgame once most pieces are gone', () => {
    const fens = [new Chess().fen(), '4k3/8/8/8/8/8/4P3/R3K3 w - - 0 40'];
    expect(phaseBoundaries(fens)).toEqual({ middle: 1, end: 1 });
  });

  it('starts the middlegame by move 15 at the latest', () => {
    const shuffle = ['Nf3', 'Nf6', 'Ng1', 'Ng8'];
    const moves = Array.from({ length: 40 }, (_, i) => shuffle[i % 4]);
    expect(phaseBoundaries(fensOf(moves)).middle).toBe(30);
  });
});

describe('move accuracy', () => {
  it('is ~100 for a move that keeps the eval and lower for a blunder', () => {
    const even = { cp: 20, mate: null };
    expect(moveAccuracy(even, even, 'w')).toBeGreaterThan(99);
    expect(moveAccuracy(even, { cp: -500, mate: null }, 'w')).toBeLessThan(20);
    // Black blundering is a rise in White's eval.
    expect(moveAccuracy(even, { cp: 500, mate: null }, 'b')).toBeLessThan(20);
  });

  it('scores each player per phase and counts their errors', () => {
    const fens = fensOf(['e4', 'e5', 'Qh5', 'Ke7']);
    const evals = [
      { cp: 30, mate: null },
      { cp: 30, mate: null },
      { cp: 20, mate: null },
      { cp: 10, mate: null },
      { cp: 900, mate: null },
    ];
    const black = gameReport(fens, evals, 'b');
    expect(black.phases[0].moves).toBe(2);
    expect(black.phases[0].blunders).toBe(1);
    expect(black.phases[0].worst).toBe(3);
    expect(black.phases[1].score).toBeNull();
    const white = gameReport(fens, evals, 'w');
    expect(white.overall!).toBeGreaterThan(90);
  });
});

describe('threats in move explanations', () => {
  it('spots a mate threat', () => {
    expect(explainMove(fenAfter('1. e4 e5 2. Bc4 Nc6'), 'Qh5')).toContain('Threatens mate with Qxf7#.');
  });

  it('finds a capture that wins material', () => {
    const t = nextMoveThreat(fenAfter('1. e4 e5 2. Nf3 Nf6 3. Nc3 Bc5'), 'w');
    expect(t?.san).toBe('Nxe5');
  });
});
