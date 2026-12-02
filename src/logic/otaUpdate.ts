import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';

/**
 * Over-the-air updates (Android app only). Web-code patches are published as a zip on GitHub Releases
 * (`npm run ota:publish`); the app downloads the newest one in the background and switches to it the next time
 * it's backgrounded or restarted. A bundle that crashes before `notifyAppReady()` is rolled back automatically.
 * When an update needs a new APK (`minNativeVersion` above this APK's versionCode), we only announce it.
 */

export const APP_VERSION = __APP_VERSION__;
const MANIFEST_URL = __OTA_REPO__ ? `https://github.com/${__OTA_REPO__}/releases/latest/download/latest.json` : '';
export const RELEASES_URL = __OTA_REPO__ ? `https://github.com/${__OTA_REPO__}/releases` : '';
const CHECK_EVERY_MS = 6 * 60 * 60 * 1000;

export interface Manifest {
  version: string;
  url: string;
  minNativeVersion: number;
  apkUrl?: string;
  /** SHA-256 (hex) of the zip; the updater plugin refuses to download a bundle without it. */
  checksum?: string;
}

/** -1, 0 or 1 for dotted numeric versions ("1.0.10" > "1.0.9"). */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return Math.sign(d);
  }
  return 0;
}

/** What to do with a manifest: nothing, download the web bundle, or tell the user to install a new APK. */
export function decide(m: Manifest, current: string, nativeBuild: number): 'none' | 'ota' | 'apk' {
  if (compareVersions(m.version, current) <= 0) return 'none';
  return m.minNativeVersion > nativeBuild ? 'apk' : 'ota';
}

/** Set when a newer version needs a new APK; the banner and Profile read it. */
export const apkUpdate: { url: string | null; listeners: Set<() => void> } = { url: null, listeners: new Set() };

let lastCheck = 0;
let busy = false;

/** 'error': couldn't reach GitHub; 'failed': found an update but couldn't download it (see lastUpdateError). */
export type CheckResult = 'none' | 'ota' | 'apk' | 'error' | 'failed' | 'skipped';

/** Why the last download failed, shown under "Check for updates". */
export let lastUpdateError = '';

export async function checkForUpdate(force = false): Promise<CheckResult> {
  if (!Capacitor.isNativePlatform() || !MANIFEST_URL || busy) return 'skipped';
  if (!force && Date.now() - lastCheck < CHECK_EVERY_MS) return 'skipped';
  busy = true;
  try {
    const res = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return 'error';
    const m = (await res.json()) as Manifest;
    lastCheck = Date.now();
    const build = Number((await App.getInfo()).build) || 0;
    const action = decide(m, APP_VERSION, build);
    if (action === 'apk') {
      apkUpdate.url = m.apkUrl || RELEASES_URL;
      apkUpdate.listeners.forEach((f) => f());
    } else if (action === 'ota') {
      try {
        const existing = (await CapacitorUpdater.list()).bundles.find((b) => b.version === m.version && b.status === 'success');
        const bundle = existing ?? (await CapacitorUpdater.download({ url: m.url, version: m.version, checksum: m.checksum }));
        await CapacitorUpdater.next({ id: bundle.id });
        lastUpdateError = '';
      } catch (e) {
        lastUpdateError = e instanceof Error ? e.message : String(e);
        return 'failed';
      }
    }
    return action;
  } catch {
    // Offline or GitHub unreachable: try again next time.
    return 'error';
  } finally {
    busy = false;
  }
}

export function setupOta() {
  if (!Capacitor.isNativePlatform()) return;
  CapacitorUpdater.notifyAppReady().catch(() => {});
  checkForUpdate(true);
  App.addListener('appStateChange', ({ isActive }) => {
    if (isActive) checkForUpdate();
  });
}
