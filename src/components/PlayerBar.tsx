import type { Side } from '../data/schema';
import type { Material, PieceType } from '../logic/material';

const GLYPH: Record<'w' | 'b', Record<PieceType, string>> = {
  w: { q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
};

/** Player name with the opponent pieces they have captured and their point lead, chess.com style. */
export default function PlayerBar({
  color,
  name,
  rating,
  material,
  children,
}: {
  color: Side;
  name: string;
  rating?: number;
  material: Material;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex w-full min-w-0 items-center gap-2 text-sm">
      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-base ${color === 'white' ? 'bg-chess-white text-chess-black' : 'bg-chess-black text-chess-white ring-1 ring-white/20'}`}>
        {color === 'white' ? '♔' : '♚'}
      </span>
      <span className="truncate font-semibold">
        {name}
        {rating !== undefined && <span className="font-normal text-slate-400"> ({rating})</span>}
      </span>
      <Captured color={color} material={material} />
      <span className="ml-auto shrink-0">{children}</span>
    </div>
  );
}

/** The opponent pieces `color` has captured, and its point lead if it's ahead. */
function Captured({ color, material, reverse = false }: { color: Side; material: Material; reverse?: boolean }) {
  const me = color === 'white' ? 'w' : 'b';
  const them = me === 'w' ? 'b' : 'w';
  const lead = me === 'w' ? material.diff : -material.diff;
  const taken = material.captured[me];
  return (
    <span className={`flex min-w-0 items-center gap-1 ${reverse ? 'flex-row-reverse' : ''}`}>
      <span
        className="flex min-w-0 items-center overflow-hidden text-lg leading-none text-slate-300"
        title={`Material on board: ${material.points[me]} vs ${material.points[them]} points`}
      >
        {taken.map((t, i) => (
          <span key={i} className={i > 0 && taken[i - 1] === t ? '-ml-1.5' : 'ml-0.5'}>
            {GLYPH[them][t]}
          </span>
        ))}
      </span>
      {lead > 0 && <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 text-xs font-bold text-emerald-300">+{lead}</span>}
    </span>
  );
}

/**
 * One slim row for boards without player bars (lessons, review): the pieces you've taken and your lead on the left,
 * the opponent's on the right. Always the same height, so captures never move the board.
 */
export function MaterialRow({ side, material }: { side: Side; material: Material }) {
  return (
    <div className="flex h-5 w-full min-w-0 items-center justify-between gap-2 overflow-hidden" aria-label="Captured pieces">
      <Captured color={side} material={material} />
      <Captured color={side === 'white' ? 'black' : 'white'} material={material} reverse />
    </div>
  );
}
