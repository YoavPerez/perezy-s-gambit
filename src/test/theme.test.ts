import { describe, expect, it } from 'vitest';
import { isLight } from '../logic/theme';

describe('theme setting', () => {
  it('light and dark ignore the system setting; Auto follows it', () => {
    expect(isLight('light', false)).toBe(true);
    expect(isLight('dark', true)).toBe(false);
    expect(isLight('system', true)).toBe(true);
    expect(isLight('system', false)).toBe(false);
  });
});
