import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Chess } from 'chess.js';
import type { Side } from '../data/schema';
import { ChessComError, type ImportedGame, fetchProfile, fetchRecentGames } from '../logic/chesscom';
import { type StatSort, bookSummary, linesToDrill, lossRate, matchRepertoire, missingOpenings, openingStats, reviewBook, scoreRate, sortStats, winRate } from '../logic/gameReview';
import { type PlyEval, type ReviewGame, storageFull, useGames } from '../store/games';
import { useProgress } from '../store/progress';
import { PHASES, PHASE_LABEL, gameReport, grade } from '../logic/phases';

const LIMITS = [50, 100, 200, 500, 1000, 2000, 3000];
const SORTS: { value: StatSort; label: string }[] = [
  { value: 'games', label: 'Most played' },
  { value: 'wins', label: 'Highest win %' },
  { value: 'losses', label: 'Highest loss %' },
];
const MIN_GAMES = [1, 3, 5, 10, 20, 50];
const TIME_CLASSES = ['all', 'bullet', 'blitz', 'rapid', 'daily'] as const;
const pct = (v: number) => `${Math.round(v * 100)}%`;

export default function GamesScreen() {
  const { profile, games, fetchedAt, limit, setGames, setLimit, disconnect } = useGames();
  const [name, setName] = useState(profile?.username ?? '');
  const [loading, setLoading] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [notSaved, setNotSaved] = useState(false);
  const [queued, setQueued] = useState(0);
  const queueLines = useProgress((s) => s.queueLines);
  const progress = loading === null ? '' : `${loading.toLocaleString()} / ${limit.toLocaleString()}`;

  async function sync(username: string) {
    setError('');
    setLoading(0);
    try {
      const p = await fetchProfile(username);
      const g = await fetchRecentGames(p.username, limit, setLoading);
      // Games since the last sync (or the last week, the first time) where you left book: drill those lines.
      const since = (fetchedAt ?? Date.now() - 7 * 86_400_000) / 1000;
      setQueued(queueLines(linesToDrill(g, since), true));
      setGames(p, g);
      setNotSaved(storageFull);
    } catch (e) {
      setError(e instanceof ChessComError ? e.message : 'Something went wrong while loading your games.');
    } finally {
      setLoading(null);
    }
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl px-3 py-5 sm:px-4 sm:py-10">
        <h1 className="mb-2 text-2xl font-extrabold">♟ Connect chess.com</h1>
        <p className="mb-6 text-slate-400">
          Import your recent public games to see your win rate with each opening and review where you left your preparation.
          Only public data is read — no password needed.
        </p>
        <form
          className="card space-y-4 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim()) sync(name);
          }}
        >
          <label className="block text-sm">
            <span className="text-slate-400">chess.com username</span>
            <input
              className="mt-1 w-full rounded-lg bg-ink-700 px-3 py-2 text-base"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. hikaru"
              autoFocus
            />
          </label>
          <LimitSelect value={limit} onChange={setLimit} />
          {error && <div className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</div>}
          <button className="btn-primary w-full" disabled={loading !== null || !name.trim()}>
            {loading !== null ? `Loading games… ${progress}` : 'Connect & import games'}
          </button>
        </form>
        <div className="mt-8">
          <EngineGames />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-4 sm:py-8">
      <section className="card mb-6 flex flex-wrap items-center gap-4 p-5">
        {profile.avatar ? (
          <img src={profile.avatar} alt="" className="h-14 w-14 rounded-2xl object-cover" />
        ) : (
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-600 text-2xl">♟</div>
        )}
        <div className="flex-1">
          <a href={profile.url} target="_blank" rel="noreferrer" className="text-xl font-black hover:text-lotus-300">
            {profile.username}
          </a>
          <div className="text-xs text-slate-400">
            {games.length} games imported{fetchedAt ? ` · synced ${new Date(fetchedAt).toLocaleString()}` : ''}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LimitSelect value={limit} onChange={setLimit} compact />
          <button className="btn-ghost" onClick={() => sync(profile.username)} disabled={loading !== null}>
            {loading !== null ? `Loading… ${progress}` : '↻ Refresh'}
          </button>
          <button
            className="btn-ghost text-rose-300"
            onClick={() => {
              if (confirm('Disconnect chess.com and remove the imported games?')) disconnect();
            }}
          >
            Disconnect
          </button>
        </div>
        {error && <div className="w-full rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</div>}
        {queued > 0 && (
          <Link to="/review" className="w-full rounded-lg bg-lotus-500/10 px-3 py-2 text-sm text-lotus-300">
            🧠 You left your preparation in recent games — {queued} line{queued > 1 ? 's' : ''} added to Daily Review. Review now →
          </Link>
        )}
        {notSaved && (
          <div className="w-full rounded-lg bg-amber-500/10 px-3 py-2 text-sm text-amber-300">
            Your browser ran out of storage space, so these games won’t be kept after you close the tab. Import fewer games to keep them saved.
          </div>
        )}
      </section>

      {games.length === 0 ? (
        <>
          <div className="card mb-8 p-8 text-center text-slate-400">No standard chess games found for this account.</div>
          <EngineGames />
        </>
      ) : (
        <>
          <Summary games={games} />
          <OpeningTable games={games} />
          <MissingOpenings games={games} />
          <EngineGames />
          <RecentGames games={games} />
        </>
      )}
    </div>
  );
}

