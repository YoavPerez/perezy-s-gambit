import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Square } from 'chess.js';
import { Chess } from 'chess.js';
import Board from './Board';
import { EvalBoard, evalBoardSize } from './EvalBar';
import { Coach, MoveStrip, Bar, type Mood } from './ui';
import BoardScreen from './BoardScreen';
import { MaterialRow } from './PlayerBar';
import { materialFromFen } from '../logic/material';
import { useIsMobile } from '../hooks/useIsMobile';
import MoveInsight, { prevOf } from './MoveInsight';
import { formatMoves, parseLine, tryMove } from '../logic/pgn';
import { formatScore } from '../engine/stockfish';
import { nullMoveFen } from '../logic/explain';
import { plyOf, pvToSan, threatLevel, useAnalysis } from '../hooks/useAnalysis';
import type { Lesson, Side } from '../data/schema';
import type { LessonMode } from '../logic/scoring';
import { XP } from '../logic/scoring';
import { play, playMoveSound } from '../logic/sound';
import { useProgress } from '../store/progress';

const START = new Chess().fen();

interface Props {
  lesson: Lesson;
  side: Side;
  mode: LessonMode;
  onFinish: (mistakes: number) => void;
  /** Extra controls rendered under the coach panel. */
  footer?: React.ReactNode;
  /** Header rows above the board (title, mode tabs). */
  top?: React.ReactNode;
  /** Once the line is done, the main button of the action row does this (e.g. "Continue to Practice"). */
  nextAction?: { label: string; onClick: () => void };
  /** Continue the game from a position (SAN moves from the start) against the engine. Shows a "Play on" button. */
  onPlayOn?: (sans: string[]) => void;
  /** Called on each mistake (a wrong move, or "Show move" in Recall), as it happens. */
  onMistake?: () => void;
  /**
   * Set when the run this line belongs to has ended mid-line (Drill, Time Trial): the board stops taking moves, the
   * coach shows `title`/`text` and the main button does `onClick`.
   */
  over?: { title: string; text: React.ReactNode; label: string; onClick: () => void };
}

