import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Chessboard } from 'react-chessboard';
import { OPENINGS, openingProgress } from '../data/openings';
import type { Opening, Side } from '../data/schema';
import { fenAfter } from '../logic/pgn';
import { isDue } from '../logic/srs';
import { SESSION_CAP } from '../logic/reviewQueue';
import { useProgress } from '../store/progress';
import { ProgressRing } from '../components/ui';
import { BOARD_THEMES } from '../components/Board';
import UpdateBanner from '../components/UpdateBanner';
import SuggestFix from '../components/SuggestFix';

export default function Home() {
  const [side, setSide] = useState<Side>('white');
  const state = useProgress();
  const due = Object.values(state.cards).filter((c) => isDue(c)).length;
  const list = OPENINGS.filter((o) => o.side === side);
  const mine = list.filter((o) => state.starred.includes(o.id));
  const groups = [...new Set(list.filter((o) => !state.starred.includes(o.id)).map((o) => o.group))];

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-4 sm:py-8">
      <UpdateBanner />
      <section className="card relative mb-5 overflow-hidden p-5 sm:mb-8 sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -right-10 -top-16 select-none text-[220px] leading-none text-white/[.03]">♛</div>
        <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
          Master your <span className="bg-gradient-to-r from-lotus-400 to-violet-400 bg-clip-text text-transparent">openings</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:mt-3 sm:text-base">
          Learn the best openings for White and Black step by step — from beginner ideas to pro-level theory.
          <span className="hidden sm:inline"> Every level ends with a checkpoint quiz, and lines you've learned come back for spaced-repetition review.</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
          <Link to="/review" className="btn-primary px-3 sm:px-4">
            🧠 Daily review{' '}
            {due > 0 && (
              <span className="rounded-full bg-white/20 px-2 text-xs" title={due > SESSION_CAP ? `${due - SESSION_CAP} more wait for "Keep going"` : undefined}>
                {Math.min(due, SESSION_CAP)} due{due > SESSION_CAP && ` · +${due - SESSION_CAP}`}
              </span>
            )}
          </Link>
          <Link to="/play" className="btn-ghost px-3 sm:px-4">
            ⚔ Play vs Stockfish
          </Link>
          <Link to="/drill/drill" className="btn-ghost px-3 sm:px-4">
            🎯 Drill
          </Link>
          <Link to="/drill/trial" className="btn-ghost px-3 sm:px-4">
            ⏱ Time Trial
          </Link>
        </div>
      </section>

      <div className="mb-4 flex items-center gap-2 sm:mb-6">
        <div className="flex w-full gap-1 rounded-xl bg-ink-800 p-1 sm:w-auto">
          {(['white', 'black'] as Side[]).map((s) => (
            <button key={s} onClick={() => setSide(s)} className={`tab sm:flex-none sm:px-6 ${side === s ? 'tab-active' : ''}`}>
              {s === 'white' ? '♔ Play as White' : '♚ Play as Black'}
            </button>
          ))}
        </div>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-amber-300">★ My repertoire</h2>
        {mine.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mine.map((o) => (
              <OpeningCard key={o.id} opening={o} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Tap ☆ on the openings you play to keep them here, first in extra practice.</p>
        )}
      </section>

      {groups.map((g) => (
        <section key={g} className="mb-8">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">{g}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list
              .filter((o) => o.group === g && !state.starred.includes(o.id))
              .map((o) => (
                <OpeningCard key={o.id} opening={o} />
              ))}
          </div>
        </section>
      ))}
      <div className="mt-8 flex flex-col items-center gap-2 text-center text-sm text-slate-500">
        <span>Something wrong or missing?</span>
        <SuggestFix />
      </div>
    </div>
  );
}

function OpeningCard({ opening }: { opening: Opening }) {
  const state = useProgress();
  const p = openingProgress(opening, state.lessons, state.quizzes);
  const theme = BOARD_THEMES[state.settings.boardTheme] ?? BOARD_THEMES.rose;
  return (
    <Link
      to={`/opening/${opening.id}`}
      className="card group flex gap-4 p-4 transition hover:-translate-y-0.5 hover:border-lotus-400/30 hover:shadow-lotus-500/10"
    >
      <div className="pointer-events-none shrink-0 overflow-hidden rounded-lg">
        <Chessboard
          id={`thumb-${opening.id}`}
          position={fenAfter(opening.moves)}
          boardWidth={110}
          boardOrientation={opening.side}
          arePiecesDraggable={false}
          showBoardNotation={false}
          customDarkSquareStyle={{ backgroundColor: theme.dark }}
          customLightSquareStyle={{ backgroundColor: theme.light }}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold leading-tight group-hover:text-lotus-300">{opening.name}</h3>
            <div className="mt-0.5 font-mono text-[11px] text-slate-500">
              {opening.eco} · {opening.moves}
            </div>
          </div>
          <div className="flex shrink-0 items-start gap-1">
            <StarButton id={opening.id} name={opening.name} />
            <ProgressRing value={p.ratio} size={44} stroke={5} />
          </div>
        </div>
        <p className="mt-2 line-clamp-2 text-xs text-slate-400">{opening.summary}</p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-[11px]">
          <span className="chip">{'●'.repeat(opening.difficulty)}{'○'.repeat(3 - opening.difficulty)} difficulty</span>
          <span className="chip">⭐ {p.stars}</span>
        </div>
      </div>
    </Link>
  );
}

function StarButton({ id, name }: { id: string; name: string }) {
  const on = useProgress((s) => s.starred.includes(id));
  const toggle = useProgress((s) => s.toggleStar);
  return (
    <button
      className={`grid h-11 w-9 place-items-center rounded-lg text-xl leading-none hover:bg-white/5 ${on ? 'text-amber-300' : 'text-slate-500'}`}
      aria-label={on ? `Remove ${name} from my repertoire` : `Add ${name} to my repertoire`}
      aria-pressed={on}
      onClick={(e) => {
        // The card is a link; starring shouldn't open the opening.
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
    >
      {on ? '★' : '☆'}
    </button>
  );
}
