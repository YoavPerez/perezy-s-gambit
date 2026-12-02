import { useEffect, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { type EngineScore, engine } from '../engine/stockfish';
import { nullMoveFen } from '../logic/explain';
import { winningChances } from '../logic/gameReview';

const DEPTH = 16;
const THREAT_DEPTH = 12;
const PV_PLIES = 8;

interface Line {
  san: string[];
  from: Square;
  to: Square;
}

/** Engine moves (UCI) as SAN from a position, stopping at the first one that doesn't fit. */
export function pvToSan(fen: string, pv: string[], max = PV_PLIES): Line | null {
  const c = new Chess(fen);
  const san: string[] = [];
  let first: { from: Square; to: Square } | null = null;
  for (const uci of pv.slice(0, max)) {
    try {
      const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      san.push(m.san);
      first ??= { from: m.from, to: m.to };
    } catch {
      break;
    }
  }
  return first ? { san, ...first } : null;
}

/** 0-based ply of the side to move in a FEN, for move numbering. */
export function plyOf(fen: string) {
  const [, turn, , , , full] = fen.split(' ');
  return (Number(full) - 1) * 2 + (turn === 'b' ? 1 : 0);
}

/** Stockfish's view of a position, plus what the side that just moved threatens (found with a null move). */
/** With `withThreat` off only the position itself is analysed (cheaper, for a plain eval bar). */
export function useAnalysis(fen: string | null, withThreat = true) {
  const [score, setScore] = useState<EngineScore | null>(null);
  const [threat, setThreat] = useState<EngineScore | null>(null);
  useEffect(() => {
    let stale = false;
    setScore(null);
    setThreat(null);
    if (!fen) return;
    const c = new Chess(fen);
    if (c.isGameOver()) return;
    (async () => {
      const main = await engine.analyse(fen, DEPTH, (s) => !stale && setScore(s));
      // A position with the mover in check has no null move: the "threat" would be capturing the king.
      if (stale || !withThreat || !main.bestMove || c.isCheck()) return;
      const t = await engine.analyse(nullMoveFen(fen!), THREAT_DEPTH);
      if (!stale && t.bestMove) setThreat(t);
    })();
    return () => {
      stale = true;
    };
  }, [fen, withThreat]);
  return { score, threat };
}


/** How dangerous the side-that-just-moved's threat is, from the gain in winning chances it would bring. */
export function threatLevel(fen: string, score: EngineScore | null, threat: EngineScore | null): 'serious' | 'real' | 'none' {
  if (!score || !threat) return 'none';
  const mover = fen.split(' ')[1] === 'w' ? 'b' : 'w';
  const gain = (mover === 'w' ? 1 : -1) * (winningChances(threat) - winningChances(score));
  return gain >= 0.3 ? 'serious' : gain >= 0.12 ? 'real' : 'none';
}