export default function LineTrainer({ lesson, side, mode, onFinish, footer, top, nextAction, onPlayOn, onMistake, over }: Props) {
  const mobile = useIsMobile();
  const plies = useMemo(() => parseLine(lesson.line), [lesson.line]);
  const myColor = side === 'white' ? 'w' : 'b';
  const addXp = useProgress((s) => s.addXp);
  const recordSlips = useProgress((s) => s.recordSlips);
  // Moves you missed in earlier runs, read once per lesson so this run's result doesn't change the hints mid-line.
  const pastSlips = useMemo(() => useProgress.getState().slips[lesson.id] ?? {}, [lesson.id]);
  const firstSlip = useMemo(() => Math.min(Infinity, ...Object.keys(pastSlips).map(Number)), [pastSlips]);

  const [idx, setIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [triesHere, setTriesHere] = useState(0);
  const [flash, setFlash] = useState<Square | null>(null);
  /** `wrong`: the move you tried instead of the book move, which you can then explore on the board. */
  const [feedback, setFeedback] = useState<{ mood: Mood; text: string; wrong?: string } | null>(null);
  const [finished, setFinished] = useState(false);
  /**
   * Your own moves played from the current point of the line, or null when following the line. In Learn any move
   * starts one; in Practice and Recall you can explore a wrong move this way to see why it doesn't work.
   */
  const [sandbox, setSandbox] = useState<string[] | null>(null);

  // A run reports its result once, even if you step back and forth over the end in Learn.
  const reported = useRef(false);
  /** Plies of yours missed in this run (a wrong move or a shown move). */
  const missed = useRef(new Set<number>());

  const restart = useCallback(() => {
    setSandbox(null);
    setIdx(0);
    setMistakes(0);
    setTriesHere(0);
    setFeedback(null);
    setFinished(false);
    reported.current = false;
    missed.current = new Set();
  }, []);

  // Restart whenever the lesson or mode changes.
  useEffect(restart, [lesson.id, mode, restart]);

  const fen = idx === 0 ? START : plies[idx - 1].fen;
  const next = plies[idx];
  const last = idx > 0 ? plies[idx - 1] : null;
  const myTurn = !!next && next.color === myColor;
  const interactive = mode !== 'learn' && myTurn && !finished && !over;

  const sandboxPlies = useMemo(() => {
    if (!sandbox) return [];
    const c = new Chess(fen);
    return sandbox.map((san) => {
      const before = c.fen();
      const m = c.move(san);
      return { san: m.san, from: m.from, to: m.to, before, fen: c.fen() };
    });
  }, [fen, sandbox]);
  const sbLast = sandboxPlies.length ? sandboxPlies[sandboxPlies.length - 1] : null;
  const boardFen = sbLast?.fen ?? fen;
  // The eval bar follows every position; the threat search only runs for your own moves in Learn.
  const { score, threat } = useAnalysis(boardFen, !!sbLast);

  // Opponent replies automatically in practice/recall.
  useEffect(() => {
    if (mode === 'learn' || sandbox || finished || over || !next || next.color === myColor) return;
    const t = setTimeout(() => {
      playMoveSound(next.san);
      setIdx((i) => i + 1);
    }, idx === 0 ? 600 : mode === 'recall' && idx < firstSlip ? 300 : 450);
    return () => clearTimeout(t);
  }, [mode, sandbox, idx, next, myColor, finished, over, firstSlip]);

  // Detect the end of the line.
  useEffect(() => {
    if (idx < plies.length) {
      // Stepping back from the end in Learn reopens the line.
      if (finished && mode === 'learn') setFinished(false);
      return;
    }
    if (finished) return;
    if (mode === 'learn' && idx === 0) return;
    setFinished(true);
    if (reported.current) return;
    reported.current = true;
    play('success');
    if (mode !== 'learn') {
      const mine = plies.flatMap((p, i) => (p.color === myColor ? [i] : []));
      recordSlips(lesson.id, mine, [...missed.current]);
    }
    onFinish(mistakes);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, plies.length, finished, mode]);

  const step = useCallback(
    (d: number) => {
      // Off the line, Back undoes your last move and Next returns to the line where you left it.
      if (sandbox) {
        setSandbox(d < 0 && sandbox.length > 1 ? sandbox.slice(0, -1) : null);
        return;
      }
      if (mode !== 'learn') return;
      setIdx((i) => {
        const n = Math.max(0, Math.min(plies.length, i + d));
        if (d > 0 && n > i) playMoveSound(plies[n - 1].san);
        return n;
      });
    },
    [mode, plies, sandbox],
  );

  /** Jump to a move in the list: a line move leaves your own moves, one of yours rewinds them. */
  function jump(p: number) {
    if (mode !== 'learn' && !sandbox) return;
    if (p < idx) {
      if (mode !== 'learn') return;
      setSandbox(null);
      setIdx(p + 1);
    } else if (sandbox) setSandbox(sandbox.slice(0, p - idx + 1));
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  /** Put the wrong move on the board (and any moves after it) to see what the engine says about it. */
  function exploreWrong() {
    if (!feedback?.wrong) return;
    playMoveSound(feedback.wrong);
    setSandbox([feedback.wrong]);
  }

  function onMove(from: Square, to: Square, promotion: string): boolean {
    if (mode === 'learn' || sandbox) {
      const mv = tryMove(boardFen, from, to, promotion || undefined);
      if (!mv) return false;
      if (!sandbox && next && mv.san === next.san) {
        step(1);
        return true;
      }
      playMoveSound(mv.san);
      setSandbox([...(sandbox ?? []), mv.san]);
      return true;
    }
    if (!interactive || !next) return false;
    const mv = tryMove(fen, from, to, promotion || undefined);
    if (!mv) return false;
    if (mv.san === next.san) {
      playMoveSound(mv.san);
      setTimeout(() => play('correct'), 120);
      addXp(mode === 'recall' ? XP.recallMove : XP.practiceMove);
      setFeedback({ mood: 'happy', text: praise() });
      setTriesHere(0);
      setIdx((i) => i + 1);
      return true;
    }
    play('wrong');
    setFlash(to);
    setTimeout(() => setFlash(null), 450);
    setMistakes((m) => m + 1);
    setTriesHere((t) => t + 1);
    missed.current.add(idx);
    onMistake?.();
    setFeedback({
      mood: 'sad',
      wrong: mv.san,
      text:
        mode === 'recall'
          ? `${mv.san} isn't the book move. The arrow shows the right one — play it to continue, or tap 🔍 to see what goes wrong after ${mv.san}.`
          : triesHere === 0
            ? `${mv.san} is not the move we're learning here. Look at the highlighted piece — or tap 🔍 to explore ${mv.san} with the engine.`
            : `Here's the move — follow the arrow.`,
    });
    return false;
  }

  // What to draw on the board.
  const arrows: [Square, Square, string?][] = [];
  const highlights: Partial<Record<Square, string>> = {};
  const best = score?.bestMove && score.depth >= 10 ? pvToSan(boardFen, score.pv.length ? score.pv : [score.bestMove], 6) : null;
  const threatLine = threat?.bestMove ? pvToSan(nullMoveFen(boardFen), threat.pv.length ? threat.pv : [threat.bestMove], 4) : null;
  const danger = threatLevel(boardFen, score, threat);
  if (sbLast) {
    if (best) arrows.push([best.from, best.to, 'rgba(56, 189, 248, .8)']);
    if (threatLine && danger !== 'none') arrows.push([threatLine.from, threatLine.to, 'rgba(239, 68, 68, .8)']);
  } else if (mode === 'learn') {
    last?.arrows.forEach(([a, b]) => arrows.push([a, b, 'rgba(56, 189, 248, .8)']));
    last?.highlights.forEach((sq) => (highlights[sq] = '#38bdf8'));
    if (next) arrows.push([next.from, next.to, 'rgba(236, 72, 153, .55)']);
  } else if (myTurn && next) {
    const showArrow = (mode === 'recall' && triesHere >= 1) || (mode === 'practice' && triesHere >= 2);
    const showPiece = mode === 'practice' && triesHere >= 1;
    if (showArrow) arrows.push([next.from, next.to]);
    else if (showPiece) highlights[next.from] = '#ec4899';
  }

  const sans = [...plies.slice(0, idx).map((p) => p.san), ...sandboxPlies.map((p) => p.san)];
  const current = idx + sandboxPlies.length;
  const moveNo = (n: number) => `${Math.floor(n / 2) + 1}${n % 2 === 0 ? '.' : '...'}`;

  let coachMood: Mood = 'neutral';
  let coachTitle: string | undefined;
  let coachText: React.ReactNode;
  if (sbLast) {
    const left = idx < plies.length ? plies[idx].san : null;
    coachMood = 'think';
    coachTitle = `🧭 Your move ${moveNo(current - 1)} ${sbLast.san}`;
    coachText = (
      <>
        <MoveInsight before={sbLast.before} san={sbLast.san} prev={prevOf(sandboxPlies[sandboxPlies.length - 2] ?? last)} />
        <div className="mt-2 space-y-1 border-t border-white/5 pt-2 text-sm">
          <div className="text-slate-400">
            Stockfish <b className="font-mono text-slate-200">{score ? formatScore(score) : '…'}</b>
            {best && (
              <>
                {' '}
                · best: <span className="font-mono text-sky-300">{formatMoves(best.san, plyOf(boardFen))}</span>
              </>
            )}
          </div>
          {threatLine && danger !== 'none' && (
            <div className={danger === 'serious' ? 'text-rose-300' : 'text-amber-300'}>
              ⚠ Threat: <span className="font-mono">{formatMoves(threatLine.san.slice(0, 2), plyOf(nullMoveFen(boardFen)))}</span>
            </div>
          )}
          {left && (
            <div className="text-slate-500">
              The line plays <b className="font-mono text-lotus-300">{left}</b> here.
              {mode !== 'learn' && sandboxPlies.length === 1 && plies[idx].note && <span className="text-slate-400"> {plies[idx].note}</span>}
            </div>
          )}
          {mode !== 'learn' && (
            <div className="text-slate-500">
              Play moves for either side to test your idea, then go back to the line{onPlayOn ? ' — or ⚔ Play on against Stockfish from here' : ''}.
            </div>
          )}
        </div>
      </>
    );
  } else if (over) {
    coachMood = 'sad';
    coachTitle = over.title;
    coachText = over.text;
  } else if (finished) {
    coachMood = 'party';
    coachTitle = 'Line complete!';
    coachText = lesson.summary ?? 'Great work. Repeat the line a few times to lock it in.';
  } else if (mode === 'learn') {
    coachTitle = last ? `${moveNo(idx - 1)} ${last.san}` : lesson.title;
    coachText = last ? (
      <MoveInsight before={last.before} san={last.san} note={last.note} prev={prevOf(plies[idx - 2])} />
    ) : (
      lesson.intro
    );
    if (idx === 0) {
      coachText = (
        <>
          {coachText}
          <div className="mt-2 text-sm text-slate-400">Tip: play any move on the board to try your own idea — you can always go back to the line.</div>
        </>
      );
    }
  } else if (feedback && feedback.mood === 'sad') {
    coachMood = 'sad';
    coachText = feedback.text;
  } else if (myTurn) {
    coachMood = feedback ? 'happy' : 'think';
    coachTitle = feedback?.text;
    // In practice, explain the move just played by you and the reply to it.
    const mine = idx >= 2 && plies[idx - 2].color === myColor ? plies[idx - 2] : null;
    coachText =
      mode === 'practice' && last ? (
        <>
          {mine && (
            <div className="mb-2 border-b border-white/5 pb-2">
              <span className="font-mono text-slate-400">Your {mine.san}: </span>
              <MoveInsight before={mine.before} san={mine.san} note={mine.note} prev={prevOf(plies[idx - 3])} />
            </div>
          )}
          <span className="font-mono text-slate-400">{last.san}: </span>
          <MoveInsight before={last.before} san={last.san} note={last.note} prev={prevOf(mine)} />
          <div className="mt-2 font-semibold text-lotus-300">Your move, {side}.</div>
        </>
      ) : (
        <>
          <span className="font-semibold text-lotus-300">
            {idx === 0 ? 'You start. ' : `${last?.san} was played. `}Find the book move!
          </span>
          {pastSlips[idx] && !triesHere && (
            <div className="mt-1 text-sm text-amber-300">⚠ You missed this move last time — take a moment.</div>
          )}
        </>
      );
  } else {
    coachText = <span className="text-slate-400">Opponent is thinking…</span>;
  }

  const board = (size: number) => (
    <EvalBoard score={score} orientation={side} size={size}>
      <Board
        fen={boardFen}
        orientation={side}
        onMove={interactive || mode === 'learn' || sandbox ? onMove : undefined}
        arrows={arrows}
        highlights={sbLast ? {} : highlights}
        lastMove={sbLast ? [sbLast.from, sbLast.to] : last ? [last.from, last.to] : null}
        flash={flash}
        size={size}
      />
    </EvalBoard>
  );


  // One row of buttons in every mode, always the same height, so the board never moves.
  const playOn = onPlayOn && (
    <button className="btn-ghost min-w-0 flex-1 truncate px-2" onClick={() => onPlayOn(sans)} title="Continue this game against Stockfish">
      ⚔ Play on
    </button>
  );
  let controls: React.ReactNode;
  if (sbLast) {
    controls = (
      <>
        <button className="btn-ghost flex-1" onClick={() => step(-1)}>
          ◀ Undo
        </button>
        {playOn}
        <button className="btn-primary flex-[2]" onClick={() => setSandbox(null)}>
          ↩ Back to the line
        </button>
      </>
    );
  } else if (mode === 'learn') {
    controls = (
      <>
        {finished && playOn ? (
          playOn
        ) : (
          <button className="btn-ghost flex-1" onClick={() => step(-100)} disabled={idx === 0} aria-label="To the start">
            ⏮
          </button>
        )}
        <button className="btn-ghost flex-1" onClick={() => step(-1)} disabled={idx === 0}>
          ◀ Back
        </button>
        {finished && nextAction ? (
          <button className="btn-primary min-w-0 flex-[2] truncate" onClick={nextAction.onClick}>
            {nextAction.label}
          </button>
        ) : (
          <button className="btn-primary flex-[2]" onClick={() => step(1)} disabled={idx >= plies.length}>
            Next ▶
          </button>
        )}
      </>
    );
  } else {
    const hintable = myTurn && !finished && !over;
    const main = over ?? (finished ? nextAction : undefined);
    controls = (
      <>
        <button className="btn-ghost min-w-0 flex-1 px-2" onClick={restart} disabled={!!over} aria-label="Restart the line">
          ↻{!mobile && ' Restart'}
        </button>
        {finished && playOn}
        {!finished && !over && feedback?.wrong && (
          // Never squeezed: it keeps its full width and the hint button gives way instead.
          <button className="btn-ghost shrink-0 whitespace-nowrap px-3" onClick={exploreWrong} title={`See what happens after ${feedback.wrong}`}>
            🔍 {feedback.wrong}
          </button>
        )}
        {main ? (
          <button className="btn-primary min-w-0 flex-[2] truncate" onClick={main.onClick}>
            {main.label}
          </button>
        ) : (
          <button
            className="btn-primary min-w-0 flex-[2] truncate px-2"
            disabled={!hintable || (mode === 'recall' ? triesHere >= 1 : triesHere >= 2)}
            title={mode === 'recall' ? 'Show the move (counts as a mistake)' : undefined}
            onClick={() => {
              if (mode === 'recall') {
                setMistakes((m) => m + 1);
                onMistake?.();
              }
              if (mode === 'recall' || triesHere >= 1) missed.current.add(idx);
              setTriesHere((t) => t + 1);
            }}
          >
            💡 {mode === 'recall' ? 'Show move (+1 ✗)' : triesHere === 0 ? 'Hint' : 'Show move'}
          </button>
        )}
      </>
    );
  }
  const actions = <div className="flex gap-2">{controls}</div>;

  const coach = (
    <Coach mood={coachMood} title={coachTitle}>
      {coachText}
    </Coach>
  );

  return (
    <BoardScreen
      collapsible
      top={
        <>
          {top}
          <div className="flex items-center gap-2 text-[11px] text-slate-400 lg:text-xs">
            <span className="shrink-0">
              {mobile ? '' : 'Move '}
              {Math.min(idx, plies.length)}/{plies.length}
            </span>
            <Bar value={idx / plies.length} className="h-1.5" />
            {mode !== 'learn' && (
              <span className={`shrink-0 ${mistakes ? 'text-rose-300' : 'text-emerald-300'}`}>
                {mobile ? '✗' : 'Mistakes:'} {mistakes}
              </span>
            )}
          </div>
        </>
      }
      below={
        <>
          <MaterialRow side={side} material={materialFromFen(boardFen)} />
          <MoveStrip sans={sans} current={current} onJump={mode === 'learn' || sandbox ? jump : undefined} />
        </>
      }
      panel={
        <>
          {!sbLast && footer}
          {coach}
        </>
      }
      actions={actions}
    >
      {(w, h) => board(evalBoardSize(w, h, mobile))}
    </BoardScreen>
  );
}

const PRAISE = ['Correct!', 'Nice!', 'Exactly!', 'Book move!', 'Well played!', 'Spot on!', 'Great!'];
function praise() {
  return PRAISE[Math.floor(Math.random() * PRAISE.length)];
}
