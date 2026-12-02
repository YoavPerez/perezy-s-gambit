import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LineTrainer from '../components/LineTrainer';
import { findLesson } from '../data/openings';
import { SESSION_CAP, dueIds, pickExtra, requeue } from '../logic/reviewQueue';
import { XP } from '../logic/scoring';
import { shuffle } from '../logic/quiz';
import { useProgress } from '../store/progress';
import { useIsMobile } from '../hooks/useIsMobile';
import { playOnPath } from '../logic/playOn';

interface Session {
  extra: boolean;
  queue: string[];
  seen: Set<string>;
  pos: number;
  total: { lines: number; clean: number };
}
/** A session left for ⚔ Play on, picked up again when you come back (kept in memory only). */
let paused: Session | null = null;

export default function ReviewScreen() {
  const cards = useProgress((s) => s.cards);
  const reviewLine = useProgress((s) => s.reviewLine);
  const addXp = useProgress((s) => s.addXp);
  const updated = useProgress((s) => s.updated);
  const starred = useProgress((s) => s.starred);
  const [resume] = useState(() => {
    const p = paused;
    paused = null;
    return p;
  });
  const [extra, setExtra] = useState(resume?.extra ?? false);
  // The session's queue is fixed when it starts (so reviewed cards don't vanish mid-session), capped, and grows
  // only when a line you got wrong is put back for another try.
  const [queue, setQueue] = useState(() => resume?.queue ?? dueIds(cards).filter((id) => findLesson(id)).slice(0, SESSION_CAP));
  const [seen, setSeen] = useState<Set<string>>(() => resume?.seen ?? new Set());
  const [pos, setPos] = useState(resume?.pos ?? 0);
  const [result, setResult] = useState<number | null>(null);
  const [total, setTotal] = useState(resume?.total ?? { lines: 0, clean: 0 });
  const navigate = useNavigate();
  const mobile = useIsMobile();

  const id = queue[pos];
  const found = id ? findLesson(id) : null;
  const retry = !!id && queue.indexOf(id) < pos;

  function start(ids: string[], asExtra: boolean) {
    setExtra(asExtra);
    setQueue(ids);
    setPos(0);
    setResult(null);
  }

  if (!found) {
    const any = Object.keys(cards).length > 0;
    // Lines still due that this session didn't include (over the cap).
    const waiting = extra ? [] : dueIds(cards, Date.now(), seen).filter((x) => findLesson(x));
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="text-6xl">{total.lines ? '🎉' : '🧘'}</div>
        <h1 className="mt-4 text-3xl font-black">{total.lines ? 'Review complete!' : 'All caught up'}</h1>
        <p className="mt-2 text-slate-400">
          {total.lines
            ? `You reviewed ${total.lines} line${total.lines > 1 ? 's' : ''}, ${total.clean} without a mistake.${
                waiting.length ? ` ${waiting.length} more ${waiting.length > 1 ? 'are' : 'is'} due.` : ''
              }`
            : any
              ? 'No lines are due right now. Come back tomorrow — or keep sharpening with an extra round.'
              : 'Lines enter your review deck after you practise them in a lesson.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {waiting.length > 0 ? (
            <button className="btn-primary" onClick={() => start(waiting.slice(0, SESSION_CAP), false)}>
              Keep going ({Math.min(waiting.length, SESSION_CAP)} more)
            </button>
          ) : (
            any && (
              <button
                className="btn-primary"
                onClick={() => {
                  const ids = Object.keys(cards).filter((x) => findLesson(x));
                  start(pickExtra(ids, (x) => starred.includes(findLesson(x)!.opening.id), 10, shuffle), true);
                }}
              >
                Extra practice (10 random lines)
              </button>
            )
          )}
          <Link to="/" className="btn-ghost">
            Home
          </Link>
        </div>
      </div>
    );
  }

  const { opening, lesson } = found;

  /** Continue from a position against Stockfish; the session waits, at the next line if this one is done. */
  function playOn(sans: string[]) {
    paused = { extra, queue, seen, total, pos: result !== null ? pos + 1 : pos };
    navigate(playOnPath(sans, opening.side, '/review'));
  }

  function onFinish(mistakes: number) {
    if (!extra) reviewLine(lesson.id, mistakes, retry);
    addXp(XP.reviewLine);
    if (!retry) setTotal((t) => ({ lines: t.lines + 1, clean: t.clean + (mistakes === 0 ? 1 : 0) }));
    setSeen((s) => new Set(s).add(lesson.id));
    // Get it right once before the session ends: a line with mistakes comes back a few lines later.
    if (mistakes > 0) setQueue((q) => requeue(q, pos, lesson.id));
    setResult(mistakes);
  }

  return (
      <LineTrainer
        key={lesson.id + pos}
        lesson={lesson}
        side={opening.side}
        mode="recall"
        onFinish={onFinish}
        onPlayOn={playOn}
        top={
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-wider text-lotus-300 lg:text-xs">
              🧠 {extra ? 'Extra practice' : 'Daily review'} · {pos + 1} / {queue.length}
              {retry && <span className="text-sky-300"> · 🔁 another try</span>}
              {updated[lesson.id] && <span className="text-amber-300"> · 🔄 line updated</span>}
            </div>
            <h1 className={`truncate font-extrabold leading-tight ${mobile ? 'text-base' : 'text-2xl'}`}>
              {opening.name}: <span className="text-slate-300">{lesson.title}</span>
            </h1>
          </div>
        }
        footer={
          result !== null && (
            <div className="card animate-pop p-3 text-center text-sm text-slate-300">
              {result === 0
                ? retry
                  ? 'Fixed! It will come back tomorrow to make sure it sticks.'
                  : 'Perfect recall! Next review pushed further out.'
                : `${result} mistake(s) — you'll get another try at this line in a few minutes.`}
            </div>
          )
        }
        nextAction={
          result !== null
            ? {
                label: pos + 1 < queue.length ? 'Next line →' : 'Finish',
                onClick: () => {
                  setResult(null);
                  setPos(pos + 1);
                },
              }
            : undefined
        }
      />
  );
}
