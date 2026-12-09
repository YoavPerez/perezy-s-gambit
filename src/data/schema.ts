export type Side = 'white' | 'black';
export type Tier = 'beginner' | 'intermediate' | 'advanced' | 'pro';

export const TIERS: Tier[] = ['beginner', 'intermediate', 'advanced', 'pro'];
export const TIER_LABEL: Record<Tier, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  pro: 'Pro',
};

/**
 * A lesson line is written PGN-style: SAN moves from the initial position,
 * with optional {comments} after a move. Inside a comment, [[e2e4]] draws an arrow
 * and ((d5)) highlights a square; both markers are stripped from the shown text.
 */
export interface Lesson {
  id: string;
  title: string;
  intro: string;
  line: string;
  /** Takeaway shown when the lesson is finished. */
  summary?: string;
}

interface QuestionBase {
  /** SAN moves from the initial position that set up the quiz position. */
  moves: string;
  prompt: string;
  explanation: string;
}

export interface MoveQuestion extends QuestionBase {
  type: 'move';
  /** Accepted SAN answers; the first is the main one. */
  answers: string[];
}

export type ChoiceKind = 'idea' | 'name' | 'mistake' | 'evaluate' | 'plan';

export interface ChoiceQuestion extends QuestionBase {
  type: 'choice';
  kind: ChoiceKind;
  options: string[];
  answer: number;
}

export type Question = MoveQuestion | ChoiceQuestion;

/**
 * A trap line. 'punish': the opponent makes a natural-looking mistake and you win material or mate.
 * 'avoid': the opponent sets a trap for you; the line plays the safe move and the notes show what goes wrong.
 */
export interface Trap extends Lesson {
  kind: 'punish' | 'avoid';
}

/** "Punish the slip": the opponent leaves the line with a natural-looking move that loses to one clear answer. */
export interface Puzzle {
  id: string;
  /** SAN moves from the start, ending with the opponent's slip. */
  moves: string;
  /** The opponent's slip (the last of `moves`). */
  slip: string;
  /** The move the lessons expect from the opponent here. */
  book: string;
  /** The punishing move. */
  answer: string;
  /** Stockfish's line from the answer on (SAN, answer first). */
  pv: string[];
  /** How many centipawns the slip throws away, from our side's view. */
  swing: number;
  /** Stockfish's eval after the slip, from our side's view (centipawns; ±10000 is mate). */
  eval: number;
}

export interface Level {
  tier: Tier;
  lessons: Lesson[];
  quiz: Question[];
}

export interface Opening {
  id: string;
  name: string;
  side: Side;
  /** Grouping shown on the home screen, e.g. "vs 1.e4". */
  group: string;
  eco: string;
  /** The defining moves, shown on the card thumbnail. */
  moves: string;
  summary: string;
  ideas: string[];
  difficulty: 1 | 2 | 3;
  levels: Level[];
  /** Famous traps in this opening, outside the tiered course. */
  traps?: Trap[];
}
