import type { Level, Opening, Question } from '../data/schema';
import { parseLine } from './pgn';

/** `auto`: a line-recall question made from a lesson; `puzzle`: a "Punish the slip" puzzle. */
export type QuizItem = Question & { auto?: boolean; puzzle?: boolean };

export function shuffle<T>(arr: T[], rand = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * "Recall the line" questions sampled from the tier's lessons: a position from a lesson
 * where the player is to move, and the lesson's move is the answer.
 */
export function autoMoveQuestions(opening: Opening, level: Level, count: number, rand = Math.random): QuizItem[] {
  const myColor = opening.side === 'white' ? 'w' : 'b';
  const pool: QuizItem[] = [];
  for (const lesson of level.lessons) {
    const plies = parseLine(lesson.line);
    plies.forEach((p, i) => {
      if (p.color !== myColor || i < 3) return;
      pool.push({
        type: 'move',
        auto: true,
        moves: plies.slice(0, i).map((x) => x.san).join(' '),
        prompt: `Line recall — "${lesson.title}". Play the book move.`,
        answers: [p.san],
        explanation: p.note ?? `${p.san} is the main line move here.`,
      });
    });
  }
  return shuffle(pool, rand).slice(0, count);
}

/** Shuffle a choice question's options, keeping track of the right answer. */
export function shuffleChoices(q: QuizItem, rand = Math.random): QuizItem {
  if (q.type !== 'choice') return q;
  const order = shuffle(q.options.map((_, i) => i), rand);
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

/** Checkpoint quiz: hand-written questions plus a few line-recall questions, shuffled. */
export function buildCheckpoint(opening: Opening, level: Level, rand = Math.random): QuizItem[] {
  const written = level.quiz.map((q) => shuffleChoices(q, rand));
  const auto = autoMoveQuestions(opening, level, 3, rand);
  return shuffle([...written, ...auto], rand);
}

/** A final exam mixing every tier's questions. */
export function buildExam(opening: Opening, rand = Math.random): QuizItem[] {
  const all = opening.levels.flatMap((l) => [...l.quiz.map((q) => shuffleChoices(q, rand)), ...autoMoveQuestions(opening, l, 2, rand)]);
  return shuffle(all, rand).slice(0, 15);
}
