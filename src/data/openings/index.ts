import type { Lesson, Level, Opening } from '../schema';
import { TRAPS } from '../traps';
import type { LessonProgress, QuizProgress } from '../../store/progress';
import { quizKey } from '../../store/progress';
import italian from './italian';
import ruyLopez from './ruyLopez';
import queensGambit from './queensGambit';
import london from './london';
import english from './english';
import kia from './kia';
import sicilian from './sicilian';
import french from './french';
import caroKann from './caroKann';
import openGames from './openGames';
import qgd from './qgd';
import kingsIndian from './kingsIndian';
import slav from './slav';
import scotch from './scotch';
import ponziani from './ponziani';
import vienna from './vienna';
import kingsGambit from './kingsGambit';
import catalan from './catalan';
import smithMorra from './smithMorra';
import scandinavian from './scandinavian';
import pirc from './pirc';
import nimzoIndian from './nimzoIndian';
import grunfeld from './grunfeld';
import dutch from './dutch';
import vsEnglund from './vsEnglund';
import vsIndian from './vsIndian';
import vsOldBenoni from './vsOldBenoni';
import vsModern from './vsModern';
import vsQueensPawn from './vsQueensPawn';
import vsEnglish from './vsEnglish';
import modern from './modern';
import vsDutch from './vsDutch';
import vsFlank from './vsFlank';

export const OPENINGS: Opening[] = [
  italian,
  ruyLopez,
  queensGambit,
  london,
  english,
  kia,
  sicilian,
  french,
  caroKann,
  openGames,
  qgd,
  kingsIndian,
  slav,
  scotch,
  ponziani,
  vienna,
  kingsGambit,
  catalan,
  smithMorra,
  scandinavian,
  pirc,
  nimzoIndian,
  grunfeld,
  dutch,
  vsEnglund,
  vsIndian,
  vsOldBenoni,
  vsModern,
  vsQueensPawn,
  vsEnglish,
  modern,
  vsDutch,
  vsFlank,
];

for (const o of OPENINGS) o.traps = TRAPS[o.id] ?? [];

export function findOpening(id: string): Opening | undefined {
  return OPENINGS.find((o) => o.id === id);
}

/** A lesson with where it lives: a tier of the course, or (with no level) the opening's trap collection. */
export interface FoundLesson {
  opening: Opening;
  level: Level | null;
  lesson: Lesson;
  /** The lessons it belongs with, in order. */
  siblings: Lesson[];
  next?: Lesson;
}

export function findLesson(lessonId: string): FoundLesson | null {
  for (const opening of OPENINGS) {
    for (const level of opening.levels) {
      const i = level.lessons.findIndex((l) => l.id === lessonId);
      if (i >= 0) return { opening, level, lesson: level.lessons[i], siblings: level.lessons, next: level.lessons[i + 1] };
    }
    const traps = opening.traps ?? [];
    const i = traps.findIndex((t) => t.id === lessonId);
    if (i >= 0) return { opening, level: null, lesson: traps[i], siblings: traps, next: traps[i + 1] };
  }
  return null;
}

/** Overall completion: lesson stars and checkpoint passes, weighted equally per item. */
export function openingProgress(opening: Opening, lessons: Record<string, LessonProgress>, quizzes: Record<string, QuizProgress>) {
  let got = 0;
  let max = 0;
  let stars = 0;
  for (const level of opening.levels) {
    for (const l of level.lessons) {
      const s = lessons[l.id]?.stars ?? 0;
      got += s;
      stars += s;
      max += 3;
    }
    const q = quizzes[quizKey(opening.id, level.tier)];
    got += q?.stars ?? 0;
    stars += q?.stars ?? 0;
    max += 3;
  }
  return { ratio: max ? got / max : 0, stars };
}
