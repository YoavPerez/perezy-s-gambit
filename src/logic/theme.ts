import { type Theme, useProgress } from '../store/progress';

const lightQuery = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null);

/** Whether a theme setting means light colours right now ('system' follows the phone/computer). */
export function isLight(theme: Theme, systemLight = lightQuery()?.matches ?? false): boolean {
  return theme === 'light' || (theme === 'system' && systemLight);
}

function apply() {
  document.documentElement.classList.toggle('light', isLight(useProgress.getState().settings.theme));
}

/** Applies the theme before the first render and keeps it in sync with the setting and the system theme. */
export function setupTheme() {
  apply();
  useProgress.subscribe((s, prev) => {
    if (s.settings.theme !== prev.settings.theme) apply();
  });
  lightQuery()?.addEventListener?.('change', apply);
}
