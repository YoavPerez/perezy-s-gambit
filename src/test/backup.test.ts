import { describe, expect, it } from 'vitest';
import { makeBackup, parseBackup } from '../logic/backup';

const store = (items: Record<string, string>) => ({ getItem: (k: string) => items[k] ?? null });
const progress = JSON.stringify({ state: { xp: 120, cards: { 'lon-b1': { ease: 2.5, interval: 3, reps: 2, due: 1 } } }, version: 1 });
const games = JSON.stringify({ state: { games: [{ id: 'g1', sans: 'd4 d5' }] }, version: 1 });

describe('backup', () => {
  it('round-trips both saved stores exactly', () => {
    const b = makeBackup(store({ 'opening-dojo-progress': progress, 'opening-dojo-chesscom': games, other: 'x' }));
    expect(parseBackup(JSON.stringify(b))).toEqual({ 'opening-dojo-progress': progress, 'opening-dojo-chesscom': games });
  });

  it('works without imported games', () => {
    const b = makeBackup(store({ 'opening-dojo-progress': progress }));
    expect(parseBackup(JSON.stringify(b))).toEqual({ 'opening-dojo-progress': progress });
  });

  it('rejects files that are not backups', () => {
    expect(() => parseBackup('hello')).toThrow(/not valid JSON/);
    expect(() => parseBackup('{"app":"other"}')).toThrow(/isn’t an Opening Dojo backup/);
    expect(() => parseBackup(JSON.stringify(makeBackup(store({}))))).toThrow(/no progress/);
    expect(() =>
      parseBackup(JSON.stringify({ app: 'opening-dojo', version: 1, data: { 'opening-dojo-progress': '{broken' } })),
    ).toThrow(/damaged/);
  });
});
