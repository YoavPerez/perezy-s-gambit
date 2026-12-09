import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { useProgress } from '../store/progress';
import { liveStreak } from './scoring';
import type { Card } from './srs';

/** Reminders are planned a week ahead, each with the number of lines that will be due by then. */
const DAYS = 7;
const BASE_ID = 7100;

export interface Reminder {
  id: number;
  at: Date;
  body: string;
}

/** The next week's reminders at `time` ("HH:MM"). A day with nothing due and no streak to keep gets none. */
export function planReminders(cards: Record<string, Card>, streak: number, time: string, now = new Date()): Reminder[] {
  const [h, m] = time.split(':').map(Number);
  const out: Reminder[] = [];
  for (let d = 0; d <= DAYS; d++) {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, h, m);
    if (at <= now || out.length === DAYS) continue;
    const due = Object.values(cards).filter((c) => c.due <= at.getTime()).length;
    // Only the next reminder can know the streak; later ones depend on whether you practise in between.
    const keep = streak > 0 && !out.length ? ` — keep your ${streak}-day streak` : '';
    if (due) out.push({ id: BASE_ID + out.length, at, body: `🧠 ${due} line${due > 1 ? 's' : ''} due for review${keep}` });
    else if (keep) out.push({ id: BASE_ID + out.length, at, body: `♟ A few minutes of practice${keep}` });
  }
  return out;
}

/** Android app only: replace the scheduled reminders with a fresh plan (or none, if turned off). */
export async function scheduleReminders() {
  if (!Capacitor.isNativePlatform()) return;
  const { settings, cards, streak } = useProgress.getState();
  const pending = await LocalNotifications.getPending();
  const ours = pending.notifications.filter((n) => n.id >= BASE_ID && n.id < BASE_ID + 100);
  if (ours.length) await LocalNotifications.cancel({ notifications: ours.map((n) => ({ id: n.id })) });
  if (!settings.reminder.on) return;
  const plan = planReminders(cards, liveStreak(streak), settings.reminder.time);
  if (!plan.length) return;
  await LocalNotifications.schedule({
    notifications: plan.map((r) => ({ id: r.id, title: 'Daily review', body: r.body, schedule: { at: r.at, allowWhileIdle: true } })),
  });
}

/** Ask for permission to notify. Returns false if the user says no. */
export async function allowReminders(): Promise<boolean> {
  let { display } = await LocalNotifications.checkPermissions();
  if (display !== 'granted') ({ display } = await LocalNotifications.requestPermissions());
  return display === 'granted';
}
