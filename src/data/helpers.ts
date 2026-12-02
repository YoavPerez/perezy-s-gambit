import type { ChoiceKind, ChoiceQuestion, MoveQuestion } from './schema';

/** "Find the move" question. */
export function mv(moves: string, prompt: string, answers: string | string[], explanation: string): MoveQuestion {
  return { type: 'move', moves, prompt, answers: Array.isArray(answers) ? answers : [answers], explanation };
}

/** Multiple-choice question about a position. */
export function ch(kind: ChoiceKind, moves: string, prompt: string, options: string[], answer: number, explanation: string): ChoiceQuestion {
  return { type: 'choice', kind, moves, prompt, options, answer, explanation };
}
