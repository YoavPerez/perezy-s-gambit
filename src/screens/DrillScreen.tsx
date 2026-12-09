import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import LineTrainer from '../components/LineTrainer';
import { findLesson, OPENINGS } from '../data/openings';
import {
  DRILL_MODES,
  type DrillMode,
  MIN_LINES,
  TRIAL_START_MS,
  afterLine,
  bestKey,
  clockRate,
  formatClock,
  nextBatch,
  tick,
} from '../logic/drill';
import { shuffle } from '../logic/quiz';
import { play } from '../logic/sound';
import { useProgress } from '../store/progress';
import { useIsMobile } from '../hooks/useIsMobile';

/** Pause between a finished line and the next one (the trial clock is stopped meanwhile). */
const NEXT_DELAY_MS = 700;
/** XP per line cleared, on top of the usual XP per move. */
const XP_PER_LINE = 3;

type Phase = 'ready' | 'running' | 'over';

export default function DrillScreen() {
  const { mode: rawMode } = useParams();
  const mode: DrillMode = rawMode === 'trial' ? 'trial' : 'drill';
  const [params] = useSearchParams();
  const openingId = params.get('opening');
  const opening = openingId ? OPENINGS.find((o) => o.id === openingId) : undefined;
  const info = DRILL_MODES[mode];
  const key = bestKey(mode, opening?.id);
  const best = useProgress((s) => s.bests[key] ?? 0);
  const recordBest = useProgress((s) => s.recordBest);
  const addXp = useProgress((s) => s.addXp);
  const mobile = useIsMobile();

  // Lines you've practised (they have a review card), from one opening or all of them. Fixed for the visit.
  const [pool] = useState(() =>
    Object.keys(useProgress.getState().cards).filter((id) => {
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
    ended.current = false;
    setRun((r) => r + 1);
    setPhase('running');
  }

  function end(finalScore: number) {
    if (ended.current) return;
    ended.current = true;
    play(finalScore > 0 ? 'success' : 'wrong');
    if (finalScore > 0) addXp(finalScore * XP_PER_LINE);
    setNewBest(recordBest(key, finalScore));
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

  if (pool.length < MIN_LINES || phase === 'ready' || !found) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center">
        <div className="text-6xl">{info.icon}</div>
        <h1 className="mt-4 text-3xl font-black">
          {info.name}
          {opening && <span className="block text-lg font-bold text-slate-400">{opening.name}</span>}
        </h1>
        <p className="mt-2 text-slate-400">{info.blurb}</p>
        {pool.length < MIN_LINES ? (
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
          {pool.length >= MIN_LINES && (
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
    const cleared = mode === 'drill' || mistakes === 0;
    const s = cleared ? score + 1 : score;
    setScore(s);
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
    phase === 'over'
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
      onMistake={mode === 'drill' ? () => end(score) : undefined}
      over={result}
      top={
        <div className="flex min-w-0 items-center gap-2">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] uppercase tracking-wider text-lotus-300 lg:text-xs">
              {info.icon} {info.name} · Score <b className="text-white">{score}</b>
              {best > 0 && <span className="text-slate-400"> · Best {best}</span>}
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
