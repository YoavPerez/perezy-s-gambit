import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogoMark } from '../components/Logo';
import { OPENINGS, findLesson, openingProgress } from '../data/openings';
import { TIERS, TIER_LABEL } from '../data/schema';
import { levelFromXp, liveStreak, rankForLevel } from '../logic/scoring';
import { type Theme, levelCleared, quizKey, useProgress } from '../store/progress';
import { Bar, ProgressRing } from '../components/ui';
import { BOARD_THEMES } from '../components/Board';
import { exportBackup, importBackup } from '../logic/backup';
import { allowReminders, scheduleReminders } from '../logic/reminders';
import { troubleSpots } from '../logic/slips';
import { parseLine } from '../logic/pgn';
import { Capacitor } from '@capacitor/core';
import { APP_VERSION, checkForUpdate, lastUpdateError } from '../logic/otaUpdate';
import SuggestFix from '../components/SuggestFix';

const THEMES: [Theme, string][] = [
  ['dark', '🌙 Dark'],
  ['light', '☀️ Light'],
  ['system', '📱 Auto'],
];

export default function ProfileScreen() {
  const state = useProgress();
  const { level, into, needed } = levelFromXp(state.xp);
  const lessonsDone = Object.values(state.lessons).filter((l) => l.stars > 0).length;
  const totalLessons = OPENINGS.reduce((n, o) => n + o.levels.reduce((m, l) => m + l.lessons.length, 0), 0);
  // A level is cleared once its checkpoint quiz is passed and its level drill is done (as on the opening map).
  const levelsCleared = Object.values(state.quizzes).filter((q) => levelCleared(q)).length;
  const stars = Object.values(state.lessons).reduce((n, l) => n + l.stars, 0) + Object.values(state.quizzes).reduce((n, q) => n + q.stars, 0);

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-4 sm:py-8">
      <div className="mb-2 flex justify-end">
        <button
          className="btn-ghost px-3 py-1.5 text-sm"
          onClick={() => document.getElementById('settings')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        >
          ⚙ Settings
        </button>
      </div>
      <section className="card mb-6 flex flex-wrap items-center gap-6 p-6">
        <div className="grid h-20 w-20 place-items-center rounded-3xl bg-ink-900 ring-1 ring-white/10"><LogoMark height={64} /></div>
        <div className="min-w-[200px] flex-1">
          <div className="text-sm text-slate-400">Level {level}</div>
          <div className="text-3xl font-black">{rankForLevel(level)}</div>
          <Bar value={into / needed} className="mt-2" />
          <div className="mt-1 text-xs text-slate-400">
            {into}/{needed} XP to level {level + 1}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
          {[
            ['🔥', liveStreak(state.streak), 'day streak'],
            ['⚡', state.xp, 'total XP'],
            ['📘', `${lessonsDone}/${totalLessons}`, 'lessons'],
            ['🏆', levelsCleared, 'levels cleared'],
          ].map(([icon, v, label]) => (
            <div key={label as string} className="rounded-xl bg-white/[.03] px-4 py-3">
              <div className="text-xl font-black">
                {icon} {v}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <TroubleSpots />

      <h2 className="mb-3 text-lg font-bold">Repertoire progress · ⭐ {stars} stars</h2>
      <MyRepertoire />
      <div className="card mb-8 divide-y divide-white/5">
        {OPENINGS.map((o) => {
          const p = openingProgress(o, state.lessons, state.quizzes);
          return (
            <Link key={o.id} to={`/opening/${o.id}`} className="flex items-center gap-4 px-4 py-3 hover:bg-white/[.03]">
              <ProgressRing value={p.ratio} size={40} stroke={4} />
              <div className="flex-1">
                <div className="font-semibold">
                  {o.side === 'white' ? '♔' : '♚'} {o.name}
                </div>
                <div className="text-xs text-slate-500">{o.group}</div>
              </div>
              <div className="hidden gap-1 sm:flex">
                {TIERS.map((t) => {
                  const q = state.quizzes[quizKey(o.id, t)];
                  const cleared = levelCleared(q);
                  return (
                    <span
                      key={t}
                      title={cleared ? `${TIER_LABEL[t]}: cleared` : q?.passed ? `${TIER_LABEL[t]}: quiz passed, level drill to do` : TIER_LABEL[t]}
                      className={`rounded-md px-2 py-0.5 text-[11px] ${
                        cleared ? 'bg-emerald-500/20 text-emerald-300' : q?.passed ? 'bg-amber-500/15 text-amber-300' : 'bg-white/5 text-slate-500'
                      }`}
                    >
                      {TIER_LABEL[t][0]}
                    </span>
                  );
                })}
              </div>
            </Link>
          );
        })}
      </div>

      <h2 id="settings" className="mb-3 scroll-mt-16 text-lg font-bold">Settings</h2>
      <div className="card space-y-4 p-5 text-sm">
        <div>
          <div className="mb-2 text-slate-400">Theme</div>
          <div className="flex gap-1 rounded-xl bg-ink-900 p-1" role="radiogroup" aria-label="Theme">
            {THEMES.map(([id, label]) => (
              <button
                key={id}
                role="radio"
                aria-checked={state.settings.theme === id}
                className={`tab ${state.settings.theme === id ? 'tab-active' : ''}`}
                onClick={() => state.updateSettings({ theme: id })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={state.settings.sound} onChange={(e) => state.updateSettings({ sound: e.target.checked })} />
          Sound effects {!state.settings.sound && <span className="text-slate-500">(muted)</span>}
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={state.settings.showCoordinates}
            onChange={(e) => state.updateSettings({ showCoordinates: e.target.checked })}
          />
          Show board coordinates
        </label>
        <div>
          <div className="mb-2 text-slate-400">Board theme</div>
          <div className="flex gap-2">
            {(Object.keys(BOARD_THEMES) as (keyof typeof BOARD_THEMES)[]).map((k) => (
              <button
                key={k}
                onClick={() => state.updateSettings({ boardTheme: k })}
                className={`grid h-12 w-12 grid-cols-2 items-stretch overflow-hidden rounded-lg ring-2 ${
                  state.settings.boardTheme === k ? 'ring-lotus-400' : 'ring-transparent'
                }`}
                title={k}
              >
                <span style={{ background: BOARD_THEMES[k].light }} />
                <span style={{ background: BOARD_THEMES[k].dark }} />
                <span style={{ background: BOARD_THEMES[k].dark }} />
                <span style={{ background: BOARD_THEMES[k].light }} />
              </button>
            ))}
          </div>
        </div>
        {Capacitor.isNativePlatform() && <ReminderControls />}
        <BackupControls />
        <VersionInfo />
        <button
          className="btn-ghost text-rose-300"
          onClick={() => {
            if (confirm('Reset all progress, XP and review cards? This cannot be undone.')) state.reset();
          }}
        >
          Reset all progress
        </button>
      </div>
    </div>
  );
}

/** Save progress to a file, or bring it back after reinstalling or on another device. */
function BackupControls() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const run = (fn: () => Promise<void>, done: string) =>
    fn().then(
      () => setMsg({ ok: true, text: done }),
      (e: unknown) => setMsg({ ok: false, text: e instanceof Error ? e.message : String(e) }),
    );
  return (
    <div>
      <div className="mb-2 text-slate-400">Backup</div>
      <p className="mb-2 text-xs text-slate-500">
        Progress is saved only on this device. Save a backup file before uninstalling or switching phones.
      </p>
      <div className="flex flex-wrap gap-2">
        <button className="btn-ghost" onClick={() => run(exportBackup, 'Backup saved.')}>
          💾 Save backup
        </button>
        <button className="btn-ghost" onClick={() => fileRef.current?.click()}>
          📂 Restore backup
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            if (!confirm('Replace your current progress with the backup?')) return;
            run(() => importBackup(file), 'Backup restored.');
          }}
        />
      </div>
      {msg && <p className={`mt-2 text-xs ${msg.ok ? 'text-emerald-300' : 'text-rose-300'}`}>{msg.text}</p>}
    </div>
  );
}

/** The moves you miss most often, each a link to its lesson's Recall. */
function TroubleSpots() {
  const slips = useProgress((s) => s.slips);
  const spots = troubleSpots(slips).flatMap((t) => {
    const found = findLesson(t.lessonId);
    const san = found && parseLine(found.lesson.line)[t.ply]?.san;
    return found && san ? [{ ...t, found, san }] : [];
  });
  if (!spots.length) return null;
  return (
    <>
      <h2 className="mb-3 text-lg font-bold">🎯 Trouble spots</h2>
      <div className="card mb-8 divide-y divide-white/5">
        {spots.map(({ lessonId, ply, count, found, san }) => (
          <Link key={`${lessonId}:${ply}`} to={`/lesson/${lessonId}?mode=recall`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[.03]">
            <span className="w-24 shrink-0 font-mono text-sm font-bold text-amber-300">
              {Math.floor(ply / 2) + 1}
              {ply % 2 ? '...' : '.'} {san}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm">
              {found.opening.name}: <span className="text-slate-400">{found.lesson.title}</span>
            </span>
            <span className="shrink-0 text-xs text-slate-500">missed ×{count}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

/** How far along your starred openings are. */
function MyRepertoire() {
  const { starred, lessons, quizzes } = useProgress();
  const mine = OPENINGS.filter((o) => starred.includes(o.id));
  if (!mine.length) return null;
  const ratio = mine.reduce((n, o) => n + openingProgress(o, lessons, quizzes).ratio, 0) / mine.length;
  return (
    <div className="card mb-3 flex items-center gap-4 px-4 py-3">
      <ProgressRing value={ratio} size={40} stroke={4} />
      <div className="text-sm">
        <b className="text-amber-300">★ My repertoire</b> · {Math.round(ratio * 100)}% learned across {mine.length} opening
        {mine.length > 1 ? 's' : ''}
      </div>
    </div>
  );
}

/** Android app only: a daily notification with the number of lines due. */
function ReminderControls() {
  const reminder = useProgress((s) => s.settings.reminder);
  const update = useProgress((s) => s.updateSettings);
  const [msg, setMsg] = useState<string | null>(null);
  const save = async (next: typeof reminder) => {
    setMsg(null);
    if (next.on && !(await allowReminders())) {
      setMsg('Notifications are blocked for this app. Allow them in Android settings to get reminders.');
      next = { ...next, on: false };
    }
    update({ reminder: next });
    await scheduleReminders().catch((e) => setMsg(String(e)));
  };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={reminder.on} onChange={(e) => save({ ...reminder, on: e.target.checked })} />
          Daily review reminder at
        </label>
        <input
          type="time"
          value={reminder.time}
          disabled={!reminder.on}
          onChange={(e) => e.target.value && save({ ...reminder, time: e.target.value })}
          className="rounded-lg bg-ink-900 px-2 py-1 ring-1 ring-white/10 disabled:opacity-40"
        />
      </div>
      {msg && <p className="mt-2 text-xs text-rose-300">{msg}</p>}
    </div>
  );
}

const CHECK_MSG: Record<string, string> = {
  none: 'You have the latest version.',
  ota: 'Update downloaded. It will be used the next time you open the app.',
  apk: 'This update needs a new APK. Use the Download button on Home.',
  error: "Couldn't check for updates. Are you online?",
  failed: "Found an update but couldn't download it.",
  // The automatic check at startup is still running.
  skipped: 'Already checking for updates… try again in a moment.',
};

function VersionInfo() {
  const [msg, setMsg] = useState<string | null>(null);
  const native = Capacitor.isNativePlatform();
  return (
    <div className="text-sm text-slate-400">
      <div className="flex flex-wrap items-center gap-3">
        <span>App version {APP_VERSION}</span>
        {native && (
          <button
            className="btn-ghost px-3 py-1 text-xs"
            onClick={async () => {
              setMsg('Checking…');
              const r = await checkForUpdate(true);
              setMsg(r === 'failed' ? `${CHECK_MSG.failed} (${lastUpdateError})` : CHECK_MSG[r]);
            }}
          >
            Check for updates
          </button>
        )}
        <SuggestFix className="btn-ghost px-3 py-1 text-xs" />
      </div>
      {msg && <p className="mt-1 text-xs">{msg}</p>}
    </div>
  );
}
