import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Chess, type Square } from 'chess.js';
import Board from '../components/Board';
import { EvalBoard, evalBoardSize } from '../components/EvalBar';
import PlayerBar from '../components/PlayerBar';
import MoveInsight, { prevOf } from '../components/MoveInsight';
import { Coach, MoveStrip } from '../components/ui';
import BoardScreen from '../components/BoardScreen';
import { useIsMobile } from '../hooks/useIsMobile';
import { OPENINGS } from '../data/openings';
import type { Side } from '../data/schema';
import { type EngineScore, engine, formatScore } from '../engine/stockfish';
import { materialFromFen } from '../logic/material';
import { parseLine } from '../logic/pgn';
import { play, playMoveSound } from '../logic/sound';
import { useProgress } from '../store/progress';
import { type EngineGame, useGames } from '../store/games';
import { matchRepertoire } from '../logic/gameReview';
import { backLabel } from '../logic/playOn';

const LEVELS = [
  { skill: 0, label: 'Beginner (~800)', elo: 800 },
  { skill: 3, label: 'Casual (~1100)', elo: 1100 },
  { skill: 6, label: 'Club (~1400)', elo: 1400 },
  { skill: 10, label: 'Strong club (~1800)', elo: 1800 },
  { skill: 15, label: 'Expert (~2200)', elo: 2200 },
  { skill: 20, label: 'Maximum', elo: 3000 },
];

const newGameId = () => `sf-${Date.now()}`;

