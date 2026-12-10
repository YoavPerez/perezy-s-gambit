import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Square } from 'chess.js';
import confetti from 'canvas-confetti';
import Board from '../components/Board';
import { EvalBoard, evalBoardSize } from '../components/EvalBar';
import { Bar, Coach, Stars } from '../components/ui';
import { findOpening } from '../data/openings';
import { type ChoiceKind, type Tier, TIERS, TIER_LABEL } from '../data/schema';
import { formatScore } from '../engine/stockfish';
import { plyOf, pvToSan, useAnalysis } from '../hooks/useAnalysis';
import { parseLine, formatMoves, sanToMove, tryMove } from '../logic/pgn';
import { type QuizItem, buildCheckpoint, buildExam } from '../logic/quiz';
import { buildPuzzleRound } from '../logic/puzzles';
import { QUIZ_PASS, XP, quizStars } from '../logic/scoring';
import { play, playMoveSound } from '../logic/sound';
import { levelCleared, quizKey, useProgress } from '../store/progress';
import BoardScreen from '../components/BoardScreen';
import { useIsMobile } from '../hooks/useIsMobile';
import { playOnPath } from '../logic/playOn';

const KIND_LABEL: Record<ChoiceKind | 'move' | 'recall' | 'puzzle', string> = {
  move: '♟ Find the move',
  puzzle: '⚡ Punish the slip',
  recall: '🧠 Line recall',
  idea: '💡 Opening ideas',
  plan: '🗺 Plans',
  name: '🏷 Name the opening',
  mistake: '⚠ Spot the mistake',
  evaluate: '⚖ Evaluate',
};

interface Answer {
  correct: boolean;
  picked?: number;
  played?: string;
}

/** A quiz left for ⚔ Play on, picked up at the same question when you come back (kept in memory only). */
let paused: { key: string; items: QuizItem[]; i: number; answers: Answer[] } | null = null;

