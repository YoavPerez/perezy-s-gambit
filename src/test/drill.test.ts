import { describe, expect, it } from 'vitest';
import { MAX_RATE, TRIAL_BONUS_MS, afterLine, bestKey, clockRate, formatClock, nextBatch, tick } from '../logic/drill';

const identity = <T,>(a: T[]) => [...a];
const reverse = <T,>(a: T[]) => [...a].reverse();

describe('time trial clock', () => {
  it('runs faster as the score grows, up to a cap', () => {
    expect(clockRate(0)).toBe(1);
    expect(clockRate(5)).toBeCloseTo(1.5);
    expect(clockRate(100)).toBe(MAX_RATE);
  });
  it('ticks down by real time times the rate, never below zero', () => {
    expect(tick(60_000, 1000, 0)).toBe(59_000);
    expect(tick(60_000, 1000, 5)).toBe(58_500);
    expect(tick(500, 1000, 0)).toBe(0);
  });
  it('gives back time only for clean lines', () => {
    expect(afterLine(10_000, true)).toBe(10_000 + TRIAL_BONUS_MS);
    expect(afterLine(10_000, false)).toBe(10_000);
  });
  it('formats the clock, showing 0:00 only when time is out', () => {
    expect(formatClock(60_000)).toBe('1:00');
    expect(formatClock(41_200)).toBe('0:42');
    expect(formatClock(1)).toBe('0:01');
    expect(formatClock(0)).toBe('0:00');
  });
});

describe('drill queue', () => {
  it('never repeats a line across the seam between passes', () => {
    expect(nextBatch(['a', 'b', 'c'], 'a', identity)).toEqual(['b', 'a', 'c']);
    expect(nextBatch(['a', 'b', 'c'], 'a', reverse)).toEqual(['c', 'b', 'a']);
    expect(nextBatch(['a'], 'a', identity)).toEqual(['a']);
  });
  it('keeps personal bests per mode and per opening', () => {
    expect(bestKey('drill')).toBe('drill');
    expect(bestKey('trial', 'ita')).toBe('trial:ita');
  });
});
