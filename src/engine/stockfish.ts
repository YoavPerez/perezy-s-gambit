export interface EngineScore {
  /** Centipawns from White's point of view (null when mate is found). */
  cp: number | null;
  /** Mate in N from White's point of view (positive = White mates). */
  mate: number | null;
  depth: number;
  bestMove: string | null;
  pv: string[];
  /** The second-best line's score (only when asked for with `lines: 2`). */
  second?: { cp: number | null; mate: number | null } | null;
}

type Job = {
  fen: string;
  go: string;
  skill?: number;
  /** How many best lines to search (MultiPV). */
  lines?: number;
  onInfo?: (s: EngineScore) => void;
  resolve: (s: EngineScore) => void;
};

class StockfishEngine {
  private worker: Worker | null = null;
  private ready: Promise<void> | null = null;
  private current: Job | null = null;
  private pending: Job | null = null;
  private latest: EngineScore | null = null;
  private second: EngineScore['second'] = null;

  private boot(): Promise<void> {
    if (this.ready) return this.ready;
    this.worker = new Worker('/stockfish/stockfish-nnue-16-single.js');
    this.ready = new Promise((resolve) => {
      const onBoot = (e: MessageEvent) => {
        if (String(e.data) === 'readyok') {
          this.worker!.removeEventListener('message', onBoot);
          resolve();
        }
      };
      this.worker!.addEventListener('message', onBoot);
      this.worker!.addEventListener('message', (e) => this.onLine(String(e.data)));
      this.send('uci');
      this.send('isready');
    });
    return this.ready;
  }

  private send(cmd: string) {
    this.worker?.postMessage(cmd);
  }

  private onLine(line: string) {
    const job = this.current;
    if (!job) return;
    const whiteToMove = job.fen.split(' ')[1] === 'w';
    const sign = whiteToMove ? 1 : -1;
    if (line.startsWith('info') && line.includes(' pv ') && / multipv [2-9]/.test(line)) {
      if (line.includes(' multipv 2 ')) {
        const cp = /score cp (-?\d+)/.exec(line);
        const mate = /score mate (-?\d+)/.exec(line);
        this.second = { cp: cp ? sign * Number(cp[1]) : null, mate: mate ? sign * Number(mate[1]) : null };
      }
    } else if (line.startsWith('info') && line.includes(' pv ')) {
      const depth = Number(/ depth (\d+)/.exec(line)?.[1] ?? 0);
      const cp = /score cp (-?\d+)/.exec(line);
      const mate = /score mate (-?\d+)/.exec(line);
      const pv = line.split(' pv ')[1]?.trim().split(' ') ?? [];
      this.latest = {
        depth,
        cp: cp ? sign * Number(cp[1]) : null,
        mate: mate ? sign * Number(mate[1]) : null,
        bestMove: pv[0] ?? null,
        pv,
      };
      job.onInfo?.(this.latest);
    } else if (line.startsWith('bestmove')) {
      const best = line.split(' ')[1];
      const result: EngineScore = {
        ...(this.latest ?? { cp: 0, mate: null, depth: 0, pv: [] }),
        bestMove: best && best !== '(none)' ? best : null,
        ...(job.lines && job.lines > 1 ? { second: this.second } : {}),
      };
      this.current = null;
      this.latest = null;
      this.second = null;
      job.resolve(result);
      this.startNext();
    }
  }

  private startNext() {
    if (this.current || !this.pending) return;
    const job = this.pending;
    this.pending = null;
    this.current = job;
    this.send(`setoption name Skill Level value ${job.skill ?? 20}`);
    this.send(`setoption name MultiPV value ${job.lines ?? 1}`);
    this.second = null;
    this.send(`position fen ${job.fen}`);
    this.send(job.go);
  }

  private enqueue(job: Omit<Job, 'resolve'>): Promise<EngineScore> {
    return new Promise((resolve) => {
      // Only the newest request matters: a superseded pending job resolves with nothing useful.
      if (this.pending) this.pending.resolve({ cp: null, mate: null, depth: 0, bestMove: null, pv: [] });
      this.pending = { ...job, resolve };
      this.boot().then(() => {
        if (this.current) this.send('stop');
        else this.startNext();
      });
    });
  }

  /** Evaluate a position, streaming intermediate results. */
  analyse(fen: string, depth = 16, onInfo?: (s: EngineScore) => void, lines = 1) {
    return this.enqueue({ fen, go: `go depth ${depth}`, onInfo, skill: 20, lines });
  }

  /** Pick a move at the given skill (0–20). */
  play(fen: string, skill: number, movetime = 600) {
    return this.enqueue({ fen, go: `go movetime ${movetime}`, skill });
  }

  stop() {
    if (this.pending) {
      this.pending.resolve({ cp: null, mate: null, depth: 0, bestMove: null, pv: [] });
      this.pending = null;
    }
    if (this.current) this.send('stop');
  }
}

export const engine = new StockfishEngine();

export function formatScore(s: Pick<EngineScore, 'cp' | 'mate'> | null): string {
  if (!s) return '0.0';
  if (s.mate !== null) return `${s.mate > 0 ? '' : '-'}M${Math.abs(s.mate)}`;
  // Checkmate on the board is stored as ±10000 centipawns.
  if (Math.abs(s.cp ?? 0) >= 10000) return '#';
  const v = (s.cp ?? 0) / 100;
  return `${v > 0 ? '+' : ''}${v.toFixed(1)}`;
}

/** Map a score to White's share of the eval bar (0..1). */
export function whiteShare(s: Pick<EngineScore, 'cp' | 'mate'> | null): number {
  if (!s) return 0.5;
  if (s.mate !== null) return s.mate > 0 ? 1 : 0;
  const cp = s.cp ?? 0;
  return 1 / (1 + Math.exp(-cp / 250));
}
