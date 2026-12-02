import { type EngineScore, formatScore, whiteShare } from '../engine/stockfish';
import { useIsMobile } from '../hooks/useIsMobile';
import { fitBoard } from './BoardScreen';

/** Height of the horizontal phone bar plus its gap to the board. */
const PHONE_BAR = 18;

export default function EvalBar({
  score,
  orientation,
  horizontal = false,
}: {
  score: EngineScore | null;
  orientation: 'white' | 'black';
  /** Phones: a thin bar across the top of the board instead of one down its side, so the board can be wider. */
  horizontal?: boolean;
}) {
  const share = whiteShare(score);
  const label = formatScore(score).replace('+', '');
  if (horizontal) {
    // White's share grows from the side nearest the player who has White.
    const whiteLeft = orientation === 'white';
    const labelOnWhite = share >= 0.5;
    return (
      <div className="relative h-3.5 w-full shrink-0 overflow-hidden rounded-md bg-chess-black ring-1 ring-white/10" title={`Evaluation ${label}`}>
        <div
          className={`absolute inset-y-0 bg-chess-white transition-all duration-500 ${whiteLeft ? 'left-0' : 'right-0'}`}
          style={{ width: `${share * 100}%` }}
        />
        <div
          className={`absolute inset-y-0 px-1.5 text-[10px] font-bold leading-[14px] ${
            labelOnWhite === whiteLeft ? 'left-0' : 'right-0'
          } ${labelOnWhite ? 'text-chess-black' : 'text-chess-white'}`}
        >
          {label}
        </div>
      </div>
    );
  }
  const whiteBottom = orientation === 'white';
  return (
    <div className="relative w-6 shrink-0 self-stretch overflow-hidden rounded-lg bg-chess-black ring-1 ring-white/10" title={`Evaluation ${label}`}>
      <div
        className={`absolute inset-x-0 bg-chess-white transition-all duration-500 ${whiteBottom ? 'bottom-0' : 'top-0'}`}
        style={{ height: `${share * 100}%` }}
      />
      <div
        className={`absolute inset-x-0 text-center text-[10px] font-bold ${
          share >= 0.5 === whiteBottom ? 'bottom-1 text-chess-black' : 'top-1 text-chess-white'
        }`}
      >
        {label}
      </div>
    </div>
  );
}

/**
 * A board with its eval bar: across the top on phones, down the side on desktop. `hideEval` keeps the bar's space
 * so switching it off doesn't resize the board.
 */
export function EvalBoard({
  score,
  orientation,
  size,
  hideEval = false,
  children,
}: {
  score: EngineScore | null;
  orientation: 'white' | 'black';
  size: number;
  hideEval?: boolean;
  children: React.ReactNode;
}) {
  const mobile = useIsMobile();
  if (mobile) {
    return (
      <div className="flex flex-col gap-1" style={{ width: size }}>
        <div className={hideEval ? 'invisible' : ''}>
          <EvalBar score={score} orientation={orientation} horizontal />
        </div>
        {children}
      </div>
    );
  }
  return (
    <div className="flex gap-1.5">
      <div className={`flex ${hideEval ? 'invisible' : ''}`}>
        <EvalBar score={score} orientation={orientation} />
      </div>
      {children}
    </div>
  );
}

/** Board side for an EvalBoard in (width, height). */
export function evalBoardSize(width: number, height: number, mobile: boolean) {
  return mobile ? fitBoard(width, height - PHONE_BAR) : fitBoard(width, height, 30);
}
