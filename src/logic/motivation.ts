import { useEffect, useState } from 'react';
import { whyKey } from './whyKey';

/**
 * The hand-written "why" notes, looked up by position. The lookup is built in a background worker (see
 * whyIndex.worker.ts) when the app starts; until it's ready, moves are explained without their note.
 */
let index: Map<string, string> | null = null;
let worker: Worker | null = null;
const listeners = new Set<() => void>();

export function setWhyIndex(entries: [string, string][]) {
  index = new Map(entries);
  listeners.forEach((l) => l());
}

/** Start building the lookup (once). */
export function loadMotivations() {
  if (index || worker || typeof Worker === 'undefined') return;
  worker = new Worker(new URL('./whyIndex.worker.ts', import.meta.url), { type: 'module' });
  worker.onmessage = (e: MessageEvent<[string, string][]>) => {
    setWhyIndex(e.data);
    worker?.terminate();
  };
}

/** The hand-written "why" for a book move, if there is one for this position. */
export function motivation(beforeFen: string, san: string): string | undefined {
  return index?.get(whyKey(beforeFen, san));
}

/** Re-render once the notes are ready (starting to build them if needed). */
export function useMotivationsReady(): boolean {
  const [ready, setReady] = useState(index !== null);
  useEffect(() => {
    if (index) return setReady(true);
    const l = () => setReady(true);
    listeners.add(l);
    loadMotivations();
    return () => void listeners.delete(l);
  }, []);
  return ready;
}
