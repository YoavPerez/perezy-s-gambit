import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { scheduleReminders } from './logic/reminders';
import { setupOta } from './logic/otaUpdate';

/** Android app only: the hardware back button navigates back through the app instead of closing it, and reminders. */
export function setupNative() {
  if (!Capacitor.isNativePlatform()) return;
  // Web-code updates arrive over the air from GitHub Releases, so a patch doesn't need a new APK.
  setupOta();
  // In the app, pinch-zoom only ever leaves the page half zoomed and scrollable sideways.
  document.querySelector('meta[name="viewport"]')?.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
  App.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) window.history.back();
    else App.exitApp();
  });
  // Reminders carry the number of lines due, so they're re-planned whenever you leave the app.
  App.addListener('appStateChange', ({ isActive }) => {
    if (!isActive) scheduleReminders().catch(() => {});
  });
}
