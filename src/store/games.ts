import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { ChessComProfile, GameResult, ImportedGame } from '../logic/chesscom';

/** Engine evaluation of one position in an analysed game (White's point of view). */
export interface PlyEval {
  cp: number | null;
  mate: number | null;
  /** Best move in UCI notation. */
  best: string | null;
  /** Score of the second-best move (analyses from 1.3.5 on), used to spot "great" only-moves. */
  second?: { cp: number | null; mate: number | null } | null;
}

/** A game played against Stockfish in the app; it can be saved before it is over. */
export interface EngineGame extends Omit<ImportedGame, 'result'> {
  source: 'engine';
  result: GameResult | 'unfinished';
}

/** Anything the game review screen can show. */
export type ReviewGame = ImportedGame | EngineGame;

/** Set when the browser refused to save the games (storage quota); they still work until the tab closes. */
export let storageFull = false;

/** localStorage that reports, instead of throwing, when the quota is exceeded. */
const safeStorage = {
  getItem: (k: string) => localStorage.getItem(k),
  removeItem: (k: string) => localStorage.removeItem(k),
  setItem: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
      storageFull = false;
    } catch {
      storageFull = true;
    }
  },
};

interface GamesState {
  profile: ChessComProfile | null;
  games: ImportedGame[];
  fetchedAt: number | null;
  /** How many recent games to import. */
  limit: number;
  /** Full-game engine analyses keyed by game id (one entry per position, start included). */
  analyses: Record<string, PlyEval[]>;
  /** Games played against Stockfish, newest first. */
  engineGames: EngineGame[];
  setGames: (profile: ChessComProfile, games: ImportedGame[]) => void;
  setLimit: (limit: number) => void;
  saveAnalysis: (gameId: string, evals: PlyEval[]) => void;
  /** Add or update an engine game (matched by id); a changed move list drops its old analysis. */
  saveEngineGame: (game: EngineGame) => void;
  deleteEngineGame: (id: string) => void;
  disconnect: () => void;
}

export const useGames = create<GamesState>()(
  persist(
    (set) => ({
      profile: null,
      games: [],
      fetchedAt: null,
      limit: 100,
      analyses: {},
      engineGames: [],
      setGames: (profile, games) =>
        set((s) => {
          // Keep analyses only for games that are still in the list.
          const ids = new Set([...games, ...s.engineGames].map((g) => g.id));
          const analyses = Object.fromEntries(Object.entries(s.analyses).filter(([id]) => ids.has(id)));
          return { profile, games, fetchedAt: Date.now(), analyses };
        }),
      setLimit: (limit) => set({ limit }),
      saveAnalysis: (gameId, evals) => set((s) => ({ analyses: { ...s.analyses, [gameId]: evals } })),
      saveEngineGame: (game) =>
        set((s) => {
          const old = s.engineGames.find((g) => g.id === game.id);
          const analyses = { ...s.analyses };
          if (old && old.sans.join(' ') !== game.sans.join(' ')) delete analyses[game.id];
          return { engineGames: [game, ...s.engineGames.filter((g) => g.id !== game.id)], analyses };
        }),
      deleteEngineGame: (id) =>
        set((s) => {
          const analyses = { ...s.analyses };
          delete analyses[id];
          return { engineGames: s.engineGames.filter((g) => g.id !== id), analyses };
        }),
      disconnect: () =>
        set((s) => {
          const ids = new Set(s.engineGames.map((g) => g.id));
          const analyses = Object.fromEntries(Object.entries(s.analyses).filter(([id]) => ids.has(id)));
          return { profile: null, games: [], fetchedAt: null, analyses };
        }),
    }),
    {
      name: 'opening-dojo-chesscom',
      version: 1,
      // Thousands of games: store each move list as one string to roughly halve the saved size.
      storage: createJSONStorage(() => safeStorage, {
        replacer: (key, value) => (key === 'sans' && Array.isArray(value) ? value.join(' ') : value),
        reviver: (key, value) => (key === 'sans' && typeof value === 'string' ? (value ? value.split(' ') : []) : value),
      }),
    },
  ),
);
