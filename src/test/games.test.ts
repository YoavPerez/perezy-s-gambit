import { describe, expect, it } from 'vitest';
import { type RawGame, normalizeGame, openingFamily, openingNameFromEcoUrl } from '../logic/chesscom';
import { bookSummary, classifyMove, linesToDrill, emptyStat, matchRepertoire, missingOpenings, openingStats, reviewBook, sortStats } from '../logic/gameReview';
import { materialFromFen } from '../logic/material';
import { fenAfter } from '../logic/pgn';
import { findLesson, findOpening } from '../data/openings';

function chessComPgn(moves: string, result = '1-0') {
  return `[Event "Live Chess"]
[Site "Chess.com"]
[White "MeUser"]
[Black "Opponent"]
[Result "${result}"]
[ECO "C50"]
[ECOUrl "https://www.chess.com/openings/Italian-Game-3...Bc5-4.c3"]

${moves} ${result}`;
}

function raw(overrides: Partial<RawGame> = {}): RawGame {
  return {
    url: 'https://www.chess.com/game/live/123',
    uuid: 'abc-123',
    pgn: chessComPgn('1. e4 {[%clk 0:02:59.9]} 1... e5 {[%clk 0:02:59]} 2. Nf3 {[%clk 0:02:58]} 2... Nc6 {[%clk 0:02:57]} 3. Bc4 {[%clk 0:02:56]} 3... Bc5 {[%clk 0:02:55]}'),
    end_time: 1_700_000_000,
    time_class: 'blitz',
    time_control: '180',
    rated: true,
    rules: 'chess',
    eco: 'https://www.chess.com/openings/Italian-Game-3...Bc5-4.c3',
    accuracies: { white: 91.2, black: 80.5 },
    white: { username: 'MeUser', rating: 1500, result: 'win' },
    black: { username: 'Opponent', rating: 1480, result: 'resigned' },
    ...overrides,
  };
}

describe('chess.com import', () => {
  it('normalizes a game from the player’s point of view', () => {
    const g = normalizeGame(raw(), 'meuser')!;
    expect(g.myColor).toBe('white');
    expect(g.result).toBe('win');
    expect(g.resultDetail).toBe('resigned');
    expect(g.sans).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5']);
    expect(g.ecoName).toBe('Italian Game');
    expect(g.accuracy).toEqual({ me: 91.2, opp: 80.5 });
    expect(g.opp).toEqual({ name: 'Opponent', rating: 1480 });
  });

  it('maps results for the black player, including draws', () => {
    const loss = normalizeGame(raw(), 'opponent')!;
    expect(loss.myColor).toBe('black');
    expect(loss.result).toBe('loss');
    const draw = normalizeGame(
      raw({ white: { username: 'MeUser', rating: 1500, result: 'repetition' }, black: { username: 'Opponent', rating: 1480, result: 'repetition' } }),
      'MeUser',
    )!;
    expect(draw.result).toBe('draw');
  });

  it('skips variants, custom positions and other players’ games', () => {
    expect(normalizeGame(raw({ rules: 'chess960' }), 'meuser')).toBeNull();
    expect(normalizeGame(raw({ initial_setup: '8/8/8/8/8/8/8/K6k w - - 0 1' }), 'meuser')).toBeNull();
    expect(normalizeGame(raw(), 'someoneelse')).toBeNull();
  });

  it('extracts opening names and families', () => {
    expect(openingNameFromEcoUrl('https://www.chess.com/openings/Sicilian-Defense-Closed-Variation-2...Nc6-3.g3')).toBe(
      'Sicilian Defense Closed Variation',
    );
    expect(openingNameFromEcoUrl('')).toBe('Unknown opening');
    expect(openingFamily('Sicilian Defense Alapin Variation')).toBe('Sicilian Defense');
    expect(openingFamily('Queens Pawn Opening Accelerated London System')).toBe('Queens Pawn Opening');
    expect(openingFamily('Ruy Lopez Opening Morphy Defense')).toBe('Ruy Lopez Opening');
  });
});

