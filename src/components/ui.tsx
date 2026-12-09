import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useProgress } from '../store/progress';
import { levelFromXp, liveStreak, rankForLevel } from '../logic/scoring';

export function Stars({ count, max = 3, size = 'text-base' }: { count: number; max?: number; size?: string }) {
  return (
    <span className={`${size} tracking-tight`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < count ? 'text-amber-400 drop-shadow' : 'text-slate-600'}>
          ★
        </span>
      ))}
    </span>
  );
}

export function ProgressRing({ value, size = 56, stroke = 6, label }: { value: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.08)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, value))}
          style={{ transition: 'stroke-dashoffset .6s ease' }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-xs font-bold">{label ?? `${Math.round(value * 100)}%`}</div>
    </div>
  );
}

export function Bar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-white/10 ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-lotus-500 to-violet-500 transition-all duration-500"
        style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }}
      />
    </div>
  );
}

const NAV = [
  { to: '/review', icon: '🧠', label: 'Review' },
  { to: '/play', icon: '⚔️', label: 'Play' },
  { to: '/games', icon: '♟', label: 'Games' },
  { to: '/profile', icon: '👤', label: 'Profile' },
];

export function TopBar() {
  const xp = useProgress((s) => s.xp);
  const streak = liveStreak(useProgress((s) => s.streak));
  const { level, into, needed } = levelFromXp(xp);
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-ink-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-1.5 sm:gap-4 sm:px-4 sm:py-3">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Perezy’s Gambit — home">
          <Logo height={36} />
        </Link>
        <nav className="flex min-w-0 flex-1 justify-around gap-0.5 text-sm sm:ml-2 sm:flex-none sm:justify-start sm:gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="flex flex-col items-center rounded-lg px-1.5 py-0.5 text-slate-300 hover:bg-white/5 sm:flex-row sm:px-3 sm:py-1.5"
            >
              <span className="text-base leading-tight sm:hidden">{n.icon}</span>
              <span className="text-[10px] leading-tight sm:text-sm">{n.label}</span>
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <span className="chip px-2 sm:px-2.5" title="Daily streak">
            🔥 <b className="text-orange-300">{streak}</b>
          </span>
          <div className="hidden w-40 sm:block" title={`${into}/${needed} XP to next level`}>
            <div className="mb-1 flex justify-between text-[11px] text-slate-400">
              <span>
                Lv {level} · {rankForLevel(level)}
              </span>
              <span>{xp} XP</span>
            </div>
            <Bar value={into / needed} />
          </div>
        </div>
      </div>
    </header>
  );
}

export type Mood = 'neutral' | 'happy' | 'sad' | 'think' | 'party';
const FACES: Record<Mood, string> = { neutral: '🧑‍🏫', happy: '😄', sad: '🤔', think: '🧐', party: '🥳' };

export function Coach({ mood = 'neutral', title, children }: { mood?: Mood; title?: string; children: React.ReactNode }) {
  const tone =
    mood === 'happy' || mood === 'party'
      ? 'border-emerald-400/30 bg-emerald-500/10'
      : mood === 'sad'
        ? 'border-rose-400/30 bg-rose-500/10'
        : 'border-white/10 bg-white/[.03]';
  return (
    <div className="flex gap-3 animate-rise">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-600 text-xl shadow-inner sm:h-11 sm:w-11 sm:text-2xl">{FACES[mood]}</div>
      <div className={`relative min-w-0 flex-1 rounded-2xl rounded-tl-sm border px-3 py-2 text-sm leading-relaxed sm:px-4 sm:py-3 sm:text-[15px] ${tone}`}>
        {title && <div className="mb-1 text-sm font-bold text-white">{title}</div>}
        <div className="text-slate-200">{children}</div>
      </div>
    </div>
  );
}

export function MoveList({ sans, current, onJump }: { sans: string[]; current: number; onJump?: (ply: number) => void }) {
  const rows: { n: number; w?: string; b?: string }[] = [];
  sans.forEach((san, i) => {
    if (i % 2 === 0) rows.push({ n: i / 2 + 1, w: san });
    else rows[rows.length - 1].b = san;
  });
  const cell = (san: string | undefined, ply: number) =>
    san ? (
      <button
        onClick={() => onJump?.(ply)}
        className={`rounded px-1.5 py-0.5 text-left font-mono text-[13px] ${
          ply === current - 1 ? 'bg-lotus-500/30 text-white' : 'text-slate-300 hover:bg-white/5'
        }`}
      >
        {san}
      </button>
    ) : (
      <span />
    );
  return (
    <div className="grid max-h-40 grid-cols-[2rem_1fr_1fr] gap-x-1 gap-y-0.5 overflow-y-auto pr-1">
      {rows.map((r, i) => (
        <div key={r.n} className="contents">
          <span className="py-0.5 text-right font-mono text-[13px] text-slate-500">{r.n}.</span>
          {cell(r.w, i * 2)}
          {cell(r.b, i * 2 + 1)}
        </div>
      ))}
    </div>
  );
}

/** One-line, sideways-scrolling move list for the phone layout; keeps the current move in view. */
export function MoveStrip({
  sans,
  current,
  onJump,
  marks,
}: {
  sans: string[];
  current: number;
  onJump?: (ply: number) => void;
  /** A small symbol after each move (e.g. the engine's grade). */
  marks?: ({ text: string; cls: string; title?: string } | undefined)[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('[data-current]');
    el?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [current, sans.length]);
  return (
    <div ref={ref} className="no-scrollbar flex h-7 items-center gap-0.5 overflow-x-auto whitespace-nowrap rounded-lg bg-white/[.03] px-1.5 font-mono text-[13px]">
      {sans.length === 0 && <span className="text-slate-500">No moves yet</span>}
      {sans.map((san, i) => (
        <span key={i} className="flex items-center">
          {i % 2 === 0 && <span className="ml-1 text-slate-500">{i / 2 + 1}.</span>}
          <button
            {...(i === current - 1 ? { 'data-current': true } : {})}
            onClick={() => onJump?.(i)}
            className={`rounded px-1 ${i === current - 1 ? 'bg-lotus-500/30 text-white' : 'text-slate-300'}`}
          >
            {san}
            {marks?.[i] && (
              <span className={`ml-0.5 font-bold ${marks[i]!.cls}`} title={marks[i]!.title}>
                {marks[i]!.text}
              </span>
            )}
          </button>
        </span>
      ))}
    </div>
  );
}
