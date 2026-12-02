import { useMemo } from 'react';
import { type PrevMove, explainMove } from '../logic/explain';
import { motivation, useMotivationsReady } from '../logic/motivation';

/**
 * Why a move was played (the lesson note, or the shared book note for the position) plus what it does on the board.
 * With no note at all, the board facts become the main text.
 */
export default function MoveInsight({ before, san, note, prev }: { before: string; san: string; note?: string; prev?: PrevMove | null }) {
  useMotivationsReady();
  const why = note ?? motivation(before, san);
  const prevTo = prev?.to;
  const prevCapture = prev?.capture;
  const facts = useMemo(
    () => explainMove(before, san, prevTo ? { to: prevTo, capture: !!prevCapture } : null),
    [before, san, prevTo, prevCapture],
  );
  if (!why && !facts.length) return null;
  return (
    <>
      {why && <div>{why}</div>}
      {facts.length > 0 && (
        <ul className={`space-y-0.5 text-sm ${why ? 'mt-2 text-slate-400' : 'text-slate-200'}`}>
          {facts.map((f) => (
            <li key={f} className="flex gap-1.5">
              <span className="text-sky-400">▸</span>
              {f}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** The previous ply as the explainer wants it, from SAN. */
export function prevOf(p: { to: string; san: string } | null | undefined): PrevMove | null {
  return p ? { to: p.to, capture: p.san.includes('x') } : null;
}