describe('repertoire matching & book review', () => {
  it('picks the most specific repertoire opening for the player’s colour', () => {
    expect(matchRepertoire('e4 e5 Nf3 Nc6 Bc4 Bc5'.split(' '), 'white')?.id).toBe('italian');
    expect(matchRepertoire('e4 e5 Nf3 Nc6 Bc4 Bc5'.split(' '), 'black')?.id).toBe('open-games');
    expect(matchRepertoire('d4 Nf6 c4 g6 Nc3 d5'.split(' '), 'black')?.id).toBe('grunfeld');
    expect(matchRepertoire('d4 Nf6 c4 g6 Nc3 Bg7'.split(' '), 'black')?.id).toBe('kings-indian');
    expect(matchRepertoire('b3 e5'.split(' '), 'white')).toBeNull();
  });

  it('reports where the player left book and what the lessons play', () => {
    const london = findOpening('london')!;
    const r = reviewBook('d4 d5 Bf4 Nf6 h3'.split(' '), london, 'white');
    expect(r).toMatchObject({ kind: 'deviation', ply: 4, by: 'me', played: 'h3' });
    expect(r.kind === 'deviation' && r.expected.map((e) => e.san).sort()).toEqual(['Nc3', 'Nf3', 'e3']);
    expect(bookSummary(r).text).toBe('You left book with 3.h3');
  });

  it('matches transpositions by position', () => {
    // 1.d4 e6 2.c4 d5 reaches the Queen’s Gambit Declined by a different move order.
    expect(matchRepertoire('d4 e6 c4 d5 Nc3 Nf6'.split(' '), 'white')?.id).toBe('queens-gambit');
    // As Black, 1.Nf3 d5 2.d4 Nf6 3.Bf4 e6 is the London line from the flank repertoire.
    expect(matchRepertoire('Nf3 d5 d4 Nf6 Bf4 e6'.split(' '), 'black')?.id).toBe('vs-flank');
    // A detour that returns to the lessons isn't reported as the deviation.
    const qg = findOpening('queens-gambit')!;
    expect(reviewBook('d4 e6 c4 d5 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 a3'.split(' '), qg, 'white')).toMatchObject({
      kind: 'deviation',
      by: 'me',
      played: 'a3',
    });
  });

  it('only matches games that get past the opening’s first moves', () => {
    expect(matchRepertoire('e4 b6 d4 Bb7'.split(' '), 'black')).toBeNull();
    expect(matchRepertoire('e4 c5'.split(' '), 'black')?.id).toBe('sicilian');
  });

  it('groups games that are outside the repertoire', () => {
    const base = normalizeGame(raw(), 'meuser')!;
    const lines = missingOpenings([
      { ...base, id: '1', sans: ['b3', 'e5', 'Bb2'], myColor: 'white' as const },
      { ...base, id: '2', sans: ['b3', 'e5', 'Bb2', 'Nc6'], myColor: 'white' as const },
      base,
    ]);
    expect(lines).toEqual([{ key: 'white:b3 e5 Bb2', color: 'white', moves: '1. b3 e5 2. Bb2', name: 'Italian Game', games: 2 }]);
  });

  it('reports opponent deviations and completed lines', () => {
    const london = findOpening('london')!;
    const opp = reviewBook('d4 d5 Bf4 h6'.split(' '), london, 'white');
    expect(opp).toMatchObject({ kind: 'deviation', by: 'opponent', ply: 3 });
    const line = 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qxf5 Qxb2 Qxd5 Qxa1 Qb5 e6'.split(' ');
    expect(reviewBook(line, london, 'white')).toMatchObject({ kind: 'complete', ply: 17, lessonId: 'lon-i1' });
    expect(reviewBook('d4 d5 Bf4'.split(' '), london, 'white')).toMatchObject({ kind: 'short' });
  });
});

