import { beforeEach, describe, expect, it } from 'vitest';
import { levelDrillCleared } from '../logic/drill';
import { tierUnlocked } from '../logic/scoring';
import { levelCleared, quizKey, useProgress } from '../store/progress';

const key = quizKey('london', 'beginner');
const unlockedIntermediate = () =>
  tierUnlocked('intermediate', (t) => levelCleared(useProgress.getState().quizzes[quizKey('london', t)]));

beforeEach(() => useProgress.setState({ quizzes: {} }));

describe('level drill', () => {
  it('is cleared only when every line of the level was played', () => {
    expect(levelDrillCleared(3, 4)).toBe(false);
    expect(levelDrillCleared(4, 4)).toBe(true);
    expect(levelDrillCleared(0, 0)).toBe(false);
  });

  it('a passed quiz alone no longer unlocks the next level; the drill does', () => {
    const s = useProgress.getState();
    s.recordQuiz('london', 'beginner', 0.5);
    expect(useProgress.getState().quizzes[key].drilled).toBeUndefined();
    expect(unlockedIntermediate()).toBe(false);
    s.recordQuiz('london', 'beginner', 0.9);
    expect(useProgress.getState().quizzes[key].drilled).toBe(false);
    expect(unlockedIntermediate()).toBe(false);
    s.recordLevelDrill('london', 'beginner');
    expect(unlockedIntermediate()).toBe(true);
    // Retaking the quiz later doesn't lock the level again.
    s.recordQuiz('london', 'beginner', 0.2);
    expect(useProgress.getState().quizzes[key].drilled).toBe(true);
    expect(unlockedIntermediate()).toBe(true);
  });

  it('keeps levels passed before drills existed unlocked', () => {
    useProgress.setState({ quizzes: { [key]: { best: 0.8, stars: 1, passed: true, attempts: 1 } } });
    expect(unlockedIntermediate()).toBe(true);
    useProgress.getState().recordQuiz('london', 'beginner', 1);
    expect(useProgress.getState().quizzes[key].drilled).toBeUndefined();
    expect(unlockedIntermediate()).toBe(true);
  });

  it('a drill before passing the quiz changes nothing', () => {
    useProgress.getState().recordLevelDrill('london', 'beginner');
    expect(useProgress.getState().quizzes[key]).toBeUndefined();
  });
});
