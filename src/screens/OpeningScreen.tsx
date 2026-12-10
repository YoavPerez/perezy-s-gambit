import { Link, useParams } from 'react-router-dom';
import { findOpening } from '../data/openings';
import { TIER_LABEL } from '../data/schema';
import { tierUnlocked } from '../logic/scoring';
import { levelCleared, quizKey, useProgress } from '../store/progress';
import { Stars } from '../components/ui';
import { matchRepertoire, scoreRate, winRate } from '../logic/gameReview';
import { useGames } from '../store/games';
import { ROUND, puzzlesFor } from '../logic/puzzles';

const TIER_ICON = { beginner: '🌱', intermediate: '⚔️', advanced: '🔥', pro: '👑' } as const;
const TIER_COLOR = {
  beginner: 'from-emerald-500 to-teal-500',
  intermediate: 'from-sky-500 to-indigo-500',
  advanced: 'from-orange-500 to-rose-500',
  pro: 'from-fuchsia-500 to-violet-600',
} as const;

export default function OpeningScreen() {
  const { openingId = '' } = useParams();
  const opening = findOpening(openingId);
  const lessons = useProgress((s) => s.lessons);
  const quizzes = useProgress((s) => s.quizzes);
  const updated = useProgress((s) => s.updated);
  const games = useGames((s) => s.games);
  const bests = useProgress((s) => s.bests);
  if (!opening) return <div className="p-10 text-center">Opening not found.</div>;

  // A level counts once its checkpoint quiz is passed and its level drill is cleared.
  const passed = (t: (typeof opening.levels)[number]['tier']) => levelCleared(quizzes[quizKey(opening.id, t)]);
  const allPassed = opening.levels.every((l) => passed(l.tier));

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-4 sm:py-8">
      <Link to="/" className="btn-ghost mb-4 px-3 py-2 text-sm">
        ← All openings
      </Link>
      <section className="card mb-6 p-4 sm:mb-8 sm:p-6">
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex-1">
            <div className="text-xs uppercase tracking-wider text-lotus-300">
              {opening.side === 'white' ? '♔ White' : '♚ Black'} · {opening.group} · {opening.eco}
            </div>
            <h1 className="mt-1 text-3xl font-black">{opening.name}</h1>
            <div className="mt-1 font-mono text-sm text-slate-400">{opening.moves}</div>
            <p className="mt-3 text-slate-300">{opening.summary}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {opening.ideas.map((idea) => (
            <div key={idea} className="flex gap-2 rounded-xl bg-white/[.03] px-3 py-2 text-sm text-slate-300">
              <span className="text-lotus-400">◆</span>
              {idea}
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={`/drill/drill?opening=${opening.id}`} className="btn-ghost px-3 py-2 text-sm">
            🎯 Drill this opening
          </Link>
          <Link to={`/drill/trial?opening=${opening.id}`} className="btn-ghost px-3 py-2 text-sm">
            ⏱ Time Trial
          </Link>
        </div>
        <ChessComRecord openingId={opening.id} games={games} />
      </section>

      {!!opening.traps?.length && (
        <section className="mb-10">
          <h2 className="text-xl font-extrabold">🪤 Traps &amp; tricks</h2>
          <p className="mb-3 text-sm text-slate-400">
            Famous traps in this opening — ones to spring on your opponent, and ones to sidestep. Always unlocked.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {opening.traps.map((t) => (
              <Link
                key={t.id}
                to={`/lesson/${t.id}`}
                className="card flex min-w-0 items-center gap-3 p-3 transition hover:-translate-y-0.5 hover:border-lotus-400/30"
              >
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg ${
                    t.kind === 'punish' ? 'bg-emerald-500/15' : 'bg-amber-500/15'
                  }`}
                  title={t.kind === 'punish' ? 'Punish the mistake' : 'Don’t fall for it'}
                >
                  {t.kind === 'punish' ? '⚡' : '🛡'}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold">{t.title}</div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Stars count={lessons[t.id]?.stars ?? 0} size="text-sm" />
                    {updated[t.id] ? <UpdatedTag /> : t.kind === 'punish' ? 'Punish the mistake' : 'Don’t fall for it'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {puzzlesFor(opening.id).length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-extrabold">⚡ Punish the slip</h2>
          <p className="mb-3 text-sm text-slate-400">
            Positions from this opening where the opponent leaves the line with a natural-looking move that loses. Find the
            refutation. Always unlocked.
          </p>
          <Link
            to={`/quiz/${opening.id}/puzzles`}
            className="card flex min-w-0 items-center gap-3 p-3 transition hover:-translate-y-0.5 hover:border-lotus-400/30 sm:max-w-md"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-lg">⚡</div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold">
                {Math.min(ROUND, puzzlesFor(opening.id).length)} puzzles
                <span className="font-normal text-slate-400"> from {puzzlesFor(opening.id).length}, checked by Stockfish</span>
              </div>
              <div className="text-xs text-slate-400">
                {bests[`puzzles:${opening.id}`] ? `Best: ${bests[`puzzles:${opening.id}`]} solved` : 'Not tried yet'}
              </div>
            </div>
          </Link>
        </section>
      )}

      <div className="relative">
        <div className="absolute bottom-0 left-5 top-0 w-1 sm:left-7 rounded bg-gradient-to-b from-emerald-500/40 via-indigo-500/40 to-fuchsia-500/40" />
        {opening.levels.map((level) => {
          const unlocked = tierUnlocked(level.tier, passed);
          const q = quizzes[quizKey(opening.id, level.tier)];
          return (
            <section key={level.tier} className={`relative mb-8 pl-14 sm:mb-10 sm:pl-20 ${unlocked ? '' : 'opacity-50'}`}>
              <div
                className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl shadow-lg ${TIER_COLOR[level.tier]}`}
              >
                {unlocked ? TIER_ICON[level.tier] : '🔒'}
              </div>
              <h2 className="text-xl font-extrabold">{TIER_LABEL[level.tier]}</h2>
              <p className="mb-3 text-sm text-slate-400">
                {unlocked ? `${level.lessons.length} lessons · checkpoint quiz · level drill` : 'Clear the previous checkpoint to unlock'}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {level.lessons.map((lesson, k) => {
                  const lp = lessons[lesson.id];
                  const inner = (
                    <>
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink-600 font-bold">{k + 1}</div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">{lesson.title}</div>
                        <div className="flex items-center gap-2 text-xs">
                          <Stars count={lp?.stars ?? 0} size="text-sm" />
                          {updated[lesson.id] && <UpdatedTag />}
                        </div>
                      </div>
                    </>
                  );
                  return unlocked ? (
                    <Link
                      key={lesson.id}
                      to={`/lesson/${lesson.id}`}
                      className="card flex min-w-0 items-center gap-3 p-3 transition hover:-translate-y-0.5 hover:border-lotus-400/30"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div key={lesson.id} className="card flex min-w-0 cursor-not-allowed items-center gap-3 p-3">
                      {inner}
                    </div>
                  );
                })}
              </div>
              {unlocked ? (
                <Link
                  to={`/quiz/${opening.id}/${level.tier}`}
                  className={`mt-3 flex items-center gap-3 rounded-2xl border-2 border-dashed p-4 transition hover:bg-white/[.03] ${
                    q?.passed ? 'border-emerald-400/40' : 'border-lotus-400/40'
                  }`}
                >
                  <span className="text-3xl">{q?.passed ? '🏆' : '🏁'}</span>
                  <div className="flex-1">
                    <div className="font-bold">{TIER_LABEL[level.tier]} Checkpoint</div>
                    <div className="text-xs text-slate-400">
                      {q ? `Best: ${Math.round(q.best * 100)}% · ${q.attempts} attempt${q.attempts > 1 ? 's' : ''}` : 'Test yourself — 70% to pass'}
                    </div>
                  </div>
                  <Stars count={q?.stars ?? 0} size="text-xl" />
                </Link>
              ) : null}
              {unlocked && q?.passed && (
                <Link
                  to={`/drill/level?opening=${opening.id}&tier=${level.tier}`}
                  className={`mt-2 flex items-center gap-3 rounded-2xl border-2 border-dashed p-4 transition hover:bg-white/[.03] ${
                    levelCleared(q) ? 'border-emerald-400/40' : 'border-lotus-400/60 bg-lotus-500/5'
                  }`}
                >
                  <span className="text-3xl">{levelCleared(q) ? '✅' : '🎯'}</span>
                  <div className="flex-1">
                    <div className="font-bold">{TIER_LABEL[level.tier]} Level drill</div>
                    <div className="text-xs text-slate-400">
                      {levelCleared(q)
                        ? 'Cleared. Play it again any time.'
                        : `Last step: all ${level.lessons.length} lines from memory, no mistakes, to unlock the next level`}
                    </div>
                  </div>
                </Link>
              )}
              {unlocked ? null : (
                <div className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-dashed border-white/10 p-4">
                  <span className="text-3xl">🔒</span>
                  <div className="font-bold text-slate-400">{TIER_LABEL[level.tier]} Checkpoint</div>
                </div>
              )}
            </section>
          );
        })}
        <section className={`relative pl-14 sm:pl-20 ${allPassed ? '' : 'opacity-50'}`}>
          <div className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl shadow-lg">
            🎓
          </div>
          <h2 className="text-xl font-extrabold">Final Exam</h2>
          <p className="mb-3 text-sm text-slate-400">15 mixed questions from every level.</p>
          {allPassed ? (
            <Link to={`/quiz/${opening.id}/exam`} className="btn-primary">
              Start the exam
            </Link>
          ) : (
            <div className="text-sm text-slate-500">Clear all four checkpoints (quiz and level drill) to unlock.</div>
          )}
        </section>
      </div>
    </div>
  );
}

function ChessComRecord({ openingId, games }: { openingId: string; games: ReturnType<typeof useGames.getState>['games'] }) {
  const mine = games.filter((g) => matchRepertoire(g.sans, g.myColor)?.id === openingId);
  if (!mine.length) return null;
  const wins = mine.filter((g) => g.result === 'win').length;
  const draws = mine.filter((g) => g.result === 'draw').length;
  const rec = { games: mine.length, wins, draws };
  return (
    <Link
      to={`/games?opening=${openingId}`}
      className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-white/[.03] px-4 py-3 text-sm hover:bg-white/[.06]"
    >
      <span className="text-slate-400">Your chess.com record</span>
      <b>
        {wins}W {draws}D {mine.length - wins - draws}L
      </b>
      <span className="chip">{Math.round(winRate(rec) * 100)}% wins</span>
      <span className="chip">{Math.round(scoreRate(rec) * 100)}% score</span>
      <span className="ml-auto text-lotus-300">Review games →</span>
    </Link>
  );
}

function UpdatedTag() {
  return (
    <span className="truncate text-amber-300" title="The moves of this line were corrected — play it again">
      🔄 Line updated
    </span>
  );
}
