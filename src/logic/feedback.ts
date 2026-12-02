import { Capacitor } from '@capacitor/core';
import { APP_VERSION } from './otaUpdate';

/**
 * "Suggest a fix": a user's suggestion becomes a GitHub Issue in the app's repo, where the bug sweeps pick it up.
 * The token baked in at build time (FEEDBACK_TOKEN env var) may only write issues. Without one, the button opens
 * a pre-filled "new issue" page on GitHub instead (needs a GitHub account).
 */
const REPO = __OTA_REPO__;
const TOKEN = __FEEDBACK_TOKEN__;
export const MAX_LEN = 2000;

export interface SuggestionContext {
  /** The error message, when sent from the crash screen. */
  error?: string;
}

function body(text: string, ctx: SuggestionContext) {
  const lines = [
    text.trim(),
    '',
    '---',
    `- App version: ${APP_VERSION}`,
    `- Platform: ${Capacitor.getPlatform()} · ${window.innerWidth}×${window.innerHeight}`,
    `- Screen: \`${location.hash || '#/'}\``,
  ];
  if (ctx.error) lines.push(`- Error: \`${ctx.error.slice(0, 500).replace(/`/g, "'")}\``);
  return lines.join('\n');
}

function title(text: string) {
  const first = text.trim().split('\n')[0].slice(0, 70);
  return `[Suggestion] ${first}${first.length < text.trim().length ? '…' : ''}`;
}

export const canSendDirectly = !!(REPO && TOKEN);

/** Files the suggestion. Resolves to the issue number, or null when it opened GitHub in the browser instead. */
export async function sendSuggestion(text: string, ctx: SuggestionContext = {}): Promise<number | null> {
  const t = text.trim().slice(0, MAX_LEN);
  if (!t) throw new Error('Write a suggestion first.');
  if (!REPO) throw new Error('Suggestions are not set up in this build.');
  if (!TOKEN) {
    const url = `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(title(t))}&body=${encodeURIComponent(body(t, ctx))}`;
    window.open(url, '_blank');
    return null;
  }
  const res = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: title(t), body: body(t, ctx) }),
  });
  if (!res.ok) throw new Error(`Couldn't send it (${res.status}). Are you online?`);
  return (await res.json()).number;
}