export default function QuizScreen() {
  const { openingId = '', tier = '' } = useParams();
  const opening = findOpening(openingId);
  const navigate = useNavigate();
  const [resume] = useState(() => {
    const p = paused?.key === `${openingId}:${tier}` ? paused : null;
    paused = null;
    return p;
  });
  const [seed, setSeed] = useState(0);
  const items = useMemo(() => {
    if (!opening) return [];
    if (resume && seed === 0) return resume.items;
    if (tier === 'exam') return buildExam(opening);
    if (tier === 'puzzles') return buildPuzzleRound(opening.id);
    const level = opening.levels.find((l) => l.tier === tier);
    return level ? buildCheckpoint(opening, level) : [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opening, tier, seed]);

  const [i, setI] = useState(resume?.i ?? 0);
  const [answers, setAnswers] = useState<Answer[]>(resume?.answers ?? []);
  /** After answering: moves played from the quiz position to check the answer (your move first, if you played one). */
  const [explore, setExplore] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const recordBest = useProgress((s) => s.recordBest);
  const [newBest, setNewBest] = useState(false);
  const puzzles = tier === 'puzzles';
  const addXp = useProgress((s) => s.addXp);
  const mobile = useIsMobile();

  const q: QuizItem | undefined = items[i];
  const answer = answers[i];
  const plies = useMemo(() => (q ? parseLine(q.moves) : []), [q]);
  const fen = plies.length ? plies[plies.length - 1].fen : 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const last = plies[plies.length - 1];

  useEffect(() => setExplore([]), [i, seed]);
  const exploreFen = useMemo(() => fenOf(fen, explore), [fen, explore]);
  // The engine only looks once you've answered, so it can't give the answer away.
  const { score } = useAnalysis(answer ? exploreFen : null, false);

  // Read before the early return below (hooks must run in the same order every render).
  const checkpoint = tier !== 'exam' && !puzzles;
  const quizRecord = useProgress((s) => (checkpoint ? s.quizzes[quizKey(openingId, tier as Tier)] : undefined));
  if (!opening || !items.length) return <div className="p-10 text-center">Quiz not found.</div>;

  const correctCount = answers.filter((a) => a?.correct).length;

  function submit(a: Answer) {
    setAnswers((prev) => {
      const n = [...prev];
      n[i] = a;
      return n;
    });
    if (a.correct) {
      play('correct');
      addXp(XP.quizCorrect);
    } else play('wrong');
  }

  function onMove(from: Square, to: Square, promo: string) {
    if (!q || q.type !== 'move' || answer) return false;
    const mv = tryMove(fen, from, to, promo || undefined);
    if (!mv) return false;
    playMoveSound(mv.san);
    submit({ correct: q.answers.includes(mv.san), played: mv.san });
    setExplore([mv.san]);
    return true;
  }

  /** Once answered, the board is free: play moves for either side to see why an answer works or fails. */
  function onExploreMove(from: Square, to: Square, promo: string) {
    const mv = tryMove(exploreFen, from, to, promo || undefined);
    if (!mv) return false;
    playMoveSound(mv.san);
    setExplore([...explore, mv.san]);
    return true;
  }

  function nextQuestion() {
    if (i + 1 < items.length) {
      // Cleared in the same render as the question change, so the last answer's moves never meet the new position.
      setExplore([]);
      setI(i + 1);
      return;
    }
    const ratio = correctCount / items.length;
    if (puzzles) setNewBest(recordBest(`puzzles:${opening!.id}`, correctCount));
    else if (tier !== 'exam') recordQuiz(opening!.id, tier as Tier, ratio);
    if (ratio >= QUIZ_PASS) {
      addXp(XP.quizPassed);
      play('levelUp');
      confetti({ particleCount: 180, spread: 100, origin: { y: 0.6 } });
    }
    setDone(true);
  }

  function restart() {
    setSeed((s) => s + 1);
    setExplore([]);
    setI(0);
    setAnswers([]);
    setDone(false);
  }

  const tierLabel = tier === 'exam' ? 'Final Exam' : puzzles ? 'Punish the slip' : `${TIER_LABEL[tier as Tier]} Checkpoint`;
  const nextTier = TIERS[TIERS.indexOf(tier as Tier) + 1];
  /** A passed checkpoint whose level drill is still to do: the next level waits for it. */
  const drillPending = checkpoint && !!quizRecord?.passed && !levelCleared(quizRecord);
  const drillPath = `/drill/level?opening=${openingId}&tier=${tier}`;

  if (done) {
    const ratio = correctCount / items.length;
    const stars = quizStars(ratio);
    const passed = ratio >= QUIZ_PASS;
    const missed = items.map((it, k) => ({ it, a: answers[k] })).filter((x) => !x.a?.correct);
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="card animate-pop p-8 text-center">
          <div className="text-5xl">{passed ? '🏆' : '📚'}</div>
          <h1 className="mt-3 text-3xl font-extrabold">
            {puzzles ? (passed ? 'Ruthless!' : 'Keep hunting') : passed ? 'Checkpoint passed!' : 'Not quite yet'}
          </h1>
          <p className="mt-1 text-slate-400">
            {opening.name} · {tierLabel}
          </p>
          <div className="my-5">
            <Stars count={stars} size="text-5xl" />
          </div>
          <div className="text-4xl font-black">
            {correctCount}/{items.length}
            <span className="ml-2 text-lg font-semibold text-slate-400">({Math.round(ratio * 100)}%)</span>
          </div>
          <p className="mt-2 text-sm text-slate-400">
            {puzzles
              ? `${newBest ? '🏆 New best! ' : ''}Every slip you punish here is one you'll spot over the board.`
              : passed
              ? drillPending
                ? `One step left: play every line of this level from memory in the level drill to unlock ${
                    nextTier ? `the ${TIER_LABEL[nextTier]} level` : 'the Final Exam'
                  }.`
                : nextTier && tier !== 'exam'
                ? `${TIER_LABEL[nextTier]} level unlocked!`
                : 'You have mastered this opening.'
              : `You need ${Math.round(QUIZ_PASS * 100)}% to pass. Review the lessons and try again.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button className="btn-ghost" onClick={restart}>
              ↻ Retry
            </button>
            {passed && drillPending ? (
              <>
                <Link className="btn-ghost" to={`/opening/${opening.id}`}>
                  Back to the map
                </Link>
                <Link className="btn-primary" to={drillPath}>
                  🎯 Level drill →
                </Link>
              </>
            ) : (
              <Link className="btn-primary" to={`/opening/${opening.id}`}>
                Back to the map
              </Link>
            )}
          </div>
        </div>
        {missed.length > 0 && (
          <div className="mt-6 space-y-3">
            <h2 className="text-lg font-bold">Review your mistakes</h2>
            {missed.map(({ it }, k) => (
              <div key={k} className="card p-4 text-sm">
                <div className="font-mono text-xs text-slate-400">{formatMoves(parseLine(it.moves).map((p) => p.san)) || 'Starting position'}</div>
                <div className="mt-1 font-semibold">{it.prompt}</div>
                <div className="mt-1 text-emerald-300">
                  Answer: {it.type === 'move' ? it.answers[0] : it.options[it.answer]}
                </div>
                <div className="mt-1 text-slate-300">{it.explanation}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Board annotations after answering a move question.
  const arrows: [Square, Square, string?][] = [];
  const atStart = explore.length === 0 || (explore.length === 1 && explore[0] === answer?.played);
  if (q.type === 'move' && answer && !answer.correct && atStart) {
    const sol = sanToMove(fen, q.answers[0]);
    if (sol) arrows.push([sol.from, sol.to, 'rgba(16, 185, 129, .85)']);
  }
  const best = answer && score?.bestMove && score.depth >= 10 ? pvToSan(exploreFen, score.pv.length ? score.pv : [score.bestMove], 6) : null;
  if (best && !atStart) arrows.push([best.from, best.to, 'rgba(56, 189, 248, .8)']);
  const boardFen = answer ? exploreFen : fen;
  const exploreLast = explore.length ? sanToMove(explore.length > 1 ? fenOf(fen, explore.slice(0, -1)) : fen, explore[explore.length - 1]) : null;
  const kindKey = q.type === 'move' ? (q.puzzle ? 'puzzle' : q.auto ? 'recall' : 'move') : q.kind;

  const showEval = !!answer;
  const board = (size: number) => (
    <EvalBoard score={score} orientation={opening.side} size={size} hideEval={!showEval}>
      <Board
        fen={boardFen}
        orientation={opening.side}
        onMove={!answer ? (q.type === 'move' ? onMove : undefined) : onExploreMove}
        arrows={arrows}
        lastMove={exploreLast ? [exploreLast.from, exploreLast.to] : answer?.played ? null : last ? [last.from, last.to] : null}
        size={size}
      />
    </EvalBoard>
  );

  const question = (
    <div className="card p-3 sm:p-5" key={i}>
      <span className="chip mb-2 sm:mb-3">{KIND_LABEL[kindKey]}</span>
      <div className="mb-1 font-mono text-xs text-slate-500">{formatMoves(plies.map((p) => p.san)) || 'Starting position'}</div>
      <h2 className="text-base font-bold leading-snug sm:text-lg">{q.prompt}</h2>
      {q.type === 'move' && !answer && (
        <p className="mt-2 text-sm text-slate-400">
          Make your move on the board ({fen.split(' ')[1] === 'w' ? 'White' : 'Black'} to play).
        </p>
      )}
      {q.type === 'choice' && (
        <div className="mt-3 flex flex-col gap-2 sm:mt-4">
          {q.options.map((opt, k) => {
            const picked = answer?.picked === k;
            const isRight = k === q.answer;
            const style = !answer
              ? 'border-white/10 hover:border-lotus-400/60 hover:bg-white/5'
              : isRight
                ? 'border-emerald-400 bg-emerald-500/15'
                : picked
                  ? 'border-rose-400 bg-rose-500/15 animate-shake'
                  : 'border-white/5 opacity-60';
            return (
              <button
                key={k}
                disabled={!!answer}
                onClick={() => submit({ correct: isRight, picked: k })}
                className={`rounded-xl border px-3 py-2 text-left text-sm transition sm:px-4 sm:py-3 ${style}`}
              >
                <span className="mr-2 font-bold text-slate-500">{String.fromCharCode(65 + k)}</span>
                {opt}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
  const feedback = answer && (
    <Coach mood={answer.correct ? 'happy' : 'sad'} title={answer.correct ? 'Correct!' : q.type === 'move' ? `The answer was ${q.answers[0]}` : 'Not quite'}>
      {q.explanation}
      {q.type === 'move' && answer.played && !answer.correct && (
        <div className="mt-1 text-sm text-slate-400">You played {answer.played}.</div>
      )}
    </Coach>
  );
  const exploreCard = answer && (
    <div className="card space-y-1.5 p-3 text-sm">
      <div className="font-bold">🔍 Check it yourself</div>
      <div className="text-slate-400">
        Move pieces for either side to see why the answer works{answer.correct ? '' : ' and yours doesn’t'}.
      </div>
      {explore.length > 0 && <div className="font-mono text-xs text-slate-300">{formatMoves(explore, plyOf(fen))}</div>}
      <div className="text-slate-400">
        Stockfish <b className="font-mono text-slate-200">{score ? formatScore(score) : '…'}</b>
        {score && <span className="text-slate-500"> (depth {score.depth})</span>}
        {best && (
          <>
            {' '}
            · best: <span className="font-mono text-sky-300">{formatMoves(best.san, plyOf(exploreFen))}</span>
          </>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {q.type === 'move' && (
          <button className="chip hover:bg-white/10" onClick={() => setExplore([q.answers[0]])}>
            ▶ Try {q.answers[0]}
          </button>
        )}
        {answer.played && q.type === 'move' && answer.played !== q.answers[0] && (
          <button className="chip hover:bg-white/10" onClick={() => setExplore([answer.played!])}>
            ▶ Try your {answer.played}
          </button>
        )}
        {best && (
          <button className="chip hover:bg-white/10" onClick={() => setExplore([...explore, best.san[0]])}>
            ▶ Engine: {best.san[0]}
          </button>
        )}
        <button
          className="chip hover:bg-white/10"
          title="Continue from this position against Stockfish; the quiz waits for you"
          onClick={() => {
            paused = { key: `${openingId}:${tier}`, items, i, answers };
            navigate(playOnPath([...plies.map((p) => p.san), ...explore], opening.side, `/quiz/${openingId}/${tier}`));
          }}
        >
          ⚔ Play on
        </button>
      </div>
    </div>
  );


  return (
    <BoardScreen
      collapsible
      top={
        <>
          <div className="flex items-center gap-2 lg:gap-3">
            <Link to={`/opening/${opening.id}`} className="btn-ghost shrink-0 px-2.5 py-1.5 text-sm lg:px-3 lg:py-2" aria-label={`Back to ${opening.name}`}>
              ←{!mobile && ` ${opening.name}`}
            </Link>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[10px] uppercase tracking-wider text-lotus-300 lg:text-xs">🏁 {tierLabel}</div>
              <div className="text-base font-extrabold leading-tight lg:text-2xl">
                Question {i + 1} <span className="text-slate-500">/ {items.length}</span>
              </div>
            </div>
            <span className="shrink-0 text-xs text-slate-400 lg:text-sm">✅ {correctCount}{!mobile && ' correct'}</span>
          </div>
          <Bar value={(i + (answer ? 1 : 0)) / items.length} className="h-1.5" />
        </>
      }
      panel={
        <>
          {feedback}
          {exploreCard}
          {question}
        </>
      }
      actions={
        <div className="flex gap-2">
        <button className="btn-ghost flex-1" onClick={() => setExplore(explore.slice(0, -1))} disabled={!answer || !explore.length} aria-label="Undo">
          ◀{!mobile && ' Undo'}
        </button>
        <button className="btn-primary flex-[3]" onClick={nextQuestion} disabled={!answer}>
          {!answer ? (q.type === 'move' ? 'Play your answer on the board' : 'Pick an answer') : i + 1 < items.length ? 'Next question →' : 'See results 🏁'}
        </button>
        </div>
      }
    >
      {(w, h) => board(evalBoardSize(w, h, mobile))}
    </BoardScreen>
  );
}

/** The position after `sans`; stops at a move that isn't legal there instead of throwing (chess.js throws). */
function fenOf(start: string, sans: string[]) {
  const c = new Chess(start);
  for (const san of sans) {
    try {
      c.move(san);
    } catch {
      break;
    }
  }
  return c.fen();
}
