import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Chess, type Square } from 'chess.js';
import Board from '../components/Board';
import { EvalBoard, evalBoardSize } from '../components/EvalBar';
import PlayerBar from '../components/PlayerBar';
import { Bar, Coach, MoveStrip } from '../components/ui';
import BoardScreen from '../components/BoardScreen';
import { useIsMobile } from '../hooks/useIsMobile';
import { type EngineScore, engine, formatScore } from '../engine/stockfish';
import { GRADES, type MoveGrade, bookLength, gradeMove, matchRepertoire, moveLabel, reviewBook, withBook } from '../logic/gameReview';
import { useProgress } from '../store/progress';
import { materialFromFen } from '../logic/material';
import { type PlyEval, type ReviewGame, useGames } from '../store/games';
import PhaseReport from '../components/PhaseReport';
import MoveInsight, { prevOf } from '../components/MoveInsight';
import { formatMoves } from '../logic/pgn';
import { plyOf, pvToSan } from '../hooks/useAnalysis';
import { playOnPath } from '../logic/playOn';
import { playMoveSound } from '../logic/sound';

const DEPTH = 12;
const MATE_CP = 10000;

/** How each grade looks: its symbol, text colour (follows the theme) and badge colour on the board (fixed). */
const GRADE_STYLE: Record<MoveGrade, { mark: string; name: string; cls: string; badge: string; about: string }> = {
  book: { mark: '📖', name: 'Book', cls: 'text-orange-300', badge: '#a88865', about: 'A known opening move: it is played in the app’s opening lessons.' },
  brilliant: { mark: '!!', name: 'Brilliant', cls: 'text-sky-300', badge: '#1baca6', about: 'A strong sacrifice: the piece can be taken, but that only helps the mover.' },
  great: { mark: '!', name: 'Great', cls: 'text-sky-400', badge: '#5c8bb0', about: 'The only good move here: everything else was much worse.' },
  best: { mark: '★', name: 'Best', cls: 'text-emerald-300', badge: '#81b64c', about: "Stockfish's top choice (or just as good)." },
  good: { mark: '✓', name: 'Good', cls: 'text-emerald-400', badge: '#95b776', about: 'A solid move, close to the best.' },
  inaccuracy: { mark: '?!', name: 'Inaccuracy', cls: 'text-amber-300', badge: '#f7c631', about: 'Not a disaster, but a better move was there.' },
  mistake: { mark: '?', name: 'Mistake', cls: 'text-orange-400', badge: '#ffa459', about: 'This gave away a good part of the advantage.' },
  miss: { mark: '✗', name: 'Miss', cls: 'text-rose-300', badge: '#ff7769', about: "The opponent had just slipped, and this move didn't punish it." },
  blunder: { mark: '??', name: 'Blunder', cls: 'text-rose-400', badge: '#fa412d', about: 'A serious error that changed the result of the position.' },
};
const BAD: ReadonlySet<MoveGrade> = new Set(['inaccuracy', 'mistake', 'miss', 'blunder']);

function uciToSan(fen: string, uci: string | null): { san: string; from: Square; to: Square } | null {
  if (!uci) return null;
  try {
    const m = new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    return { san: m.san, from: m.from, to: m.to };
  } catch {
    return null;
  }
}

function sanToSquares(fen: string, san: string): [Square, Square] | null {
  try {
    const m = new Chess(fen).move(san);
    return [m.from, m.to];
  } catch {
    return null;
  }
}

