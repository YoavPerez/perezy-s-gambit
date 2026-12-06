import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { bookLength, gradeMove, isSacrifice, withBook } from '../logic/gameReview';

const fenAfter = (sans: string) => {
  const c = new Chess();
  for (const s of sans.split(' ')) c.move(s);
  return c.fen();
};
// Légal's trap: 5.Nxe5! leaves the knight (and the queen) to be taken.
const LEGAL = fenAfter('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6');
const START = new Chess().fen();
const s = (cp: number, best: string | null = null, second: number | null = null) => ({
  cp,
  mate: null,
  best,
  second: second === null ? null : { cp: second, mate: null },
});

describe('isSacrifice', () => {
  it('spots a piece left where it can be taken', () => {
    expect(isSacrifice(LEGAL, 'Nxe5')).toBe(true);
    // Bxf7+: only the king can take, and nothing defends the bishop.
    expect(isSacrifice(fenAfter('e4 e5 Nf3 Nc6 Bc4 d6'), 'Bxf7+')).toBe(true);
  });
  it('ignores pawn moves, safe squares and even trades', () => {
    expect(isSacrifice(START, 'e4')).toBe(false);
    expect(isSacrifice(START, 'Nf3')).toBe(false);
    // Bxc6: takes a knight with a bishop, a trade.
    expect(isSacrifice(fenAfter('e4 e5 Nf3 Nc6 Bb5 a6'), 'Bxc6')).toBe(false);
    expect(isSacrifice(START, 'Ke2')).toBe(false); // illegal
  });
});

describe('gradeMove', () => {
  it('grades the engine move as best, and a near one as good', () => {
    expect(gradeMove({ fen: START, san: 'e4', before: s(30, 'e2e4'), after: s(30) })).toBe('best');
    expect(gradeMove({ fen: START, san: 'd4', before: s(30, 'e2e4'), after: s(25) })).toBe('best');
    expect(gradeMove({ fen: START, san: 'Nc3', before: s(30, 'e2e4'), after: s(-10) })).toBe('good');
  });
  it('grades a sound sacrifice as brilliant', () => {
    expect(gradeMove({ fen: LEGAL, san: 'Nxe5', before: s(80, 'f3e5'), after: s(90) })).toBe('brilliant');
  });
  it('grades the only good move as great', () => {
    expect(gradeMove({ fen: START, san: 'e4', before: s(30, 'e2e4', -300), after: s(30) })).toBe('great');
    expect(gradeMove({ fen: START, san: 'e4', before: s(30, 'e2e4', 0), after: s(30) })).toBe('best');
  });
  it('grades errors by the drop, and a failure to punish as a miss', () => {
    const black = fenAfter('e4');
    expect(gradeMove({ fen: black, san: 'a5', before: s(30, 'e7e5'), after: s(120) })).toBe('inaccuracy');
    expect(gradeMove({ fen: black, san: 'f6', before: s(30, 'e7e5'), after: s(160) })).toBe('mistake');
    expect(gradeMove({ fen: black, san: 'g5', before: s(30, 'e7e5'), after: s(600) })).toBe('blunder');
    // White just blundered (Black was winning); Black's move lets most of it go but isn't losing.
    expect(gradeMove({ fen: black, san: 'a6', before: s(-500, 'e7e5'), after: s(-60), prev: 'blunder' })).toBe('miss');
    // ...but throwing the game away entirely is still a blunder.
    expect(gradeMove({ fen: black, san: 'a6', before: s(-500, 'e7e5'), after: s(500), prev: 'blunder' })).toBe('blunder');
  });
});

describe('book moves', () => {
  it('counts the moves from the start that the lessons play', () => {
    expect(bookLength('e4 e5 Nf3 Nc6 c3'.split(' '))).toBe(5); // Ponziani
    expect(bookLength('e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#'.split(' '))).toBeLessThan(5);
    expect(bookLength('a4 h5 a5'.split(' '))).toBe(0);
    expect(bookLength([])).toBe(0);
  });
  it('keeps real errors visible inside the book', () => {
    expect(withBook(['best', 'good', 'inaccuracy', 'blunder', 'best'], 4)).toEqual(['book', 'book', 'book', 'blunder', 'best']);
  });
});
