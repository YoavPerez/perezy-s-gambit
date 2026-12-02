import { describe, expect, it } from 'vitest';
import { compareVersions, decide } from '../logic/otaUpdate';

describe('OTA updates', () => {
  it('compares dotted versions numerically', () => {
    expect(compareVersions('1.0.10', '1.0.9')).toBe(1);
    expect(compareVersions('1.2', '1.2.0')).toBe(0);
    expect(compareVersions('1.1.0', '2.0.0')).toBe(-1);
  });
  it('downloads newer bundles, asks for an APK when the native side is too old', () => {
    const m = { version: '1.1.1', url: 'x', minNativeVersion: 2 };
    expect(decide(m, '1.1.1', 2)).toBe('none');
    expect(decide(m, '1.2.0', 2)).toBe('none');
    expect(decide(m, '1.1.0', 2)).toBe('ota');
    expect(decide(m, '1.1.0', 1)).toBe('apk');
  });
});
