import { beforeEach, describe, expect, it } from 'vitest';
import { MAX_SLIPS, troubleSpots, updateSlips } from '../logic/slips';
import { SESSION_CAP, dueIds, pickExtra, requeue } from '../logic/reviewQueue';
import { planReminders } from '../logic/reminders';
import { syncLineVersions } from '../logic/lineVersions';
import { newCard } from '../logic/srs';
import { useProgress } from '../store/progress';

const DAY = 86_400_000;

describe('trouble spots', () => {
  it('counts misses, halves on clean runs and keeps only the worst few plies', () => {
    let s = updateSlips({}, 'a', [0, 2, 4, 6, 8], [0, 2, 4, 6]);
    expect(Object.keys(s.a)).toHaveLength(MAX_SLIPS);
    s = updateSlips(s, 'a', [0, 2, 4, 6, 8], [2]);
    expect(s.a[2]).toBe(2);
    s = updateSlips(s, 'a', [0, 2, 4, 6, 8], []);
    expect(s.a).toEqual({ 2: 1 });
    s = updateSlips(s, 'a', [0, 2], []);
    expect(s).toEqual({});
  });

  it('ranks the most-missed moves first', () => {
    const spots = troubleSpots({ a: { 4: 1 }, b: { 2: 3, 6: 2 } });
    expect(spots.map((t) => `${t.lessonId}${t.ply}`)).toEqual(['b2', 'b6', 'a4']);
  });

  it('drops trouble spots for lessons that no longer exist', () => {
    useProgress.setState({ slips: { 'lon-b1': { 2: 1 }, gone: { 0: 4 } }, linesTracked: true });
    syncLineVersions();
    expect(useProgress.getState().slips).toEqual({ 'lon-b1': { 2: 1 } });
  });
});

describe('review session', () => {
  it('caps the queue order to most overdue first', () => {
    const now = Date.now();
    const cards = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`l${i}`, newCard(now - i * DAY)]));
    cards.later = newCard(now + DAY);
    const ids = dueIds(cards, now);
    expect(ids).toHaveLength(30);
    expect(ids[0]).toBe('l29');
    expect(ids.slice(0, SESSION_CAP)).not.toContain('later');
    expect(dueIds(cards, now, new Set(['l29']))[0]).toBe('l28');
  });

  it('puts a failed line back a few lines later', () => {
    expect(requeue(['a', 'b', 'c', 'd', 'e'], 0, 'a')).toEqual(['a', 'b', 'c', 'd', 'a', 'e']);
    expect(requeue(['a', 'b'], 1, 'b')).toEqual(['a', 'b', 'b']);
  });

  it('takes extra practice from starred openings first', () => {
    const keep = <T,>(a: T[]) => a;
    expect(pickExtra(['x1', 's1', 'x2', 's2'], (id) => id.startsWith('s'), 3, keep)).toEqual(['s1', 's2', 'x1']);
  });
});

describe('reminders', () => {
  const now = new Date(2026, 10, 2, 20, 0);
  it('plans a week ahead with the lines due on each day', () => {
    const cards = { a: newCard(now.getTime() - DAY), b: newCard(now.getTime() + 2 * DAY) };
    const plan = planReminders(cards, 5, '19:00', now);
    expect(plan[0].at).toEqual(new Date(2026, 10, 3, 19, 0));
    expect(plan[0].body).toBe('🧠 1 line due for review — keep your 5-day streak');
    expect(plan[2].body).toBe('🧠 2 lines due for review');
    expect(plan).toHaveLength(7);
  });
  it('skips days with nothing to do', () => {
    expect(planReminders({}, 0, '19:00', now)).toEqual([]);
  });
});

beforeEach(() => useProgress.setState({ starred: [] }));
describe('repertoire', () => {
  it('stars and unstars an opening, and reset keeps the stars', () => {
    useProgress.getState().toggleStar('london');
    expect(useProgress.getState().starred).toEqual(['london']);
    useProgress.getState().reset();
    expect(useProgress.getState().starred).toEqual(['london']);
    useProgress.getState().toggleStar('london');
    expect(useProgress.getState().starred).toEqual([]);
  });
  it('reset clears progress but keeps the settings', () => {
    useProgress.getState().updateSettings({ theme: 'light', sound: false });
    useProgress.getState().addXp(50);
    useProgress.getState().reset();
    const s = useProgress.getState();
    expect(s.xp).toBe(0);
    expect(s.settings.theme).toBe('light');
    expect(s.settings.sound).toBe(false);
    s.updateSettings({ theme: 'dark', sound: true });
  });
});

describe('play on', () => {
  it('builds the Play screen link with a way back', async () => {
    const { playOnPath, backLabel } = await import('../logic/playOn');
    const url = playOnPath(['d4', 'd5', 'Bf4'], 'white', '/games/x?ply=3');
    const q = new URLSearchParams(url.split('?').slice(1).join('?'));
    expect(url.startsWith('/play?')).toBe(true);
    expect(q.get('moves')).toBe('d4 d5 Bf4');
    expect(q.get('back')).toBe('/games/x?ply=3');
    expect(backLabel('/review')).toBe('↩ Back to Daily Review');
    expect(backLabel('/lesson/lon-b1?mode=practice')).toBe('↩ Back to the lesson');
  });
});

describe('Daily Review retry of a missed line', () => {
  const DAY = 86_400_000;
  const start = () => useProgress.setState({ cards: { 'ita-b1': { ease: 2.5, interval: 8, reps: 3, due: Date.now() } } });
  const daysOut = () => Math.round((useProgress.getState().cards['ita-b1'].due - Date.now()) / DAY);

  it('a line fixed on the in-session retry comes back tomorrow, not further out than a clean line', () => {
    start();
    useProgress.getState().reviewLine('ita-b1', 0);
    const clean = daysOut();
    start();
    useProgress.getState().reviewLine('ita-b1', 1);
    useProgress.getState().reviewLine('ita-b1', 0, true);
    expect(daysOut()).toBe(1);
    expect(daysOut()).toBeLessThan(clean);
    expect(useProgress.getState().cards['ita-b1'].reps).toBe(4); // only the first try counted as a review
  });

  it('a retry that still has mistakes keeps the first try\'s schedule', () => {
    start();
    useProgress.getState().reviewLine('ita-b1', 3);
    const after = useProgress.getState().cards['ita-b1'];
    useProgress.getState().reviewLine('ita-b1', 2, true);
    expect(useProgress.getState().cards['ita-b1']).toEqual(after);
  });
});
