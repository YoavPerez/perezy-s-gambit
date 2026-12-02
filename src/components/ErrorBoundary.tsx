import { Component, type ReactNode } from 'react';
import SuggestFix from './SuggestFix';

const CHUNK_ERROR = /dynamically imported module|Importing a module script failed|Loading chunk|Failed to fetch/i;
const RELOADED = 'opening-dojo-reloaded';

/**
 * Shows a way out instead of a blank screen when a screen crashes. A screen that failed to download (a new
 * version was installed, or the connection dropped) gets one automatic reload first.
 */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    if (!CHUNK_ERROR.test(String(error?.message ?? error))) return;
    try {
      if (sessionStorage.getItem(RELOADED)) return;
      sessionStorage.setItem(RELOADED, '1');
    } catch {
      return;
    }
    location.reload();
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="text-5xl">♟</div>
        <h1 className="mt-4 text-2xl font-black">Something went wrong</h1>
        <p className="mt-2 text-sm text-slate-400">Your progress is safe. Reload the app, or go back to the home screen.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button className="btn-primary" onClick={() => location.reload()}>
            ↻ Reload
          </button>
          <button
            className="btn-ghost"
            onClick={() => {
              location.hash = '#/';
              this.setState({ error: null });
            }}
          >
            Home
          </button>
        </div>
        <div className="mt-3">
          <SuggestFix context={{ error: String(this.state.error.message ?? this.state.error) }} />
        </div>
        <p className="mt-6 break-words font-mono text-[11px] text-slate-600">{String(this.state.error.message ?? this.state.error)}</p>
      </div>
    );
  }
}

/** Shown while a screen downloads: a fixed-height area so nothing below jumps when it arrives. */
export function ScreenLoading() {
  return (
    <div className="grid h-[60vh] place-items-center" role="status" aria-label="Loading">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-lotus-400" />
    </div>
  );
}
