import { useEffect, useMemo, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import Board from './Board';
import { EvalBoard, evalBoardSize } from './EvalBar';
import MoveInsight, { prevOf } from './MoveInsight';
import { Coach, MoveStrip } from './ui';
import BoardScreen from './BoardScreen';
import { useIsMobile } from '../hooks/useIsMobile';
import type { Lesson, Opening, Side } from '../data/schema';
import { formatScore } from '../engine/stockfish';
import { plyOf, pvToSan, threatLevel as levelOf, useAnalysis } from '../hooks/useAnalysis';
import { nullMoveFen } from '../logic/explain';
import { bookMovesAt, moveLabel } from '../logic/gameReview';
import { formatMoves, parseLine } from '../logic/pgn';
import { playMoveSound } from '../logic/sound';

const START = new Chess().fen();

/**
 * Free play from any point of a lesson: try your own moves (for either side) and see what the engine thinks,
 * what the opponent threatens, and whether the position is still covered by any of the opening's lessons.
 */
export default function Explorer({
  lesson,
  opening,
  side,
  top,
  onPlayOn,
}: {
  lesson: Lesson;
  opening: Opening;
  side: Side;
  /** Header rows above the board. */
  top?: React.ReactNode;
  /** Continue against Stockfish from the position on the board (SAN moves from the start). */
  onPlayOn?: (sans: string[]) => void;
}) {
  const mobile = useIsMobile();
  const lessonPlies = useMemo(() => parseLine(lesson.line), [lesson.line]);
  const lessonSans = useMemo(() => lessonPlies.map((p) => p.san), [lessonPlies]);
  const [path, setPath] = useState<string[]>(lessonSans);
  const [ply, setPly] = useState(0);
  const [showBest, setShowBest] = useState(true);
  const [showThreat, setShowThreat] = useState(true);

  const positions = useMemo(() => {
    const c = new Chess();
    const out = [{ fen: START, from: null as Square | null, to: null as Square | null, san: '' }];
    for (const san of path) {
      const m = c.move(san);
      out.push({ fen: c.fen(), from: m.from, to: m.to, san: m.san });
    }
    return out;
  }, [path]);

  const fen = positions[ply].fen;
  const { score, threat } = useAnalysis(fen);
  const turn = fen.split(' ')[1] as 'w' | 'b';
  const game = useMemo(() => new Chess(fen), [fen]);

  // Where the current path leaves the lesson line (path.length if it never does).
  let diverge = 0;
  while (diverge < path.length && diverge < lessonSans.length && path[diverge] === lessonSans[diverge]) diverge++;
  const onLesson = ply <= diverge && ply <= lessonSans.length;
  const lessonNext = onLesson && ply < lessonSans.length ? lessonPlies[ply] : null;
  const book = useMemo(() => bookMovesAt(opening, fen), [opening, fen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setPly((p) => Math.max(0, p - 1));
      if (e.key === 'ArrowRight') setPly((p) => Math.min(path.length, p + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [path.length]);

  function play(san: string) {
    playMoveSound(san);
    if (path[ply] === san) {
      setPly(ply + 1);
      return;
    }
    setPath([...path.slice(0, ply), san]);
    setPly(ply + 1);
  }

  function onMove(from: Square, to: Square, promotion: string): boolean {
    try {
      const m = new Chess(fen).move({ from, to, promotion: promotion || undefined });
      play(m.san);
      return true;
    } catch {
      return false;
    }
  }

  function backToLesson() {
    setPath(lessonSans);
    setPly(Math.min(diverge, lessonSans.length));
  }

  const best = score?.bestMove ? pvToSan(fen, score.pv.length ? score.pv : [score.bestMove]) : null;
  const threatLine = threat?.bestMove ? pvToSan(nullMoveFen(fen), threat.pv.length ? threat.pv : [threat.bestMove], 5) : null;
  const mover = turn === 'w' ? 'b' : 'w';
  const threatLevel = levelOf(fen, score, threat);

  const arrows: [Square, Square, string?][] = [];
  if (lessonNext) arrows.push([lessonNext.from, lessonNext.to, 'rgba(236, 72, 153, .6)']);
  if (showBest && best && (score?.depth ?? 0) >= 10) arrows.push([best.from, best.to, 'rgba(56, 189, 248, .8)']);
  if (showThreat && threatLine && threatLevel !== 'none') arrows.push([threatLine.from, threatLine.to, 'rgba(239, 68, 68, .8)']);

  const last = ply > 0 ? positions[ply] : null;
  const lastLessonPly = last && ply <= diverge ? lessonPlies[ply - 1] : null;
  const sideName = (c: 'w' | 'b') => (c === 'w' ? 'White' : 'Black');

  let status: React.ReactNode;
  if (onLesson) {
    status = ply >= lessonSans.length ? 'End of the lesson line. Keep playing to see how the position goes on.' : 'You are on the lesson line. Play any move — book or not — to explore.';
  } else {
    status = (
      <>
        You left the lesson with <b className="font-mono">{moveLabel(diverge, path[diverge])}</b>
        {diverge < lessonSans.length && (
          <>
            {' '}
            (the lesson plays <b className="font-mono text-lotus-300">{lessonSans[diverge]}</b>)
          </>
        )}
        .
      </>
    );
  }

  const board = (size: number) => (
    <EvalBoard score={score} orientation={side} size={size}>
      <Board
        fen={fen}
        orientation={side}
        onMove={game.isGameOver() ? undefined : onMove}
        arrows={arrows}
        lastMove={last?.from && last.to ? [last.from, last.to] : null}
        size={size}
      />
    </EvalBoard>
  );

  const nav = (
    <div className="flex gap-2">
      <button className="btn-ghost min-w-0 flex-1 px-2" onClick={() => setPly(0)} disabled={ply === 0}>⏮</button>
      <button className="btn-ghost min-w-0 flex-1 px-2" onClick={() => setPly(ply - 1)} disabled={ply === 0}>◀</button>
      <button className="btn-ghost min-w-0 flex-1 px-2" onClick={() => setPly(ply + 1)} disabled={ply >= path.length}>▶</button>
      {!onPlayOn && (
        <button className="btn-ghost min-w-0 flex-1 px-2" onClick={() => setPly(path.length)} disabled={ply >= path.length}>⏭</button>
      )}
      <button className="btn-ghost min-w-0 flex-[1.4] px-2 text-sm" onClick={backToLesson} disabled={onLesson}>
        ↩ Lesson
      </button>
      {onPlayOn && (
        <button
          className="btn-primary min-w-0 flex-[1.6] truncate px-2 text-sm"
          onClick={() => onPlayOn(path.slice(0, ply))}
          disabled={game.isGameOver()}
          title="Continue from this position against Stockfish"
        >
          ⚔ Play on
        </button>
      )}
    </div>
  );
  const legend = (
    <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-400">
      <span><span className="text-lotus-400">━</span> lesson move</span>
      <span><span className="text-sky-400">━</span> engine’s best</span>
      <span><span className="text-rose-400">━</span> threat</span>
    </div>
  );
  const coach = (
    <Coach mood={onLesson ? 'neutral' : 'think'} title={onLesson ? '📘 On the lesson line' : '🧭 Exploring'}>
      <div className="text-sm">{status}</div>
      {book.length > 0 && (
        <div className="mt-2 text-sm">
          <span className="text-slate-400">Book moves here: </span>
          {book.map((b) => (
            <button key={b.san} className="chip mr-1 mt-1 font-mono hover:bg-white/10" title={`From “${b.title}”`} onClick={() => play(b.san)}>
              {b.san}
            </button>
          ))}
        </div>
      )}
      {!book.length && !onLesson && <div className="mt-2 text-sm text-slate-400">This position isn’t in any {opening.name} lesson.</div>}
    </Coach>
  );
  const lastCard = last && (
    <div className="card p-3 text-sm sm:p-4 sm:text-[15px]">
      <div className="mb-1 font-mono text-sm font-bold">{moveLabel(ply - 1, last.san)}</div>
      <MoveInsight
        before={positions[ply - 1].fen}
        san={last.san}
        note={lastLessonPly?.note}
        prev={ply > 1 ? prevOf({ to: positions[ply - 1].to!, san: positions[ply - 1].san }) : null}
      />
    </div>
  );
  const engineCard = (
    <div className="card space-y-3 p-3 text-sm sm:p-4">
      <div className="flex items-center justify-between">
        <span className="font-bold">Stockfish</span>
        <span className="font-mono text-slate-300">
          {game.isCheckmate() ? 'Checkmate' : game.isDraw() ? 'Draw' : score ? `${formatScore(score)} · depth ${score.depth}` : 'thinking…'}
        </span>
      </div>
      {best && (
        <div>
          <div className="text-slate-400">Best line for {sideName(turn)}</div>
          <div className="mt-0.5 font-mono text-sky-300">{formatMoves(best.san, plyOf(fen))}</div>
          <button className="chip mt-1 hover:bg-white/10" onClick={() => play(best.san[0])}>
            ▶ Play {best.san[0]}
          </button>
        </div>
      )}
      {threatLine && (
        <div>
          <div className="text-slate-400">
            Threat — if {sideName(mover)} could move again:
            {threatLevel === 'serious' && <span className="ml-1 font-bold text-rose-400">serious!</span>}
            {threatLevel === 'real' && <span className="ml-1 font-bold text-amber-300">watch out</span>}
            {threatLevel === 'none' && <span className="ml-1 text-slate-500">nothing dangerous</span>}
          </div>
          <div className={`mt-0.5 font-mono ${threatLevel === 'none' ? 'text-slate-400' : 'text-rose-300'}`}>
            {formatMoves(threatLine.san, plyOf(nullMoveFen(fen)))}
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-3 border-t border-white/5 pt-2 text-slate-300">
        <label className="flex items-center gap-1.5">
          <input type="checkbox" checked={showBest} onChange={(e) => setShowBest(e.target.checked)} /> Best-move arrow
        </label>
        <label className="flex items-center gap-1.5">
          <input type="checkbox" checked={showThreat} onChange={(e) => setShowThreat(e.target.checked)} /> Threat arrow
        </label>
      </div>
    </div>
  );

  return (
    <BoardScreen
      collapsible
      top={top}
      below={<MoveStrip sans={path} current={ply} onJump={(i) => setPly(i + 1)} />}
      panel={
        <>
          {engineCard}
          {coach}
          {lastCard}
          {legend}
        </>
      }
      actions={nav}
    >
      {(w, h) => board(evalBoardSize(w, h, mobile))}
    </BoardScreen>
  );
}