describe('opening stats', () => {
  it('groups by repertoire opening and colour with W/D/L counts', () => {
    const base = normalizeGame(raw(), 'meuser')!;
    const games = [
      base,
      { ...base, id: '2', result: 'loss' as const },
      { ...base, id: '3', result: 'draw' as const },
      { ...base, id: '4', myColor: 'black' as const, result: 'win' as const },
      { ...base, id: '5', sans: ['b3', 'e5'], ecoName: 'Nimzo-Larsen Attack Modern Variation' },
    ];
    const stats = openingStats(games);
    expect(stats[0]).toMatchObject({ key: 'rep:italian', label: 'Italian Game', games: 3, wins: 1, draws: 1, losses: 1, openingId: 'italian' });
    expect(stats.find((s) => s.key === 'rep:open-games')).toMatchObject({ color: 'black', games: 1, wins: 1 });
    expect(stats.find((s) => s.openingId === undefined)).toMatchObject({ label: 'Nimzo-Larsen Attack', games: 1 });
  });
});

describe('move classification', () => {
  const ev = (cp: number) => ({ cp, mate: null });
  it('labels drops in winning chances for the side that moved', () => {
    expect(classifyMove(ev(20), ev(0), 'w')).toBe('good');
    expect(classifyMove(ev(0), ev(-400), 'w')).toBe('blunder');
    expect(classifyMove(ev(0), ev(400), 'b')).toBe('blunder');
    expect(classifyMove(ev(0), ev(-120), 'w')).toBe('mistake');
    expect(classifyMove(ev(0), ev(-60), 'w')).toBe('inaccuracy');
    // Already winning big: losing a little doesn't matter much.
    expect(classifyMove(ev(900), ev(700), 'w')).toBe('good');
    expect(classifyMove({ cp: null, mate: 3 }, ev(0), 'w')).toBe('blunder');
  });
});

describe('opening stat sorting', () => {
  const stat = (key: string, wins: number, draws: number, losses: number) => ({
    ...emptyStat(key, key, 'white'),
    games: wins + draws + losses,
    wins,
    draws,
    losses,
  });
  const stats = [stat('a', 5, 0, 5), stat('b', 3, 0, 1), stat('c', 1, 0, 3), stat('d', 6, 0, 2)];
  it('sorts by games, win % and loss %, breaking ties by games played', () => {
    expect(sortStats(stats, 'games').map((s) => s.key)).toEqual(['a', 'd', 'b', 'c']);
    expect(sortStats(stats, 'wins').map((s) => s.key)).toEqual(['d', 'b', 'a', 'c']);
    expect(sortStats(stats, 'losses').map((s) => s.key)).toEqual(['c', 'a', 'd', 'b']);
  });
});

describe('material', () => {
  it('is level at the start', () => {
    const m = materialFromFen(fenAfter(''));
    expect(m).toEqual({ captured: { w: [], b: [] }, points: { w: 39, b: 39 }, diff: 0 });
  });
  it('tracks captures and the point lead', () => {
    // Fried Liver: White gave a knight for a pawn, then Black took more.
    const m = materialFromFen(fenAfter('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. Nxf7 Kxf7'));
    expect(m.captured.w).toEqual(['p', 'p']);
    expect(m.captured.b).toEqual(['n', 'p']);
    expect(m.diff).toBe(-2);
  });
  it('counts a promoted queen instead of a missing pawn', () => {
    // White promoted the h-pawn (now a second queen on h1, where Black took the rook); Black lost the queen.
    const m = materialFromFen('rnb1kbnr/pppppppp/8/8/8/8/PPPPPPP1/RNBQKBNQ w - - 0 1');
    expect(m.captured.b).toEqual(['r']);
    expect(m.captured.w).toEqual(['q']);
    expect(m.points).toEqual({ w: 42, b: 30 });
    expect(m.diff).toBe(12);
  });
});

describe('lines to drill from games', () => {
  const g = (sans: string, endTime = 2_000) => ({ sans: sans.split(' '), myColor: 'white' as const, endTime });
  it('picks the lesson lines where the player left book, in recent games only', () => {
    const ids = linesToDrill([g('d4 d5 Bf4 Nf6 h3 e6'), g('d4 d5 Bf4 h6 e3'), g('d4 d5 Bf4 Nf6 a3', 500)], 1_000);
    expect(ids.length).toBe(3);
    expect(ids.map((id) => findLesson(id)!.opening.id)).toEqual(['london', 'london', 'london']);
  });
});
