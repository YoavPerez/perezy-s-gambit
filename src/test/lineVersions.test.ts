import { beforeEach, describe, expect, it } from 'vitest';
import { findLesson } from '../data/openings';
import { LEGACY_CHANGED, lineVersion, syncLineVersions } from '../logic/lineVersions';
import { newCard } from '../logic/srs';
import { useProgress } from '../store/progress';

const DAY = 86_400_000;
const NOW = 1_800_000_000_000;
const learned = () => ({ ...newCard(NOW), reps: 4, interval: 20, due: NOW + 20 * DAY });

beforeEach(() => useProgress.setState({ lessons: {}, cards: {}, lineVersions: {}, updated: {}, linesTracked: false }));

describe('line versions', () => {
  it('ignores notes and move numbers', () => {
    expect(lineVersion('1. d4 {Centre.} d5 2. Bf4')).toBe(lineVersion('1.d4 d5 2.Bf4 {London.}'));
    expect(lineVersion('1. d4 d5 2. Bf4')).not.toBe(lineVersion('1. d4 d5 2. Nf3'));
  });

  it('every lesson fixed in the audit exists', () => {
    for (const id of LEGACY_CHANGED) expect(findLesson(id), id).not.toBeNull();
  });

  it('makes practised lines from the audit due again on the first run', () => {
    useProgress.setState({ cards: { 'qps-b2': learned(), 'lon-b1': learned() } });
    syncLineVersions(NOW);
    const s = useProgress.getState();
    expect(s.cards['qps-b2']).toMatchObject({ due: NOW, reps: 0, interval: 0 });
    expect(s.updated).toEqual({ 'qps-b2': true });
    expect(s.cards['lon-b1'].due).toBe(NOW + 20 * DAY);
    expect(s.linesTracked).toBe(true);
  });

  it('flags a line whose moves changed after it was recorded, and clears the flag once reviewed', () => {
    useProgress.setState({ cards: { 'lon-b1': learned() }, lineVersions: { 'lon-b1': 'old' }, linesTracked: true });
    syncLineVersions(NOW);
    expect(useProgress.getState().updated).toEqual({ 'lon-b1': true });
    expect(useProgress.getState().lineVersions['lon-b1']).toBe(lineVersion(findLesson('lon-b1')!.lesson.line));
    useProgress.getState().reviewLine('lon-b1', 0);
    expect(useProgress.getState().updated).toEqual({});
  });

  it('does not flag audit lessons first practised after tracking started', () => {
    useProgress.setState({ cards: { 'qps-b2': learned() }, linesTracked: true });
    syncLineVersions(NOW);
    expect(useProgress.getState().updated).toEqual({});
  });
});

describe('queueing lines for review', () => {
  it('makes studied lines due now and skips unstudied ones when asked', () => {
    useProgress.setState({ cards: { 'lon-b1': learned() }, lessons: { 'lon-b2': { done: ['learn'], stars: 1 } } });
    expect(useProgress.getState().queueLines(['lon-b1', 'lon-b2', 'lon-b3'], true)).toBe(2);
    const { cards } = useProgress.getState();
    expect(cards['lon-b1'].due).toBeLessThanOrEqual(Date.now());
    expect(cards['lon-b1'].reps).toBe(4);
    expect(cards['lon-b2']).toBeDefined();
    expect(cards['lon-b3']).toBeUndefined();
    expect(useProgress.getState().queueLines(['lon-b3'])).toBe(1);
  });
});
