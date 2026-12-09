import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { PUZZLES } from '../data/puzzles';
import { findOpening } from '../data/openings';
import { ROUND, buildPuzzleRound, formatEval, puzzleItem } from '../logic/puzzles';
import type { Puzzle } from '../data/schema';

const sample: Puzzle = {
  id: 'pz-x-1',
  moves: 'e4 e5 Nf3 f6',
  slip: 'f6',
  book: 'Nc6',
  answer: 'Nxe5',
  pv: ['Nxe5', 'fxe5', 'Qh5+'],
  swing: 300,
  eval: 250,
};

describe('puzzles', () => {
  it('turns a puzzle into a move question', () => {
    const q = puzzleItem(sample);
    expect(q).toMatchObject({ type: 'move', puzzle: true, moves: sample.moves, answers: ['Nxe5'] });
    expect(q.prompt).toContain('f6');
    expect(q.explanation).toContain('3. Nxe5 fxe5 4. Qh5+'); // the engine line, numbered from the puzzle position
    expect(q.explanation).toContain('+2.5');
  });
  it('formats evals and mates', () => {
    expect(formatEval(250)).toBe('+2.5');
    expect(formatEval(9980)).toBe('a forced mate');
  });

  it('every generated puzzle is legal, ends with the slip and has the punishing answer', () => {
    for (const [openingId, list] of Object.entries(PUZZLES)) {
      const opening = findOpening(openingId);
      expect(opening, openingId).toBeTruthy();
      const ids = new Set<string>();
      for (const p of list) {
        expect(ids.has(p.id), p.id).toBe(false);
        ids.add(p.id);
        const c = new Chess();
        for (const m of p.moves.split(' ')) c.move(m);
        expect(c.history()[c.history().length - 1], p.id).toBe(p.slip);
        // The player solves it, so it's their side to move.
        expect(c.turn(), p.id).toBe(opening!.side === 'white' ? 'w' : 'b');
        expect(p.slip, p.id).not.toBe(p.book);
        expect(p.pv[0], p.id).toBe(p.answer);
        for (const m of p.pv) c.move(m); // the whole engine line replays legally
        expect(p.swing, p.id).toBeGreaterThanOrEqual(200);
      }
      const round = buildPuzzleRound(openingId);
      expect(round.length).toBe(Math.min(ROUND, list.length));
    }
  });
});