function LimitSelect({ value, onChange, compact }: { value: number; onChange: (n: number) => void; compact?: boolean }) {
  const select = (
    <select className="rounded-lg bg-ink-700 px-3 py-2 text-sm" value={value} onChange={(e) => onChange(Number(e.target.value))}>
      {LIMITS.map((n) => (
        <option key={n} value={n}>
          Last {n} games
        </option>
      ))}
    </select>
  );
  if (compact) return select;
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-slate-400">How many games</span>
      {select}
    </label>
  );
}

function tally(games: ImportedGame[]) {
  const t = { games: games.length, wins: 0, draws: 0, losses: 0 };
  for (const g of games) {
    if (g.result === 'win') t.wins++;
    else if (g.result === 'draw') t.draws++;
    else t.losses++;
  }
  return t;
}

function Summary({ games }: { games: ImportedGame[] }) {
  const all = tally(games);
  const white = tally(games.filter((g) => g.myColor === 'white'));
  const black = tally(games.filter((g) => g.myColor === 'black'));
  const inRep = games.filter((g) => matchRepertoire(g.sans, g.myColor)).length;
  const tiles: [string, string, string][] = [
    ['🏁', pct(winRate(all)), `win rate · ${all.wins}W ${all.draws}D ${all.losses}L`],
    ['♔', pct(winRate(white)), `as White · ${white.games} games`],
    ['♚', pct(winRate(black)), `as Black · ${black.games} games`],
    ['📘', pct(games.length ? inRep / games.length : 0), 'games in your repertoire'],
  ];
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {tiles.map(([icon, v, label]) => (
        <div key={label} className="card px-4 py-3 text-center">
          <div className="text-xl font-black">
            {icon} {v}
          </div>
          <div className="text-[11px] uppercase tracking-wider text-slate-400">{label}</div>
        </div>
      ))}
    </div>
  );
}

function WdlBar({ wins, draws, losses }: { wins: number; draws: number; losses: number }) {
  const n = wins + draws + losses || 1;
  return (
    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10" title={`${wins}W · ${draws}D · ${losses}L`}>
      <div className="bg-emerald-400" style={{ width: `${(wins / n) * 100}%` }} />
      <div className="bg-slate-400" style={{ width: `${(draws / n) * 100}%` }} />
      <div className="bg-rose-500" style={{ width: `${(losses / n) * 100}%` }} />
    </div>
  );
}