export default function GameReviewScreen() {
  const { gameId = '' } = useParams();
  const game: ReviewGame | undefined = useGames((s) => s.games.find((g) => g.id === gameId) ?? s.engineGames.find((g) => g.id === gameId));
  const [params] = useSearchParams();
  const evals = useGames((s) => s.analyses[gameId]);
  const saveAnalysis = useGames((s) => s.saveAnalysis);

  const positions = useMemo(() => {
    const c = new Chess();
    const out = [{ fen: c.fen(), from: null as Square | null, to: null as Square | null }];
    for (const san of game?.sans ?? []) {
      const m = c.move(san);
      out.push({ fen: c.fen(), from: m.from, to: m.to });
    }
    return out;
  }, [game]);

  const fens = useMemo(() => positions.map((p) => p.fen), [positions]);
  const rep = useMemo(() => (game ? matchRepertoire(game.sans, game.myColor) : null), [game]);
  const book = useMemo(() => (game && rep ? reviewBook(game.sans, rep, game.myColor) : null), [game, rep]);

  const [ply, setPly] = useState(() => {
    const p = Number(params.get('ply'));
    return params.has('ply') && p >= 0 && p < positions.length ? p : book?.kind === 'deviation' ? book.ply : 0;
  });
  /** Your own moves tried from position `at` of the game (only shown while you're still at that position). */
  const [variation, setVariation] = useState<{ at: number; sans: string[] }>({ at: 0, sans: [] });
  const navigate = useNavigate();
  const [live, setLive] = useState<EngineScore | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const cancelled = useRef(false);
  const mobile = useIsMobile();
  const [panelTab, setPanelTab] = useState<'move' | 'report' | 'opening'>('move');

  const bookPlies = useMemo(() => (game ? bookLength(game.sans) : 0), [game]);
  const labels = useMemo(() => {
    const out: MoveGrade[] = [];
    if (!game) return out;
    // Before the engine review, book moves are already known.
    if (!evals) return game.sans.slice(0, bookPlies).map(() => 'book' as const);
    game.sans.forEach((san, i) => {
      out.push(
        gradeMove({
          fen: positions[i].fen,
          san,
          before: evals[i],
          after: evals[i + 1],
          prev: out[i - 1],
          prevTo: positions[i].to ?? undefined,
        }),
      );
    });
    return withBook(out, bookPlies);
  }, [evals, game, positions, bookPlies]);
  const marks = useMemo(
    () => labels.map((g) => ({ text: GRADE_STYLE[g].mark, cls: GRADE_STYLE[g].cls, title: GRADE_STYLE[g].name })),
    [labels],
  );

  const fen = positions[ply]?.fen ?? positions[0].fen;
  const analysing = progress !== null;
  const varSans = variation.at === ply ? variation.sans : [];
  const varPlies = useMemo(() => {
    const c = new Chess(fen);
    return varSans.map((san) => {
      const before = c.fen();
      const m = c.move(san);
      return { san: m.san, from: m.from, to: m.to, before, fen: c.fen() };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, varSans.join(' ')]);
  const varLast = varPlies.length ? varPlies[varPlies.length - 1] : null;
  const boardFen = varLast?.fen ?? fen;

  useEffect(() => {
    if (analysing || (evals && !varLast)) return;
    let stale = false;
    setLive(null);
    engine.analyse(boardFen, 14, (s) => !stale && setLive(s));
    return () => {
      stale = true;
    };
  }, [boardFen, evals, analysing, varLast]);

  useEffect(() => {
    cancelled.current = false;
    return () => {
      cancelled.current = true;
      engine.stop();
    };
  }, []);

  // Coming straight from a finished game vs Stockfish: start the review right away.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (game && !evals && params.get('analyse') && !autoStarted.current) {
      autoStarted.current = true;
      analyseGame();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, evals]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setPly((p) => Math.max(0, p - 1));
      if (e.key === 'ArrowRight') setPly((p) => Math.min(positions.length - 1, p + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [positions.length]);

  if (!game) {
    return (
      <div className="p-10 text-center">
        Game not found. <Link to="/games" className="text-lotus-300 underline">Back to your games</Link>
      </div>
    );
  }

  async function analyseGame() {
    const out: PlyEval[] = [];
    setProgress(0);
    for (let i = 0; i < positions.length; i++) {
      if (cancelled.current) return;
      const c = new Chess(positions[i].fen);
      if (c.isCheckmate()) out.push({ cp: c.turn() === 'w' ? -MATE_CP : MATE_CP, mate: null, best: null });
      else if (c.isGameOver()) out.push({ cp: 0, mate: null, best: null });
      else {
        // Two lines, so a move that was the only good one can be told apart ("great").
        const r = await engine.analyse(positions[i].fen, DEPTH, undefined, 2);
        out.push({ cp: r.cp, mate: r.mate, best: r.bestMove, second: r.second ?? null });
      }
      setProgress((i + 1) / positions.length);
    }
    saveAnalysis(game!.id, out);
    setProgress(null);
  }

  const myMover = game.myColor === 'white' ? 0 : 1;
  const oppColor = game.myColor === 'white' ? 'black' : 'white';
  const material = materialFromFen(boardFen);
  const score: EngineScore | null =
    evals && !varLast ? { cp: evals[ply].cp, mate: evals[ply].mate, depth: DEPTH, bestMove: evals[ply].best, pv: [] } : live;
  const best = uciToSan(boardFen, score?.bestMove ?? null);

  /** Try a move of your own (for either side) from the position on the board. */
  function onMove(from: Square, to: Square, promotion: string): boolean {
    try {
      addMove(new Chess(boardFen).move({ from, to, promotion: promotion || undefined }).san);
      return true;
    } catch {
      return false;
    }
  }
  function addMove(san: string) {
    playMoveSound(san);
    setVariation({ at: ply, sans: [...varSans, san] });
    if (mobile) setPanelTab('move');
  }
  const tryFrom = (at: number, san: string) => {
    setPly(at);
    setVariation({ at, sans: [san] });
    if (mobile) setPanelTab('move');
  };
  const playOn = () =>
    navigate(playOnPath([...game.sans.slice(0, ply), ...varSans], game.myColor, `/games/${game.id}?ply=${ply}`));

  const arrows: [Square, Square, string?][] = [];
  if (book?.kind === 'deviation' && ply === book.ply && !varLast) {
    for (const e of book.expected) {
      const sq = sanToSquares(fen, e.san);
      if (sq) arrows.push([sq[0], sq[1], 'rgba(16, 185, 129, 0.85)']);
    }
  }
  if (best && (evals || (live && live.depth >= 10))) arrows.push([best.from, best.to, 'rgba(56, 189, 248, 0.75)']);

  const last = ply > 0 ? { san: game.sans[ply - 1], label: labels[ply - 1] } : null;
  const prevBest = ply > 0 && evals ? uciToSan(positions[ply - 1].fen, evals[ply - 1].best) : null;

  const moments = labels
    .map((label, i) => ({ label, i }))
    .filter(({ label, i }) => i % 2 === myMover && (label === 'mistake' || label === 'miss' || label === 'blunder'));
  const count = (g: MoveGrade, side: number) => labels.filter((x, i) => x === g && i % 2 === side).length;

  const resultText =
    game.result === 'win'
      ? `You won (${game.resultDetail})`
      : game.result === 'draw'
        ? `Draw (${game.resultDetail})`
        : game.result === 'unfinished'
          ? 'Unfinished game'
          : `You lost (${game.resultDetail})`;
  const isEngineGame = 'source' in game;

  const info = (
    <div className="card p-3 sm:p-4">
      <div className="text-xs uppercase tracking-wider text-lotus-300">
        {game.timeClass} · {new Date(game.endTime * 1000).toLocaleDateString()}
        {!isEngineGame && ` · ${game.rated ? 'rated' : 'casual'}`}
      </div>
      <div className="mt-1 text-lg font-black">{resultText}</div>
      <div className="text-sm text-slate-400">{rep ? rep.name : game.ecoName}</div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        {game.url && (
          <a href={game.url} target="_blank" rel="noreferrer" className="chip hover:bg-white/10">
            Open on chess.com ↗
          </a>
        )}
        <Link
          to={playOnPath(game.sans.slice(0, ply), game.myColor, `/games/${game.id}?ply=${ply}`)}
          className="chip hover:bg-white/10"
        >
          ⚔ Play from here
        </Link>
      </div>
    </div>
  );
  const report = evals && <PhaseReport fens={fens} evals={evals} myColor={game.myColor} sans={game.sans} onJump={setPly} />;
  const bookPanel = <BookPanel book={book} openingName={rep?.name} ecoName={game.ecoName} onJump={setPly} />;
  const lastCard = (
    <div className="card p-3 text-sm">
      {last ? (
        <>
          <span className="text-slate-400">Last move </span>
          <b className="font-mono">{moveLabel(ply - 1, last.san)}</b>
          {last.label && (
            <span className={`ml-2 font-bold ${GRADE_STYLE[last.label].cls}`}>
              {GRADE_STYLE[last.label].mark} {GRADE_STYLE[last.label].name}
            </span>
          )}
          {last.label && <div className="text-xs text-slate-400">{GRADE_STYLE[last.label].about}</div>}
          {last.label && (BAD.has(last.label) || last.label === 'good') && prevBest && prevBest.san !== last.san && (
            <>
              <span className="text-slate-400"> · best was <b className="font-mono text-sky-300">{prevBest.san}</b></span>
              <button className="chip ml-2 hover:bg-white/10" onClick={() => tryFrom(ply - 1, prevBest.san)}>
                ▶ Try {prevBest.san}
              </button>
            </>
          )}
        </>
      ) : (
        <span className="text-slate-400">Starting position</span>
      )}
      {score && (
        <div className="mt-1 text-slate-400">
          Eval {formatScore(score)}
          {best && <> · best here <b className="font-mono text-sky-300">{best.san}</b></>}
        </div>
      )}
      <div className="mt-1 text-xs text-slate-500">Move a piece to try your own idea, or ⚔ Play on against Stockfish from here.</div>
    </div>
  );
  const engineCard = (
    <div className="card space-y-3 p-3 text-sm sm:p-4">
      <div className="font-bold">Engine review</div>
      {analysing ? (
        <>
          <div className="text-slate-400">Stockfish is checking every move… {Math.round(progress * 100)}%</div>
          <Bar value={progress} />
        </>
      ) : evals ? (
        <>
          <div className="grid grid-cols-[1.5rem_1fr_4rem_4rem] items-center gap-x-2 gap-y-0.5 text-center">
            <span />
            <span />
            <span className="text-xs text-slate-400">You</span>
            <span className="text-xs text-slate-400">Opponent</span>
            {GRADES.map((g) => (
              <div key={g} className="contents">
                <span className={`font-bold ${GRADE_STYLE[g].cls}`}>{GRADE_STYLE[g].mark}</span>
                <span className="text-left text-slate-300">{GRADE_STYLE[g].name}</span>
                <span className="font-mono">{count(g, myMover)}</span>
                <span className="font-mono text-slate-400">{count(g, 1 - myMover)}</span>
              </div>
            ))}
          </div>
          {game.accuracy?.me !== undefined && (
            <div className="text-slate-400">chess.com accuracy: {game.accuracy.me.toFixed(1)}% (opponent {game.accuracy.opp?.toFixed(1)}%)</div>
          )}
          {moments.length > 0 ? (
            <div>
              <div className="mb-1 text-slate-400">Your key mistakes</div>
              <div className="space-y-1">
                {moments.map(({ label, i }) => {
                  const b = uciToSan(positions[i].fen, evals[i].best);
                  return (
                    <button
                      key={i}
                      onClick={() => setPly(i)}
                      className="flex w-full items-center gap-2 rounded-lg bg-white/[.03] px-3 py-1.5 text-left hover:bg-white/[.07]"
                    >
                      <span className={`font-mono font-bold ${GRADE_STYLE[label].cls}`}>
                        {moveLabel(i, game.sans[i])}
                        {GRADE_STYLE[label].mark}
                      </span>
                      {b && <span className="text-slate-400">best {b.san}</span>}
                      <span className="ml-auto text-xs text-slate-500">
                        {formatScore(evals[i])} → {formatScore(evals[i + 1])}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-emerald-300">No mistakes, misses or blunders from you — nice game!</div>
          )}
        </>
      ) : (
        <>
          <div className="text-slate-400">Run Stockfish over the whole game to grade every move, from brilliant to blunder.</div>
          <button className="btn-primary w-full" onClick={analyseGame}>
            🔍 Analyse game
          </button>
        </>
      )}
    </div>
  );
  const oppBar = <PlayerBar color={oppColor} name={game.opp.name} rating={game.opp.rating || undefined} material={material} />;
  const myBar = <PlayerBar color={game.myColor} name={game.me.name} rating={game.me.rating || undefined} material={material} />;
  const board = (size: number) => (
    <EvalBoard score={score} orientation={game.myColor} size={size}>
      <Board
        fen={boardFen}
        orientation={game.myColor}
        onMove={analysing ? undefined : onMove}
        arrows={arrows}
        lastMove={varLast ? [varLast.from, varLast.to] : ply > 0 ? [positions[ply].from!, positions[ply].to!] : null}
        badge={
          !varLast && last?.label
            ? { square: positions[ply].to!, text: GRADE_STYLE[last.label].mark, color: GRADE_STYLE[last.label].badge, title: GRADE_STYLE[last.label].name }
            : null
        }
        size={size}
      />
    </EvalBoard>
  );

  const varBest = varLast && live && live.depth >= 10 && best ? best : null;
  const varCard = varLast && (
    <Coach mood="think" title={`🧭 Your idea from move ${moveLabel(ply, varPlies[0].san)}`}>
      <div className="font-mono text-xs text-slate-400">
        {formatMoves(varSans, ply)}
        {ply < game.sans.length && <span className="text-slate-500"> · the game went {moveLabel(ply, game.sans[ply])}</span>}
      </div>
      <div className="mt-1 text-sm">
        <MoveInsight before={varLast.before} san={varLast.san} prev={prevOf(varPlies[varPlies.length - 2] ?? (ply > 0 ? { to: positions[ply].to!, san: game.sans[ply - 1] } : null))} />
      </div>
      <div className="mt-2 border-t border-white/5 pt-2 text-sm text-slate-400">
        Stockfish <b className="font-mono text-slate-200">{live ? formatScore(live) : '…'}</b>
        {varBest && live && (
          <>
            {' '}· best: <span className="font-mono text-sky-300">{formatMoves(pvToSan(boardFen, live.pv.length ? live.pv : [live.bestMove!], 6)?.san ?? [varBest.san], plyOf(boardFen))}</span>
            <button className="chip ml-2 hover:bg-white/10" onClick={() => addMove(varBest.san)}>
              ▶ Play {varBest.san}
            </button>
          </>
        )}
      </div>
    </Coach>
  );

  const nav = varLast ? (
    <div className="flex gap-2">
      <button className="btn-ghost flex-1" onClick={() => setVariation({ at: ply, sans: varSans.slice(0, -1) })}>
        ◀ Undo
      </button>
      <button className="btn-ghost min-w-0 flex-1 truncate px-2" onClick={playOn} title="Continue this position against Stockfish">
        ⚔ Play on
      </button>
      <button className="btn-primary flex-[1.6]" onClick={() => setVariation({ at: ply, sans: [] })}>
        ↩ Back to game
      </button>
    </div>
  ) : (
    <div className="flex gap-2">
      <button className="btn-ghost flex-1" onClick={() => setPly(0)} disabled={ply === 0}>⏮</button>
      <button className="btn-ghost flex-1" onClick={() => setPly(ply - 1)} disabled={ply === 0}>◀</button>
      <button className="btn-ghost flex-1" onClick={() => setPly(ply + 1)} disabled={ply === positions.length - 1}>▶</button>
      <button className="btn-ghost flex-1" onClick={() => setPly(positions.length - 1)} disabled={ply === positions.length - 1}>⏭</button>
      <button className="btn-ghost min-w-0 flex-[1.4] truncate px-2" onClick={playOn} title="Continue from this position against Stockfish">
        ⚔{!mobile && ' Play on'}
      </button>
    </div>
  );

  const TABS = [
    ['move', 'Move'],
    ['report', evals ? 'Report' : analysing ? `Report ${Math.round((progress ?? 0) * 100)}%` : 'Report'],
    ['opening', 'Opening'],
  ] as const;
  return (
    <BoardScreen
      top={
        mobile ? (
          <div className="flex items-center gap-2">
            <Link to="/games" className="btn-ghost shrink-0 px-2.5 py-1.5 text-sm" aria-label="Back to my games">
              ←
            </Link>
            <div className="min-w-0 flex-1">{oppBar}</div>
          </div>
        ) : (
          <Link to="/games" className="btn-ghost self-start px-3 py-2 text-sm">
            ← My games
          </Link>
        )
      }
      above={!mobile && oppBar}
      below={
        <>
          {myBar}
          {varLast ? (
            // While trying your own moves, the strip shows the game up to here and then your moves.
            <MoveStrip
              sans={[...game.sans.slice(0, ply), ...varSans]}
              current={ply + varSans.length}
              onJump={(i) => (i < ply ? setPly(i + 1) : setVariation({ at: ply, sans: varSans.slice(0, i - ply + 1) }))}
            />
          ) : (
            <MoveStrip sans={game.sans} current={ply} onJump={(i) => setPly(i + 1)} marks={marks} />
          )}
        </>
      }
      panel={
        mobile ? (
          <>
            <div className="sticky top-0 z-10 flex gap-1 rounded-xl bg-ink-800 p-1">
              {TABS.map(([id, label]) => (
                <button key={id} className={`tab px-1 py-1.5 text-xs ${panelTab === id ? 'tab-active' : ''}`} onClick={() => setPanelTab(id)}>
                  {label}
                </button>
              ))}
            </div>
            {panelTab === 'move' && varCard}
            {panelTab === 'move' && !varLast && lastCard}
            {panelTab === 'move' && info}
            {panelTab === 'report' && report}
            {panelTab === 'report' && engineCard}
            {panelTab === 'opening' && bookPanel}
          </>
        ) : (
          <>
            {varCard}
            {!varLast && lastCard}
            {info}
            {report}
            {engineCard}
            {bookPanel}
          </>
        )
      }
      actions={nav}
    >
      {(w, h) => board(evalBoardSize(w, h, mobile))}
    </BoardScreen>
  );
}

function BookPanel({
  book,
  openingName,
  ecoName,
  onJump,
}: {
  book: ReturnType<typeof reviewBook> | null;
  openingName?: string;
  ecoName: string;
  onJump: (ply: number) => void;
}) {
  if (!book) {
    return (
      <Coach mood="think" title="Opening check">
        This game’s opening ({ecoName}) isn’t in your repertoire yet, so there’s no book to compare against.
      </Coach>
    );
  }
  if (book.kind === 'complete') {
    return (
      <Coach mood="party" title="Opening check">
        You followed “{book.title}” all the way to the end of the lesson (move {Math.ceil(book.ply / 2)}). 👏
      </Coach>
    );
  }
  if (book.kind === 'short') {
    return (
      <Coach mood="happy" title="Opening check">
        The game ended while you were still in your {openingName} preparation.
      </Coach>
    );
  }
  const expected = book.expected.slice(0, 3);
  return (
    <Coach mood={book.by === 'me' ? 'sad' : 'happy'} title="Opening check">
      {book.by === 'me' ? (
        <>
          You left your {openingName} preparation with <b className="font-mono">{moveLabel(book.ply, book.played)}</b>. Your lessons play{' '}
          {expected.map((e, k) => (
            <span key={e.lessonId}>
              {k > 0 && ' or '}
              <b className="font-mono text-emerald-300">{e.san}</b>
            </span>
          ))}{' '}
          here (green arrow).
        </>
      ) : (
        <>
          Your opponent left book with <b className="font-mono">{moveLabel(book.ply, book.played)}</b>. Book moves were{' '}
          {expected.map((e, k) => (
            <span key={e.lessonId}>
              {k > 0 && ', '}
              <b className="font-mono text-emerald-300">{e.san}</b>
            </span>
          ))}
          . From here you were on your own.
        </>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        <button className="chip hover:bg-white/10" onClick={() => onJump(book.ply)}>
          Jump to move
        </button>
        {expected.map((e) => (
          <Link key={e.lessonId} to={`/lesson/${e.lessonId}`} className="chip hover:bg-white/10">
            📘 {e.title}
          </Link>
        ))}
        {book.by === 'me' && <DrillButton lessonIds={expected.map((e) => e.lessonId)} />}
      </div>
    </Coach>
  );
}

/** Put the lines the player should have followed into Daily Review. */
function DrillButton({ lessonIds }: { lessonIds: string[] }) {
  const cards = useProgress((s) => s.cards);
  const queueLines = useProgress((s) => s.queueLines);
  const now = Date.now();
  const inReview = lessonIds.every((id) => cards[id] && cards[id].due <= now);
  return inReview ? (
    <Link to="/review" className="chip text-emerald-300 hover:bg-white/10">
      ✓ In Daily Review
    </Link>
  ) : (
    <button className="chip hover:bg-white/10" onClick={() => queueLines(lessonIds)}>
      🧠 Drill in review
    </button>
  );
}

