/** Lookup key for a why-note: the position a move is played from (placement, side, castling) and the move. */
export const whyKey = (fen: string, san: string) => `${fen.split(' ').slice(0, 3).join(' ')}|${san}`;
