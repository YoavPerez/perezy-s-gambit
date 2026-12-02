import { Chess } from 'chess.js';
import type { Side } from '../data/schema';

const API = 'https://api.chess.com/pub/player';
const DRAW_CODES = new Set(['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient']);
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export type GameResult = 'win' | 'draw' | 'loss';

export interface ImportedGame {
  id: string;
  url: string;
  /** Unix seconds. */
  endTime: number;
  timeClass: string;
  timeControl: string;
  rated: boolean;
  myColor: Side;
  result: GameResult;
  /** chess.com result code for the losing/drawing reason, e.g. "resigned", "timeout", "repetition". */
  resultDetail: string;
  me: { name: string; rating: number };
  opp: { name: string; rating: number };
  sans: string[];
  eco: string;
  ecoName: string;
  accuracy?: { me?: number; opp?: number };
}

export interface ChessComProfile {
  username: string;
  avatar?: string;
  url: string;
}

interface RawPlayer {
  username: string;
  rating: number;
  result: string;
}

/** The subset of a chess.com PubAPI game object that we use. */
export interface RawGame {
  url: string;
  uuid?: string;
  pgn?: string;
  end_time: number;
  time_class: string;
  time_control: string;
  rated: boolean;
  rules: string;
  initial_setup?: string;
  eco?: string;
  accuracies?: { white?: number; black?: number };
  white: RawPlayer;
  black: RawPlayer;
}

export class ChessComError extends Error {}

async function getJson<T>(url: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new ChessComError('Could not reach chess.com. Check your internet connection and try again.');
  }
  if (res.status === 404) throw new ChessComError('No chess.com player with that username.');
  if (res.status === 429) throw new ChessComError('chess.com is rate-limiting requests. Wait a minute and try again.');
  if (!res.ok) throw new ChessComError(`chess.com returned an error (${res.status}).`);
  return res.json() as Promise<T>;
}

export async function fetchProfile(username: string): Promise<ChessComProfile> {
  const u = username.trim().toLowerCase();
  if (!/^[a-z0-9_-]{3,25}$/.test(u)) throw new ChessComError('That doesn’t look like a chess.com username.');
  const p = await getJson<{ username: string; avatar?: string; url: string }>(`${API}/${u}`);
  return { username: p.username ?? u, avatar: p.avatar, url: p.url };
}

/**
 * Fetch the player's most recent standard-chess games, newest first.
 * Walks the monthly archives backwards until `limit` games are collected (or the archives run out).
 */
export async function fetchRecentGames(
  username: string,
  limit: number,
  onProgress?: (loaded: number) => void,
  maxMonths = Infinity,
): Promise<ImportedGame[]> {
  const u = username.trim().toLowerCase();
  const { archives } = await getJson<{ archives: string[] }>(`${API}/${u}/games/archives`);
  const games: ImportedGame[] = [];
  for (const archive of [...archives].reverse().slice(0, maxMonths)) {
    const { games: raw } = await getJson<{ games: RawGame[] }>(archive);
    const month = raw
      .map((g) => normalizeGame(g, u))
      .filter((g): g is ImportedGame => g !== null)
      .sort((a, b) => b.endTime - a.endTime);
    games.push(...month);
    onProgress?.(Math.min(games.length, limit));
    if (games.length >= limit) break;
  }
  return games.slice(0, limit);
}

/** Convert a chess.com game into our format. Returns null for variants, custom setups or unreadable PGNs. */
export function normalizeGame(raw: RawGame, username: string): ImportedGame | null {
  if (raw.rules !== 'chess' || !raw.pgn) return null;
  if (raw.initial_setup && raw.initial_setup !== START_FEN) return null;
  const u = username.toLowerCase();
  const myColor: Side | null =
    raw.white.username.toLowerCase() === u ? 'white' : raw.black.username.toLowerCase() === u ? 'black' : null;
  if (!myColor) return null;

  const chess = new Chess();
  try {
    chess.loadPgn(raw.pgn);
  } catch {
    return null;
  }
  const me = myColor === 'white' ? raw.white : raw.black;
  const opp = myColor === 'white' ? raw.black : raw.white;
  const result: GameResult = me.result === 'win' ? 'win' : DRAW_CODES.has(me.result) ? 'draw' : 'loss';
  const ecoUrl = raw.eco ?? chess.header().ECOUrl ?? '';
  const acc = raw.accuracies;

  return {
    id: raw.uuid ?? raw.url.split('/').pop() ?? String(raw.end_time),
    url: raw.url,
    endTime: raw.end_time,
    timeClass: raw.time_class,
    timeControl: raw.time_control,
    rated: raw.rated,
    myColor,
    result,
    resultDetail: result === 'win' ? opp.result : me.result,
    me: { name: me.username, rating: me.rating },
    opp: { name: opp.username, rating: opp.rating },
    sans: chess.history(),
    eco: chess.header().ECO ?? '',
    ecoName: openingNameFromEcoUrl(ecoUrl),
    accuracy: acc ? { me: acc[myColor], opp: acc[myColor === 'white' ? 'black' : 'white'] } : undefined,
  };
}

/** "https://www.chess.com/openings/Sicilian-Defense-Closed-2...Nc6-3.g3" → "Sicilian Defense Closed". */
export function openingNameFromEcoUrl(url: string): string {
  const slug = url.split('/openings/')[1];
  if (!slug) return 'Unknown opening';
  const words = decodeURIComponent(slug).split('-');
  const end = words.findIndex((w) => /^\d+\./.test(w));
  return (end >= 0 ? words.slice(0, end) : words).join(' ').trim() || 'Unknown opening';
}

const FAMILY_END = new Set(['Defense', 'Defence', 'Opening', 'Game', 'Gambit', 'Attack', 'System', 'Countergambit']);

/** Shorten a chess.com opening name to its family: "Sicilian Defense Alapin Variation" → "Sicilian Defense". */
export function openingFamily(name: string): string {
  const words = name.split(' ');
  const end = words.findIndex((w) => FAMILY_END.has(w));
  return words.slice(0, end >= 0 ? end + 1 : Math.min(3, words.length)).join(' ');
}
