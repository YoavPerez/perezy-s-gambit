import { describe, expect, it } from 'vitest';
import { parseLine, formatMoves } from '../logic/pgn';
import { lessonStars, levelFromXp, quizStars, nextStreak, liveStreak, dayKey } from '../logic/scoring';
import { gradeFromMistakes, newCard, review } from '../logic/srs';

describe('pgn', () => {
  it('parses moves, comments, arrows and highlights', () => {
    const p = parseLine('1. e4 {Centre! [[d2d4]] ((e5))} e5 2. Nf3');
    expect(p.map((x) => x.san)).toEqual(['e4', 'e5', 'Nf3']);
    expect(p[0].note).toBe('Centre! e5');
    expect(p[0].arrows).toEqual([['d2', 'd4']]);
    expect(p[0].highlights).toEqual(['e5']);
  });
  it('rejects illegal moves', () => {
    expect(() => parseLine('e4 e4')).toThrow(/Illegal/);
  });
  it('formats move numbers', () => {
    expect(formatMoves(['e4', 'e5', 'Nf3'])).toBe('1. e4 e5 2. Nf3');
  });
});

describe('scoring', () => {
  it('awards lesson stars by mode', () => {
    expect(lessonStars([], undefined)).toBe(0);
    expect(lessonStars(['learn'], undefined)).toBe(1);
    expect(lessonStars(['learn', 'practice'], undefined)).toBe(2);
    expect(lessonStars(['recall'], 3)).toBe(2);
    expect(lessonStars(['recall'], 1)).toBe(3);
  });
  it('awards quiz stars', () => {
    expect(quizStars(0.5)).toBe(0);
    expect(quizStars(0.7)).toBe(1);
    expect(quizStars(0.9)).toBe(2);
    expect(quizStars(1)).toBe(3);
  });
  it('computes levels', () => {
    expect(levelFromXp(0).level).toBe(1);
    expect(levelFromXp(100).level).toBe(2);
    expect(levelFromXp(299).level).toBe(2);
    expect(levelFromXp(300).level).toBe(3);
  });
  it('tracks streaks', () => {
    const today = dayKey();
    const y = new Date();
    y.setDate(y.getDate() - 1);
    expect(nextStreak({ count: 4, lastDay: dayKey(y) }).count).toBe(5);
    expect(nextStreak({ count: 4, lastDay: today }).count).toBe(4);
    expect(nextStreak({ count: 4, lastDay: '2000-01-01' }).count).toBe(1);
    // Across a month and a year boundary.
    expect(nextStreak({ count: 4, lastDay: '2026-02-28' }, '2026-03-01').count).toBe(5);
    expect(nextStreak({ count: 4, lastDay: '2026-12-31' }, '2027-01-01').count).toBe(5);
  });
  it('shows a missed streak as 0 until the next practice', () => {
    expect(liveStreak({ count: 12, lastDay: '2026-12-09' }, '2026-12-09')).toBe(12);
    expect(liveStreak({ count: 12, lastDay: '2026-12-08' }, '2026-12-09')).toBe(12);
    expect(liveStreak({ count: 12, lastDay: '2026-12-05' }, '2026-12-09')).toBe(0);
    expect(liveStreak({ count: 0, lastDay: null }, '2026-12-09')).toBe(0);
  });
});

describe('srs', () => {
  it('grows intervals on success and resets on failure', () => {
    let c = newCard(0);
    c = review(c, gradeFromMistakes(0), 0);
    expect(c.interval).toBe(1);
    c = review(c, 5, 0);
    expect(c.interval).toBe(3);
    c = review(c, 5, 0);
    expect(c.interval).toBeGreaterThan(3);
    c = review(c, gradeFromMistakes(5), 0);
    expect(c.reps).toBe(0);
  });
});

describe('quiz', () => {
  it('shuffles choice options but keeps the correct answer', async () => {
    const { shuffleChoices } = await import('../logic/quiz');
    const q = { type: 'choice' as const, kind: 'idea' as const, moves: '', prompt: '', explanation: '', options: ['right', 'b', 'c', 'd'], answer: 0 };
    const positions = new Set<number>();
    for (let i = 0; i < 50; i++) {
      const s = shuffleChoices(q);
      if (s.type !== 'choice') throw new Error();
      expect(s.options[s.answer]).toBe('right');
      positions.add(s.answer);
    }
    expect(positions.size).toBeGreaterThan(1);
  });
});