function OpeningTable({ games }: { games: ImportedGame[] }) {
  const [color, setColor] = useState<'all' | Side>('all');
  const [timeClass, setTimeClass] = useState<(typeof TIME_CLASSES)[number]>('all');
  const [sort, setSort] = useState<StatSort>('games');
  const [minGames, setMinGames] = useState(3);
  const [showAll, setShowAll] = useState(false);
  const stats = useMemo(() => {
    const all = openingStats(
      games.filter((g) => (color === 'all' || g.myColor === color) && (timeClass === 'all' || g.timeClass === timeClass)),
    );
    // Percentages from one or two games are noise, so the % sorts skip rarely played openings.
    return sortStats(sort === 'games' ? all : all.filter((s) => s.games >= minGames), sort);
  }, [games, color, timeClass, sort, minGames]);
  const shown = showAll ? stats : stats.slice(0, 12);

  return (
    <section className="mb-8">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <h2 className="flex-1 text-lg font-bold">Win rate by opening</h2>
        <div className="flex gap-1 rounded-xl bg-white/5 p-1">
          {(['all', 'white', 'black'] as const).map((c) => (
            <button key={c} className={`tab flex-none px-3 py-1 ${color === c ? 'tab-active' : ''}`} onClick={() => setColor(c)}>
              {c === 'all' ? 'All' : c === 'white' ? '♔ White' : '♚ Black'}
            </button>
          ))}
        </div>
        <select
          className="rounded-lg bg-ink-700 px-3 py-1.5 text-sm"
          value={timeClass}
          onChange={(e) => setTimeClass(e.target.value as typeof timeClass)}
        >
          {TIME_CLASSES.map((t) => (
            <option key={t} value={t}>
              {t === 'all' ? 'All time controls' : t[0].toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
        <select className="rounded-lg bg-ink-700 px-3 py-1.5 text-sm" value={sort} onChange={(e) => setSort(e.target.value as StatSort)}>
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              Sort: {s.label}
            </option>
          ))}
        </select>
        {sort !== 'games' && (
          <select
            className="rounded-lg bg-ink-700 px-3 py-1.5 text-sm"
            value={minGames}
            onChange={(e) => setMinGames(Number(e.target.value))}
            title="Only rank openings played at least this many times"
          >
            {MIN_GAMES.map((n) => (
              <option key={n} value={n}>
                Min. {n} game{n === 1 ? '' : 's'}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="card divide-y divide-white/5">
        {shown.length === 0 && (
          <div className="p-6 text-center text-sm text-slate-400">
            {sort !== 'games' ? `No opening has ${minGames}+ games with these filters.` : 'No games match these filters.'}
          </div>
        )}
        {shown.map((s) => (
          <div key={s.key} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_4rem_4rem_4.5rem]">
            <div className="min-w-0">
              <div className="truncate font-semibold">
                {s.color === 'white' ? '♔' : '♚'} {s.label}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                {s.games} game{s.games === 1 ? '' : 's'} · {s.wins}W {s.draws}D {s.losses}L
                {s.openingId && (
                  <Link to={`/opening/${s.openingId}`} className="rounded bg-lotus-500/15 px-1.5 text-lotus-300 hover:bg-lotus-500/25">
                    Train →
                  </Link>
                )}
              </div>
            </div>
            <div className="order-last col-span-2 sm:order-none sm:col-span-1">
              <WdlBar wins={s.wins} draws={s.draws} losses={s.losses} />
            </div>
            {/* On phones only the column being sorted by is shown. */}
            <div className={`text-right ${sort === 'losses' ? 'hidden sm:block' : ''}`}>
              <div className={`text-lg font-black ${winRate(s) >= 0.5 ? 'text-emerald-300' : winRate(s) < 0.35 ? 'text-rose-300' : ''}`}>
                {pct(winRate(s))}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">wins</div>
            </div>
            <div className={`text-right ${sort === 'losses' ? '' : 'hidden sm:block'}`}>
              <div className={`text-lg font-black ${lossRate(s) >= 0.5 ? 'text-rose-300' : 'text-slate-300'}`}>{pct(lossRate(s))}</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">losses</div>
            </div>
            <div className="hidden text-right sm:block">
              <div className="font-bold text-slate-300">{pct(scoreRate(s))}</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">score</div>
            </div>
          </div>
        ))}
      </div>
      {stats.length > 12 && (
        <button className="btn-ghost mt-2 w-full text-sm" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show fewer' : `Show all ${stats.length} openings`}
        </button>
      )}
    </section>
  );
}

const RESULT_STYLE = {
  win: 'bg-emerald-500/20 text-emerald-300',
  draw: 'bg-slate-500/20 text-slate-300',
  loss: 'bg-rose-500/20 text-rose-300',
} as const;

function MissingOpenings({ games }: { games: ImportedGame[] }) {
  const [showAll, setShowAll] = useState(false);
  const lines = useMemo(() => missingOpenings(games), [games]);
  if (!lines.length) return null;
  const total = lines.reduce((n, l) => n + l.games, 0);
  const shown = showAll ? lines : lines.slice(0, 8);
  return (
    <section className="mb-8">
      <h2 className="mb-1 text-lg font-bold">Not in your repertoire yet</h2>
      <p className="mb-3 text-sm text-slate-400">
        {total} of {games.length} games left your lessons before they really started, grouped by their first moves.
      </p>
      <div className="card divide-y divide-white/5">
        {shown.map((l) => (
          <div key={l.key} className="flex items-center gap-3 px-4 py-2.5">
            <span className="w-6 text-center">{l.color === 'white' ? '♔' : '♚'}</span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-sm">{l.moves}</div>
              <div className="truncate text-xs text-slate-500">{l.name}</div>
            </div>
            <span className="chip">
              {l.games} game{l.games === 1 ? '' : 's'}
            </span>
          </div>
        ))}
      </div>
      {lines.length > 8 && (
        <button className="btn-ghost mt-2 w-full text-sm" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show fewer' : `Show all ${lines.length}`}
        </button>
      )}
    </section>
  );
}

function RecentGames({ games }: { games: ImportedGame[] }) {
  const analyses = useGames((s) => s.analyses);
  const [params, setParams] = useSearchParams();
  const filter = params.get('opening');
  const [count, setCount] = useState(20);
  const rows = useMemo(
    () =>
      games
        .map((g) => {
          const rep = matchRepertoire(g.sans, g.myColor);
          return { g, rep, book: rep ? reviewBook(g.sans, rep, g.myColor) : null };
        })
        .filter((r) => !filter || r.rep?.id === filter),
    [games, filter],
  );
  const filterName = filter ? rows[0]?.rep?.name ?? filter : null;

  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        <h2 className="flex-1 text-lg font-bold">Recent games{filterName ? ` · ${filterName}` : ''}</h2>
        {filter && (
          <button className="chip hover:bg-white/10" onClick={() => setParams({})}>
            ✕ Clear filter
          </button>
        )}
      </div>
      <div className="card divide-y divide-white/5">
        {rows.length === 0 && <div className="p-6 text-center text-sm text-slate-400">No games with this opening yet.</div>}
        {rows.slice(0, count).map(({ g, rep, book }) => {
          const s = bookSummary(book);
          return (
            <Link key={g.id} to={`/games/${g.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[.03]">
              <span className={`w-8 shrink-0 rounded-md py-1 text-center text-xs font-black ${RESULT_STYLE[g.result]}`}>
                {g.result === 'win' ? 'W' : g.result === 'draw' ? 'D' : 'L'}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold">
                  {g.myColor === 'white' ? '♔' : '♚'} vs {g.opp.name} <span className="font-normal text-slate-400">({g.opp.rating})</span>
                </div>
                <div className="truncate text-xs text-slate-500">
                  {rep?.name ?? g.ecoName} · {g.timeClass} · {new Date(g.endTime * 1000).toLocaleDateString()}
                </div>
              </div>
              <PhaseChips game={g} evals={analyses[g.id]} />
              <span
                className={`hidden shrink-0 rounded-full px-2.5 py-1 text-xs sm:inline ${
                  s.tone === 'good' ? 'bg-emerald-500/10 text-emerald-300' : s.tone === 'bad' ? 'bg-amber-500/10 text-amber-300' : 'bg-white/5 text-slate-400'
                }`}
              >
                {s.text}
              </span>
              <span className="text-slate-500">›</span>
            </Link>
          );
        })}
      </div>
      {rows.length > count && (
        <button className="btn-ghost mt-2 w-full text-sm" onClick={() => setCount(count + 20)}>
          Show more
        </button>
      )}
    </section>
  );
}

/** Compact opening / middlegame / endgame scores for an analysed game. */
function PhaseChips({ game, evals }: { game: ReviewGame; evals?: PlyEval[] }) {
  const report = useMemo(() => {
    if (!evals) return null;
    const c = new Chess();
    const fens = [c.fen()];
    for (const san of game.sans) {
      c.move(san);
      fens.push(c.fen());
    }
    return gameReport(fens, evals, game.myColor === 'white' ? 'w' : 'b');
  }, [game, evals]);
  if (!report) return null;
  const tone = { great: 'text-emerald-300', good: 'text-sky-300', ok: 'text-amber-300', bad: 'text-rose-300' } as const;
  return (
    <span className="hidden shrink-0 gap-1 md:flex" title="Your accuracy in the opening, middlegame and endgame">
      {PHASES.map((ph, i) => {
        const score = report.phases[i].score;
        return (
          <span key={ph} className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px]" title={PHASE_LABEL[ph]}>
            <span className="text-slate-500">{PHASE_LABEL[ph][0]}</span>{' '}
            <span className={score === null ? 'text-slate-600' : tone[grade(score).tone]}>{score === null ? '–' : Math.round(score)}</span>
          </span>
        );
      })}
    </span>
  );
}

const ENGINE_RESULT = {
  win: ['W', 'bg-emerald-500/20 text-emerald-300'],
  draw: ['D', 'bg-slate-500/20 text-slate-300'],
  loss: ['L', 'bg-rose-500/20 text-rose-300'],
  unfinished: ['…', 'bg-white/5 text-slate-400'],
} as const;

function EngineGames() {
  const engineGames = useGames((s) => s.engineGames);
  const analyses = useGames((s) => s.analyses);
  const deleteEngineGame = useGames((s) => s.deleteEngineGame);
  const [count, setCount] = useState(5);
  if (!engineGames.length) return null;
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center gap-3">
        <h2 className="flex-1 text-lg font-bold">Games vs Stockfish</h2>
        <Link to="/play" className="chip hover:bg-white/10">
          ⚔ New game
        </Link>
      </div>
      <div className="card divide-y divide-white/5">
        {engineGames.slice(0, count).map((g) => {
          const [mark, cls] = ENGINE_RESULT[g.result];
          return (
            <Link key={g.id} to={`/games/${g.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[.03]">
              <span className={`w-8 shrink-0 rounded-md py-1 text-center text-xs font-black ${cls}`}>{mark}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold">
                  {g.myColor === 'white' ? '♔' : '♚'} vs {g.opp.name}
                </div>
                <div className="truncate text-xs text-slate-500">
                  {g.ecoName} · {Math.ceil(g.sans.length / 2)} moves · {new Date(g.endTime * 1000).toLocaleDateString()}
                  {!analyses[g.id] && ' · not analysed yet'}
                </div>
              </div>
              <PhaseChips game={g} evals={analyses[g.id]} />
              <button
                className="rounded px-2 py-1 text-slate-500 hover:bg-white/10 hover:text-rose-300"
                title="Delete game"
                onClick={(e) => {
                  e.preventDefault();
                  if (confirm('Delete this game?')) deleteEngineGame(g.id);
                }}
              >
                ✕
              </button>
            </Link>
          );
        })}
      </div>
      {engineGames.length > count && (
        <button className="btn-ghost mt-2 w-full text-sm" onClick={() => setCount(count + 10)}>
          Show more
        </button>
      )}
    </section>
  );
}
