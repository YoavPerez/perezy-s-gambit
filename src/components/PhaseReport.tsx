import { useMemo } from 'react';
import type { Side } from '../data/schema';
import { moveLabel } from '../logic/gameReview';
import { PHASE_LABEL, type PhaseScore, gameReport, grade, phaseAdvice } from '../logic/phases';
import type { PlyEval } from '../store/games';

const TONE = {
  great: 'text-emerald-300',
  good: 'text-sky-300',
  ok: 'text-amber-300',
  bad: 'text-rose-300',
} as const;

const ICON = { opening: '📘', middlegame: '⚔️', endgame: '👑' } as const;

/** Opening / middlegame / endgame scores for both players, from a full engine analysis. */
export default function PhaseReport({
  fens,
  evals,
  myColor,
  sans,
  onJump,
}: {
  fens: string[];
  evals: PlyEval[];
  myColor: Side;
  sans?: string[];
  onJump: (ply: number) => void;
}) {
  const me = myColor === 'white' ? 'w' : 'b';
  const mine = useMemo(() => gameReport(fens, evals, me), [fens, evals, me]);
  const theirs = useMemo(() => gameReport(fens, evals, me === 'w' ? 'b' : 'w'), [fens, evals, me]);
  const played = mine.phases.filter((p) => p.score !== null && p.moves >= 2);
  const weakest = played.length > 1 ? played.reduce((a, b) => (b.score! < a.score! ? b : a)) : null;

  return (
    <div className="card space-y-3 p-4 text-sm">
      <div className="flex items-baseline justify-between">
        <span className="font-bold">Game report</span>
        {mine.overall !== null && (
          <span className="text-slate-400">
            Accuracy <b className={TONE[grade(mine.overall).tone]}>{mine.overall.toFixed(0)}%</b>
            {theirs.overall !== null && <> · opponent {theirs.overall.toFixed(0)}%</>}
          </span>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {mine.phases.map((p, i) => (
          <PhaseTile key={p.phase} p={p} opp={theirs.phases[i]} onJump={onJump} sans={sans} />
        ))}
      </div>
      {weakest && weakest.score! < 85 && (
        <div className="rounded-xl bg-white/[.03] px-3 py-2 text-slate-300">
          <b>Work on your {PHASE_LABEL[weakest.phase].toLowerCase()}.</b> {phaseAdvice(weakest)}
        </div>
      )}
    </div>
  );
}

function PhaseTile({ p, opp, onJump, sans }: { p: PhaseScore; opp: PhaseScore; onJump: (ply: number) => void; sans?: string[] }) {
  const g = p.score !== null ? grade(p.score) : null;
  return (
    <div className="flex flex-col items-center rounded-xl bg-white/[.03] px-2 py-3 text-center">
      <button className="text-[10px] uppercase tracking-wide text-slate-400 hover:text-white sm:text-[11px] sm:tracking-wider" onClick={() => onJump(p.start)} title="Jump to this phase">
        {ICON[p.phase]} {PHASE_LABEL[p.phase]}
      </button>
      {g && p.score !== null ? (
        <>
          <div className={`mt-1 text-2xl font-black ${TONE[g.tone]}`}>{Math.round(p.score)}</div>
          <div className={`text-xs font-semibold ${TONE[g.tone]}`}>{g.label}</div>
          <div className="mt-1 font-mono text-[11px] text-slate-400" title="inaccuracies · mistakes · blunders">
            <span className="text-amber-300">{p.inaccuracies}?!</span> <span className="text-orange-400">{p.mistakes}?</span>{' '}
            <span className="text-rose-400">{p.blunders}??</span>
          </div>
          {opp.score !== null && <div className="mt-1 text-[11px] text-slate-500">opp. {Math.round(opp.score)}</div>}
          {p.worst !== null && (p.mistakes + p.blunders > 0) && (
            <button className="mt-1 text-[11px] text-lotus-300 hover:underline" onClick={() => onJump(p.worst!)}>
              worst: {sans ? moveLabel(p.worst, sans[p.worst]) : `ply ${p.worst + 1}`}
            </button>
          )}
        </>
      ) : (
        <div className="mt-2 text-xs text-slate-500">not reached</div>
      )}
    </div>
  );
}
