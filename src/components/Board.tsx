import { useEffect, useMemo, useRef, useState } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess, type Square } from 'chess.js';
import { useProgress } from '../store/progress';

export const BOARD_THEMES = {
  rose: { light: '#f3e4e8', dark: '#b4778a' },
  green: { light: '#eeeed2', dark: '#769656' },
  blue: { light: '#dee3e6', dark: '#8ca2ad' },
  wood: { light: '#f0d9b5', dark: '#b58863' },
} as const;

interface Props {
  fen: string;
  orientation: 'white' | 'black';
  /** Return true to accept the move. Omit to make the board read-only. */
  onMove?: (from: Square, to: Square, promotion: string) => boolean;
  arrows?: [Square, Square, string?][];
  highlights?: Partial<Record<Square, string>>;
  lastMove?: [Square, Square] | null;
  /** Briefly flash a square red (wrong move). */
  flash?: Square | null;
  maxWidth?: number;
  /** Fixed board side in pixels (phone layout); otherwise the board fills its container up to maxWidth. */
  size?: number;
}

export default function Board({ fen, orientation, onMove, arrows = [], highlights = {}, lastMove, flash, maxWidth = 640, size }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(480);
  const [selected, setSelected] = useState<Square | null>(null);
  const theme = useProgress((s) => s.settings.boardTheme);
  const showCoords = useProgress((s) => s.settings.showCoordinates);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || size) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.min(maxWidth, Math.floor(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [maxWidth, size]);

  useEffect(() => setSelected(null), [fen]);

  const targets = useMemo(() => {
    if (!selected) return [] as Square[];
    try {
      return new Chess(fen).moves({ square: selected, verbose: true }).map((m) => m.to as Square);
    } catch {
      return [];
    }
  }, [fen, selected]);

  const squareStyles = useMemo(() => {
    const st: Record<string, React.CSSProperties> = {};
    if (lastMove) {
      st[lastMove[0]] = { background: 'rgba(250, 204, 21, 0.35)' };
      st[lastMove[1]] = { background: 'rgba(250, 204, 21, 0.45)' };
    }
    for (const [sq, color] of Object.entries(highlights)) st[sq] = { ...st[sq], boxShadow: `inset 0 0 0 4px ${color}` };
    if (selected) st[selected] = { ...st[selected], background: 'rgba(236, 72, 153, 0.45)' };
    for (const t of targets) {
      st[t] = {
        ...st[t],
        backgroundImage: 'radial-gradient(circle, rgba(15,17,23,.35) 22%, transparent 24%)',
      };
    }
    if (flash) st[flash] = { ...st[flash], background: 'rgba(239, 68, 68, 0.6)' };
    return st;
  }, [lastMove, highlights, selected, targets, flash]);

  const turn = fen.split(' ')[1];

  function attempt(from: Square, to: Square, piece?: string): boolean {
    if (!onMove) return false;
    const isPawn = piece ? piece[1] === 'P' : new Chess(fen).get(from)?.type === 'p';
    const promo = isPawn && (to[1] === '8' || to[1] === '1') ? 'q' : '';
    const ok = onMove(from, to, promo);
    setSelected(null);
    return ok;
  }

  function onSquareClick(square: Square) {
    if (!onMove) return;
    const c = new Chess(fen);
    const p = c.get(square);
    if (selected && targets.includes(square)) {
      attempt(selected, square);
      return;
    }
    if (p && p.color === turn) setSelected(square === selected ? null : square);
    else setSelected(null);
  }

  const colors = BOARD_THEMES[theme] ?? BOARD_THEMES.rose;
  // react-chessboard keys arrows by from-to: two arrows on the same squares get the same React key, and the old
  // one is then never removed, so arrows from earlier positions pile up. Keep only the first arrow per square pair.
  const boardArrows = useMemo(() => {
    const seen = new Set<string>();
    return arrows
      .filter(([a, b]) => a !== b && !seen.has(a + b) && seen.add(a + b))
      .map(([a, b, c]) => [a, b, c ?? 'rgba(236, 72, 153, 0.8)']);
  }, [arrows]);

  return (
    <div ref={wrapRef} className={size ? 'shrink-0' : 'w-full min-w-0'} style={size ? { width: size } : { maxWidth }}>
      <Chessboard
        id="main-board"
        position={fen}
        boardWidth={size ?? width}
        boardOrientation={orientation}
        arePiecesDraggable={!!onMove}
        isDraggablePiece={({ piece }) => piece[0] === turn}
        onPieceDrop={(from, to, piece) => attempt(from, to, piece)}
        onSquareClick={onSquareClick}
        customArrows={boardArrows as never}
        customSquareStyles={squareStyles}
        customDarkSquareStyle={{ backgroundColor: colors.dark }}
        customLightSquareStyle={{ backgroundColor: colors.light }}
        customBoardStyle={{ borderRadius: '12px', boxShadow: '0 20px 50px rgba(0,0,0,.45)' }}
        showBoardNotation={showCoords}
        animationDuration={220}
        autoPromoteToQueen
      />
    </div>
  );
}
