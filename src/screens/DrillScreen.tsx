import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import LineTrainer from '../components/LineTrainer';
import { findLesson, OPENINGS } from '../data/openings';
import { TIERS, TIER_LABEL } from '../data/schema';
import {
  DRILL_MODES,
  type DrillMode,
  MIN_LINES,
  TRIAL_START_MS,
  afterLine,
  bestKey,
  clockRate,
  formatClock,
  levelDrillCleared,
  nextBatch,
  tick,
} from '../logic/drill';
import { shuffle } from '../logic/quiz';
import { XP } from '../logic/scoring';
import { play } from '../logic/sound';
import { quizKey, useProgress } from '../store/progress';
import { useIsMobile } from '../hooks/useIsMobile';

/** Pause between a finished line and the next one (the trial clock is stopped meanwhile). */
const NEXT_DELAY_MS = 700;
/** XP per line cleared, on top of the usual XP per move. */
const XP_PER_LINE = 3;

type Phase = 'ready' | 'running' | 'over';

export default function DrillScreen() {
  const { mode: rawMode } = useParams();
  const mode: DrillMode = rawMode === 'trial' ? 'trial' : rawMode === 'level' ? 'level' : 'drill';
  const [params] = useSearchParams();
  const openingId = params.get('opening');
  const opening = openingId ? OPENINGS.find((o) => o.id === openingId) : undefined;
  /** Level drill only: the level whose lines are played (all of them, once each). */
  const level = mode === 'level' ? opening?.levels.find((l) => l.tier === params.get('tier')) : undefined;
  const isLevel = mode === 'level';
  const quizPassed = useProgress((s) => (level && opening ? !!s.quizzes[quizKey(opening.id, level.tier)]?.passed : false));
  const recordLevelDrill = useProgress((s) => s.recordLevelDrill);
  const navigate = useNavigate();
  const [cleared, setCleared] = useState(false);
  const info = DRILL_MODES[mode];
  const key = bestKey(mode, opening?.id);
  const best = useProgress((s) => s.bests[key] ?? 0);
  const recordBest = useProgress((s) => s.recordBest);
  const addXp = useProgress((s) => s.addXp);
  const mobile = useIsMobile();

  // Lines you've practised (they have a review card), from one opening or all of them. Fixed for the visit.
  const [pool] = useState(() =>
    isLevel
      ? (level?.lessons.map((l) => l.id) ?? [])
      : Object.keys(useProgress.getState().cards).filter((id) => {
      const f = findLesson(id);
      return f && (!opening || f.opening.id === opening.id);
    }),
  );

  const [phase, setPhase] = useState<Phase>('ready');
  const [run, setRun] = useState(0);
  const [queue, setQueue] = useState<string[]>([]);
  const [pos, setPos] = useState(0);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(TRIAL_START_MS);
  /** Between lines: the line is done and the next one is about to load. */
  const [between, setBetween] = useState(false);
  const [newBest, setNewBest] = useState(false);
  const scoreRef = useRef(0);
  scoreRef.current = score;
  /** Set as soon as the run ends, so it's scored once even if the clock and a mistake end it together. */
  const ended = useRef(false);

  function start() {
    setQueue(nextBatch(pool, undefined, shuffle));
    setPos(0);
    setScore(0);
    setLeft(TRIAL_START_MS);
    setBetween(false);
    setNewBest(false);
    setCleared(false);
    ended.current = false;
    setRun((r) => r + 1);
    setPhase('running');
  }

  function end(finalScore: number) {
    if (ended.current) return;
    ended.current = true;
    play(finalScore > 0 ? 'success' : 'wrong');
    if (finalScore > 0) addXp(finalScore * XP_PER_LINE);
    if (!isLevel) setNewBest(recordBest(key, finalScore));
    setPhase('over');
  }

  /** Level drill: every line played without a mistake. */
  function clearLevel(finalScore: number) {
    if (ended.current || !opening || !level) return;
    ended.current = true;
    addXp(finalScore * XP_PER_LINE + XP.quizPassed);
    recordLevelDrill(opening.id, level.tier);
    play('levelUp');
    confetti({ particleCount: 180, spread: 100, origin: { y: 0.6 } });
    setCleared(true);
    setPhase('over');
  }

  // The trial clock: runs while a line is in play, stops between lines and while the app is in the background.
  const ticking = mode === 'trial' && phase === 'running' && !between;
  useEffect(() => {
    if (!ticking) return;
    let last = performance.now();
    const t = setInterval(() => {
      const now = performance.now();
      const dt = document.hidden ? 0 : now - last;
      last = now;
      setLeft((l) => tick(l, dt, scoreRef.current));
    }, 100);
    return () => clearInterval(t);
  }, [ticking]);

  useEffect(() => {
    if (ticking && left <= 0) end(scoreRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ticking, left]);

  const id = queue[pos];
  const found = useMemo(() => (id ? findLesson(id) : null), [id]);

  const minLines = isLevel ? 1 : MIN_LINES;
  const nextTier = level && TIERS[TIERS.indexOf(level.tier) + 1];
  if (pool.length < minLines || phase === 'ready' || !found) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center">
        <div className="text-6xl">{info.icon}</div>
        <h1 className="mt-4 text-3xl font-black">
          {info.name}
          {opening && (
            <span className="block text-lg font-bold text-slate-400">
              {opening.name}
              {level && ` · ${TIER_LABEL[level.tier]}`}
            </span>
          )}
        </h1>
        <p className="mt-2 text-slate-400">{info.blurb}</p>
        {isLevel ? (
          !level ? (
            <p className="mt-4 text-sm text-amber-300">This level doesn't exist.</p>
          ) : (
            <p className="mt-4 text-sm text-slate-300">
              {pool.length} line{pool.length > 1 ? 's' : ''} to play.{' '}
              {quizPassed
                ? nextTier
                  ? `Clear them all to unlock the ${TIER_LABEL[nextTier]} level.`
                  : 'Clear them all to unlock the Final Exam.'
                : `Pass the ${TIER_LABEL[level.tier]} checkpoint quiz first; until then this is practice only.`}
            </p>
          )
        ) : pool.length < MIN_LINES ? (
          <p className="mt-4 text-sm text-amber-300">
            Practise at least {MIN_LINES} lines{opening ? ' of this opening' : ''} first: lines join {info.name} once you finish
            them in Practice or Recall.
          </p>
        ) : (
          <p className="mt-4 text-sm text-slate-300">
            {pool.length} line{pool.length > 1 ? 's' : ''} you've practised{best > 0 && <> · Best: <b className="text-amber-300">{best}</b></>}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {pool.length >= minLines && (
            <button className="btn-primary" onClick={start}>
              Start {info.name}
            </button>
          )}
          <Link to={opening ? `/opening/${opening.id}` : '/'} className="btn-ghost">
            {opening ? '← Back to the opening' : 'Home'}
          </Link>
        </div>
      </div>
    );
  }

  const { opening: lineOpening, lesson } = found;

  function onFinish(mistakes: number) {
    if (ended.current) return;
    const clean = mode !== 'trial' || mistakes === 0;
    const s = clean ? score + 1 : score;
    setScore(s);
    if (isLevel && levelDrillCleared(s, pool.length)) {
      clearLevel(s);
      return;
    }
    if (mode === 'trial') setLeft((l) => afterLine(l, mistakes === 0));
    setBetween(true);
    setTimeout(() => {
      setBetween(false);
      if (pos + 1 < queue.length) setPos(pos + 1);
      else {
        // Another shuffled pass over the pool.
        setQueue(nextBatch(pool, id, shuffle));
        setPos(0);
      }
    }, NEXT_DELAY_MS);
  }

  const result =
    phase === 'over' && isLevel
      ? cleared
        ? {
            title: 'Level cleared!',
            text: (
              <>
                You played all <b className="text-lotus-300">{pool.length}</b> lines without a mistake.{' '}
                {quizPassed && (nextTier ? `The ${TIER_LABEL[nextTier]} level is unlocked!` : 'The Final Exam is unlocked!')}
              </>
            ),
            label: 'Back to the map →',
            onClick: () => navigate(`/opening/${opening!.id}`),
          }
        : {
            title: 'Start over',
            text: (
              <>
                That move ends the run after <b className="text-lotus-300">{score}</b> of {pool.length} lines. Every line has to
                be clean in one run.
              </>
            ),
            label: '↻ Try again',
            onClick: start,
          }
      : phase === 'over'
      ? {
          title: mode === 'drill' ? 'Run over' : "Time's up!",
          text: (
            <>
              {mode === 'drill' ? 'That move ends the run' : 'The clock ran out'}: you cleared{' '}
              <b className="text-lotus-300">{score}</b> line{score === 1 ? '' : 's'}.{' '}
              {newBest ? <b className="text-amber-300">🏆 New personal best!</b> : best > 0 && <>Your best is {best}.</>}
            </>
          ),
          label: '↻ Play again',
          onClick: start,
        }
      : undefined;

  const low = mode === 'trial' && left < 10_000;
  return (
    <LineTrainer
      key={`${run}-${pos}-${id}`}
      lesson={lesson}
      side={lineOpening.side}
      mode="recall"
      onFinish={onFinish}
      onMistake={mode !== 'trial' ? () => end(score) : undefined}
      over={result}
      top={
        <div className="flex min-w-0 items-center gap-2">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] uppercase tracking-wider text-lotus-300 lg:text-xs">
              {info.icon} {info.name} ·{' '}
              {isLevel ? (
                <>
                  Line <b className="text-white">{Math.min(score + 1, pool.length)}</b> / {pool.length}
                </>
              ) : (
                <>
                  Score <b className="text-white">{score}</b>
                  {best > 0 && <span className="text-slate-400"> · Best {best}</span>}
                </>
              )}
            </div>
            <h1 className={`truncate font-extrabold leading-tight ${mobile ? 'text-base' : 'text-2xl'}`}>
              {lineOpening.name}: <span className="text-slate-300">{lesson.title}</span>
            </h1>
          </div>
          {mode === 'trial' && (
            <div
              className={`shrink-0 rounded-lg px-2 py-1 text-center font-mono font-bold tabular-nums ${mobile ? 'text-lg' : 'text-2xl'} ${
                low ? 'bg-rose-500/20 text-rose-300' : 'bg-white/5 text-white'
              }`}
              aria-label="Time left"
            >
              {formatClock(left)}
              <div className="text-[9px] font-normal text-slate-400">×{clockRate(score).toFixed(1)}</div>
            </div>
          )}
        </div>
      }
    />
  );
}
