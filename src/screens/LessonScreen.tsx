import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import LineTrainer from '../components/LineTrainer';
import Explorer from '../components/Explorer';
import { Stars } from '../components/ui';
import { findLesson } from '../data/openings';
import { TIER_LABEL, type Trap } from '../data/schema';
import { type LessonMode, XP } from '../logic/scoring';
import { useProgress } from '../store/progress';
import { useIsMobile } from '../hooks/useIsMobile';
import { playOnPath } from '../logic/playOn';

type Tab = LessonMode | 'explore';

const MODES: { id: Tab; label: string; desc: string }[] = [
  { id: 'learn', label: '1 · Learn', desc: 'Step through the moves with the coach' },
  { id: 'practice', label: '2 · Practice', desc: 'Play the moves yourself, with hints' },
  { id: 'recall', label: '3 · Recall', desc: 'No hints. Make at most 1 mistake for 3 stars' },
  { id: 'explore', label: '🧭 Explore', desc: 'Try your own moves with the engine, eval bar and threats' },
];

export default function LessonScreen() {
  const { lessonId = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const found = findLesson(lessonId);
  const rawTab = params.get('mode');
  // An unknown ?mode= (old or hand-typed link) falls back to Learn instead of reaching the trainer and the saved progress.
  const tab: Tab = MODES.some((m) => m.id === rawTab) ? (rawTab as Tab) : 'learn';
  const mode: LessonMode = tab === 'explore' ? 'learn' : tab;
  const [result, setResult] = useState<{ mistakes: number; mode: LessonMode } | null>(null);
  const [runKey, setRunKey] = useState(0);
  const progress = useProgress((s) => s.lessons[lessonId]);
  const completeLesson = useProgress((s) => s.completeLesson);
  const addXp = useProgress((s) => s.addXp);
  const mobile = useIsMobile();
  // A result belongs to the run it came from: clear it when the mode changes (tab, link or back button).
  useEffect(() => setResult(null), [tab, lessonId]);

  if (!found) return <div className="p-10 text-center">Lesson not found.</div>;
  const { opening, level, lesson, siblings, next } = found;
  const trap = level ? null : (lesson as Trap);

  function setMode(m: Tab) {
    setResult(null);
    setParams({ mode: m });
  }

  function onFinish(mistakes: number) {
    const prev = useProgress.getState().lessons[lessonId];
    const before = prev?.stars ?? 0;
    // Full XP the first time a mode is finished: checked before completeLesson records it as done.
    const firstTime = !prev?.done.includes(mode);
    completeLesson(lessonId, mode, mistakes);
    addXp(firstTime ? XP.lessonComplete : 5);
    const after = useProgress.getState().lessons[lessonId]?.stars ?? 0;
    if (after > before) confetti({ particleCount: 80 + after * 40, spread: 70, origin: { y: 0.7 } });
    setResult({ mistakes, mode });
  }

  const nextMode: LessonMode | null = mode === 'learn' ? 'practice' : mode === 'practice' ? 'recall' : null;
  const playOn = (sans: string[]) => navigate(playOnPath(sans, opening.side, `/lesson/${lesson.id}?mode=${tab}`));

  // The main follow-up goes in the pinned button row (no scrolling to reach it); the card keeps the extras.
  let nextAction: { label: string; onClick: () => void } | undefined;
  if (result) {
    if (nextMode) nextAction = { label: `${MODES.find((m) => m.id === nextMode)?.label.slice(4)} →`, onClick: () => setMode(nextMode) };
    else if (next) nextAction = { label: `Next ${level ? 'lesson' : 'trap'} ▶`, onClick: () => navigate(`/lesson/${next.id}`) };
    else if (level) nextAction = { label: 'Checkpoint 🏁', onClick: () => navigate(`/quiz/${opening.id}/${level.tier}`) };
    else nextAction = { label: 'All traps ↩', onClick: () => navigate(`/opening/${opening.id}`) };
  }

  const footer = result ? (
    <div className="card animate-pop p-3 text-center lg:p-4">
      <div className="flex items-center justify-center gap-3">
        <span className="text-xs uppercase tracking-wider text-slate-400">{MODES.find((m) => m.id === result.mode)?.label} complete</span>
        <Stars count={progress?.stars ?? 0} size="text-2xl" />
      </div>
      {result.mode !== 'learn' && (
        <div className={`mt-1 text-sm ${result.mistakes === 0 ? 'text-emerald-300' : 'text-slate-300'}`}>
          {result.mistakes === 0 ? 'Flawless — no mistakes!' : `${result.mistakes} mistake${result.mistakes > 1 ? 's' : ''}`}
        </div>
      )}
      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
        <button
          className="chip hover:bg-white/10"
          onClick={() => {
            setResult(null);
            setRunKey((k) => k + 1);
          }}
        >
          ↻ Again
        </button>
        <button className="chip hover:bg-white/10" onClick={() => setMode('explore')}>
          🧭 Explore
        </button>
      </div>
    </div>
  ) : null;

  const tabs = (compact: boolean) => (
    <div className="flex gap-1 rounded-xl bg-ink-800 p-1">
      {MODES.map((m) => (
        <button
          key={m.id}
          className={`tab ${compact ? 'px-1 py-1.5 text-xs' : ''} ${tab === m.id ? 'tab-active' : ''}`}
          onClick={() => setMode(m.id)}
          title={m.desc}
        >
          {compact ? m.label.replace(/^\d · /, '') : m.label}
          {m.id !== 'explore' && progress?.done.includes(m.id) && <span className="ml-1 text-emerald-400">✓</span>}
        </button>
      ))}
    </div>
  );

  const header = mobile ? (
    <>
      <div className="flex items-center gap-2">
        <Link to={`/opening/${opening.id}`} className="btn-ghost shrink-0 px-2.5 py-1.5 text-sm" aria-label={`Back to ${opening.name}`}>
          ←
        </Link>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[10px] uppercase tracking-wider text-lotus-300">
            {level ? `${TIER_LABEL[level.tier]} · ${siblings.indexOf(lesson) + 1}/${siblings.length}` : `🪤 ${trap?.kind === 'punish' ? 'Punish the mistake' : 'Don’t fall for it'}`}
          </div>
          <h1 className="truncate text-base font-extrabold leading-tight">{lesson.title}</h1>
        </div>
        <Stars count={progress?.stars ?? 0} size="text-base" />
      </div>
      {tabs(true)}
    </>
  ) : (
    <>
      <div className="flex items-center gap-3">
        <Link to={`/opening/${opening.id}`} className="btn-ghost px-3 py-2 text-sm">
          ← {opening.name}
        </Link>
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-wider text-lotus-300">
            {level ? `${TIER_LABEL[level.tier]} · Lesson` : '🪤 Trap'} {siblings.indexOf(lesson) + 1}/{siblings.length}
            {trap && (
              <span className={`ml-2 rounded px-1.5 py-0.5 normal-case ${trap.kind === 'punish' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>
                {trap.kind === 'punish' ? 'Punish the mistake' : 'Don’t fall for it'}
              </span>
            )}
          </div>
          <h1 className="truncate text-2xl font-extrabold">{lesson.title}</h1>
        </div>
        <div className="ml-auto">
          <Stars count={progress?.stars ?? 0} size="text-2xl" />
        </div>
      </div>
      {tabs(false)}
    </>
  );

  return tab === 'explore' ? (
    <Explorer key={lesson.id} lesson={lesson} opening={opening} side={opening.side} top={header} onPlayOn={playOn} />
  ) : (
    <LineTrainer
      key={`${lesson.id}-${mode}-${runKey}`}
      lesson={lesson}
      side={opening.side}
      mode={mode}
      onFinish={onFinish}
      footer={footer}
      nextAction={nextAction}
      onPlayOn={playOn}
      top={header}
    />
  );
}