export default function PlayScreen() {
  const [params] = useSearchParams();
  const [startMoves, setStartMoves] = useState(params.get('moves') ?? '');
  const [side, setSide] = useState<Side>((params.get('side') as Side) || 'white');
  /** The lesson, review, quiz or game this game was continued from, to go back to. */
  const back = params.get('back');
  const skill = useProgress((s) => s.settings.engineSkill);
  const updateSettings = useProgress((s) => s.updateSettings);
  const [sans, setSans] = useState<string[]>(() => parseLine(startMoves).map((p) => p.san));
  const [score, setScore] = useState<EngineScore | null>(null);
  const [showEval, setShowEval] = useState(true);
  const [thinking, setThinking] = useState(false);
  const [hint, setHint] = useState<{ fen: string; from: Square; to: Square; san: string } | null>(null);
  const [hintLoading, setHintLoading] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [gameId, setGameId] = useState(newGameId);
  const saveEngineGame = useGames((s) => s.saveEngineGame);
  const navigate = useNavigate();
  const mobile = useIsMobile();
  const [showSettings, setShowSettings] = useState(false);
  const bookLength = useMemo(() => parseLine(startMoves).length, [startMoves]);

  const game = useMemo(() => {
    const c = new Chess();
    for (const s of sans) c.move(s);
    return c;
  }, [sans]);
  const fen = game.fen();
  const history = game.history({ verbose: true });
  const lastMv = history[history.length - 1];
  const myColor = side === 'white' ? 'w' : 'b';
  const myTurn = game.turn() === myColor;
  const material = materialFromFen(fen);
  const over = game.isGameOver();
  // A hint only belongs to the position it was computed for.
  const shownHint = hint && hint.fen === fen ? hint : null;
  /** The position on the board now, for answers that arrive after a move was made. */
  const fenNow = useRef(fen);
  fenNow.current = fen;

  useEffect(() => {
    if (over) {
      setThinking(false);
      return;
    }
    let cancelled = false;
    if (!myTurn) {
      setThinking(true);
      engine.play(fen, skill, 500 + skill * 40).then((r) => {
        if (cancelled || !r.bestMove) return;
        const c = new Chess(fen);
        const mv = c.move({ from: r.bestMove.slice(0, 2), to: r.bestMove.slice(2, 4), promotion: r.bestMove[4] });
        playMoveSound(mv.san);
        setThinking(false);
        setSans((s) => [...s, mv.san]);
      });
    } else {
      // Take back / restart / switch sides while Stockfish was thinking: its move is dropped, so stop "thinking…".
      setThinking(false);
      if (showEval) engine.analyse(fen, 14, (s) => !cancelled && setScore(s));
    }
    return () => {
      cancelled = true;
    };
  }, [fen, myTurn, over, skill, showEval]);

  useEffect(() => () => engine.stop(), []);

  function record(): EngineGame {
    const level = LEVELS.find((l) => l.skill === skill) ?? LEVELS[0];
    let detail = 'unfinished';
    if (game.isCheckmate()) detail = 'checkmate';
    else if (game.isStalemate()) detail = 'stalemate';
    else if (game.isThreefoldRepetition()) detail = 'repetition';
    else if (game.isInsufficientMaterial()) detail = 'insufficient material';
    else if (game.isDraw()) detail = '50-move rule';
    return {
      id: gameId,
      source: 'engine',
      url: '',
      endTime: Math.floor(Date.now() / 1000),
      timeClass: 'vs Stockfish',
      timeControl: '-',
      rated: false,
      myColor: side,
      result: game.isCheckmate() ? (myTurn ? 'loss' : 'win') : game.isDraw() ? 'draw' : 'unfinished',
      resultDetail: detail,
      me: { name: 'You', rating: 0 },
      opp: { name: `Stockfish · ${level.label.replace(/ \(.*\)/, '')}`, rating: level.elo },
      sans,
      eco: '',
      ecoName: matchRepertoire(sans, side)?.name ?? 'Game vs Stockfish',
    };
  }

  // Finished games are saved automatically so they show up in My games for review.
  useEffect(() => {
    if (over && sans.length > bookLength) saveEngineGame(record());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);

  function reviewGame() {
    engine.stop();
    saveEngineGame(record());
    navigate(`/games/${gameId}?analyse=1`);
  }

  function newGame(moves: string) {
    setSans(parseLine(moves).map((p) => p.san));
    setHintsUsed(0);
    setGameId(newGameId());
  }

  function onMove(from: Square, to: Square, promo: string) {
    if (!myTurn || over) return false;
    const c = new Chess(fen);
    try {
      const mv = c.move({ from, to, promotion: promo || undefined });
      playMoveSound(mv.san);
      setSans((s) => [...s, mv.san]);
      if (c.isCheckmate()) play('success');
      return true;
    } catch {
      return false;
    }
  }

  async function getHint() {
    const at = fen;
    setHintLoading(true);
    const r = await engine.analyse(at, 16, (s) => showEval && setScore(s));
    setHintLoading(false);
    // You moved while the hint was loading: it's for a position that's gone, so it isn't shown or counted.
    if (!r.bestMove || fenNow.current !== at) return;
    try {
      const mv = new Chess(at).move({ from: r.bestMove.slice(0, 2), to: r.bestMove.slice(2, 4), promotion: r.bestMove[4] });
      setHint({ fen: at, from: mv.from, to: mv.to, san: mv.san });
      setHintsUsed((n) => n + 1);
    } catch {
      // The engine answered for a position that is no longer on the board.
    }
  }

  function takeBack() {
    engine.stop();
    setSans((s) => {
      let n = s.slice(0, -1);
      if (n.length && new Chess(fenOf(n)).turn() !== myColor) n = n.slice(0, -1);
      return n;
    });
  }

  function loadOpening(id: string) {
    const o = OPENINGS.find((x) => x.id === id);
    const moves = o ? o.moves : '';
    setStartMoves(moves);
    newGame(moves);
    if (o) setSide(o.side);
  }

  let status = myTurn ? 'Your move.' : 'Stockfish is thinking…';
  if (game.isCheckmate()) status = myTurn ? 'Checkmate — Stockfish wins.' : 'Checkmate — you win! 🎉';
  else if (game.isDraw()) status = 'Draw.';
  else if (game.isCheck()) status = `Check! ${status}`;

  const oppBar = (
    <PlayerBar color={side === 'white' ? 'black' : 'white'} name="Stockfish" material={material}>
      {thinking && <span className="text-xs text-slate-400">thinking…</span>}
    </PlayerBar>
  );
  const myBar = <PlayerBar color={side} name="You" material={material} />;
  const board = (size: number) => (
    <EvalBoard score={score} orientation={side} size={size} hideEval={!showEval}>
      <Board
        fen={fen}
        orientation={side}
        onMove={myTurn && !over ? onMove : undefined}
        lastMove={lastMv ? [lastMv.from, lastMv.to] : null}
        arrows={shownHint ? [[shownHint.from, shownHint.to, 'rgba(250, 204, 21, 0.85)']] : []}
        size={size}
      />
    </EvalBoard>
  );

  const coach = (
    <Coach mood={game.isCheckmate() ? (myTurn ? 'sad' : 'party') : thinking ? 'think' : 'neutral'}>
      {status}
      {bookLength > 0 && sans.length <= bookLength && (
        <div className="mt-1 text-sm text-slate-400">
          {back ? 'Starting from your position' : 'Starting from the end of your opening line'} — now play it out!
        </div>
      )}
      {showEval && score && <div className="mt-1 text-sm text-slate-400">Eval: {formatScore(score)}</div>}
      {lastMv && (
        <div className="mt-2 border-t border-white/5 pt-2 text-sm">
          <div className="font-mono text-xs text-slate-400">
            {lastMv.color === myColor ? 'Your' : 'Stockfish’s'} {Math.ceil(history.length / 2)}
            {lastMv.color === 'w' ? '.' : '...'} {lastMv.san}
          </div>
          <MoveInsight before={lastMv.before} san={lastMv.san} prev={prevOf(history[history.length - 2])} />
        </div>
      )}
      {back && (
        <Link to={back} className="chip mt-2 inline-block hover:bg-white/10">
          {backLabel(back)}
        </Link>
      )}
      {shownHint && (
        <div className="mt-1 text-sm">
          💡 Try <b className="font-mono text-amber-300">{shownHint.san}</b> (yellow arrow).
        </div>
      )}
    </Coach>
  );
  const settings = (
    <div className="card space-y-3 p-4 text-sm">
      <label className="block">
        <span className="text-slate-400">Engine strength</span>
        <select
          className="mt-1 w-full rounded-lg bg-ink-700 px-3 py-2"
          value={skill}
          onChange={(e) => updateSettings({ engineSkill: Number(e.target.value) })}
        >
          {LEVELS.map((l) => (
            <option key={l.skill} value={l.skill}>
              {l.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-slate-400">Start from opening</span>
        <select className="mt-1 w-full rounded-lg bg-ink-700 px-3 py-2" defaultValue="" onChange={(e) => loadOpening(e.target.value)}>
          <option value="">— Current / starting position —</option>
          {OPENINGS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.side === 'white' ? '♔' : '♚'} {o.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={showEval} onChange={(e) => setShowEval(e.target.checked)} />
        Show evaluation bar
      </label>
      <div className="flex flex-wrap gap-2">
        <button
          className="btn-ghost flex-1"
          onClick={() => {
            setSide(side === 'white' ? 'black' : 'white');
            setGameId(newGameId());
          }}
        >
          ⇅ Switch sides
        </button>
        {!over && (
          <button className="btn-ghost w-full" onClick={reviewGame} disabled={sans.length <= bookLength}>
            📊 Save &amp; review so far
          </button>
        )}
      </div>
    </div>
  );

  return (
    <BoardScreen
      top={!mobile && <h1 className="text-2xl font-extrabold">⚔ Play vs Stockfish</h1>}
      above={oppBar}
      below={
        <>
          {myBar}
          <MoveStrip sans={sans} current={sans.length} />
        </>
      }
      panel={
        <>
          {coach}
          {(showSettings || !mobile) && settings}
        </>
      }
      actions={
        <div className="flex gap-2">
          {over ? (
            <button className="btn-primary flex-[2]" onClick={reviewGame}>
              📊 Review
            </button>
          ) : (
            <button className="btn-primary flex-[2]" onClick={getHint} disabled={!myTurn || hintLoading || !!shownHint}>
              {hintLoading ? 'Thinking…' : '💡 Hint'}
              {hintsUsed > 0 && <span className="text-xs font-normal opacity-80">({hintsUsed})</span>}
            </button>
          )}
          <button className="btn-ghost flex-1" onClick={takeBack} disabled={sans.length <= 0} aria-label="Take back" title="Take back">
            ↶{!mobile && ' Take back'}
          </button>
          <button className="btn-ghost flex-1" onClick={() => newGame(startMoves)} aria-label="Restart" title="Restart">
            ↻{!mobile && ' Restart'}
          </button>
          {mobile && (
            <button className={`btn-ghost flex-1 ${showSettings ? 'bg-white/15' : ''}`} onClick={() => setShowSettings(!showSettings)} aria-label="Settings">
              ⚙
            </button>
          )}
        </div>
      }
    >
      {(w, h) => board(evalBoardSize(w, h, mobile))}
    </BoardScreen>
  );
}

function fenOf(sans: string[]) {
  const c = new Chess();
  for (const s of sans) c.move(s);
  return c.fen();
}
