import { PUZZLES } from '../data/puzzles';
import type { Puzzle } from '../data/schema';
import { formatMoves } from './pgn';
import { type QuizItem, shuffle } from './quiz';

/** Puzzles per round. */
export const ROUND = 10;

export function puzzlesFor(openingId: string): Puzzle[] {
  return PUZZLES[openingId] ?? [];
}

/** "+2.4" or "mate" from centipawns (our side's view). */
export function formatEval(cp: number): string {
  if (Math.abs(cp) >= 9000) return cp > 0 ? 'a forced mate' : 'mate against you';
  return `${cp > 0 ? '+' : ''}${(cp / 100).toFixed(1)}`;
}

export function puzzleItem(p: Puzzle): QuizItem {
  const ply = p.moves.split(' ').length;
  return {
    type: 'move',
    puzzle: true,
    moves: p.moves,
    prompt: `Your opponent left the line with ${p.slip} (the book move is ${p.book}). Punish it!`,
    answers: [p.answer],
    explanation: `${p.answer}! Stockfish's line: ${formatMoves(p.pv, ply)}, and you're ${formatEval(p.eval)}. ${p.slip} looks natural, but it lets this through.`,
  };
}

/** A round of "Punish the slip": up to ROUND of the opening's puzzles, shuffled. */
export function buildPuzzleRound(openingId: string, rand = Math.random): QuizItem[] {
  return shuffle(puzzlesFor(openingId), rand).slice(0, ROUND).map(puzzleItem);
}
