import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';

/** On phones the panel under the board always keeps at least this much room. */
const MIN_PANEL = 96;
const GAP = 8;
/** Largest board on desktop. */
const MAX_BOARD = 720;
/** Phones: the handle between board and text, and how far it can shrink the board to make room for text. */
const HANDLE_H = 16;
const MIN_SCALE = 0.55;
const SCALE_KEY = 'board-scale';
/** With `collapsible`, the header rows and the coach panel can be hidden for a bigger board (remembered). */
const HIDE_TOP_KEY = 'board-hide-top';
const HIDE_PANEL_KEY = 'board-hide-panel';
/** Phones, collapsible screens: the row with the handle and the hide/show buttons. */
const CONTROLS_H = 24;

function useStoredFlag(key: string): [boolean, () => void] {
  const [on, setOn] = useState(() => {
    try {
      return localStorage.getItem(key) === '1';
    } catch {
      return false;
    }
  });
  const toggle = () =>
    setOn((v) => {
      try {
        localStorage.setItem(key, v ? '0' : '1');
      } catch {
        // Storage blocked: the choice just isn't remembered.
      }
      return !v;
    });
  return [on, toggle];
}

function readScale() {
  try {
    const v = Number(localStorage.getItem(SCALE_KEY));
    return v >= MIN_SCALE && v <= 1 ? v : 1;
  } catch {
    return 1;
  }
}

function saveScale(v: number) {
  try {
    localStorage.setItem(SCALE_KEY, String(v));
  } catch {
    // Private mode or storage blocked: the size just isn't remembered.
  }
}

interface Props {
  /** Fixed rows at the top (header, tabs). Full width. */
  top?: React.ReactNode;
  /** Fixed rows right above the board (opponent bar). */
  above?: React.ReactNode;
  /** Fixed rows right under the board (player bar, move strip). */
  below?: React.ReactNode;
  /** Coach text and details; the only part that may scroll. */
  panel?: React.ReactNode;
  /** Buttons pinned in place: bottom of the screen on phones, bottom of the side column on desktop. */
  actions?: React.ReactNode;
  /** Renders the board for the space it gets: the width, and the height left over for it. */
  children: (width: number, height: number) => React.ReactNode;
  /**
   * Let the player hide the header (the app's top bar and the `top` rows) and, on phones, the footer (the panel),
   * to give the board the whole screen. On by default.
   */
  collapsible?: boolean;
}

interface LayoutProps extends Props {
  hideTop: boolean;
  toggleTop: () => void;
}

/**
 * Size of an element, kept up to date. Returns a callback ref, so an element that is unmounted and mounted again
 * (a row that can be hidden and shown) is measured afresh instead of keeping the old element's size.
 */
function useSize(): [(el: HTMLElement | null) => void, { w: number; h: number }] {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    if (!el) {
      setSize({ w: 0, h: 0 });
      return;
    }
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);
  return [setEl, size];
}

/**
 * Layout for every screen with a board, on phones and desktop alike: exactly one screen tall, the action buttons
 * always in the same place, and nothing scrolls except the panel. The board gets as much room as the fixed rows
 * leave it, and the fixed rows don't change height with the content, so nothing jumps.
 */
export default function BoardScreen({ top, above, below, panel, actions, children, collapsible = true }: Props) {
  const mobile = useIsMobile();
  const [headerBottom, setHeaderBottom] = useState(0);
  const [hideTopFlag, toggleTop] = useStoredFlag(HIDE_TOP_KEY);
  const hideTop = collapsible && hideTopFlag;

  // "Hide header" also hides the app's top bar (logo and menu) while this screen is up.
  useEffect(() => {
    document.documentElement.classList.toggle('hide-topbar', hideTop);
    return () => document.documentElement.classList.remove('hide-topbar');
  }, [hideTop]);

  // Sit right under the app's top bar, whatever its height.
  useLayoutEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;
    const update = () => setHeaderBottom(header.getBoundingClientRect().bottom);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  // The page behind must not scroll (or bounce) while this screen is up.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const props = { top, above, below, panel, actions, children, collapsible, hideTop, toggleTop };
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-20"
      style={{ top: hideTop ? 0 : headerBottom, paddingTop: hideTop ? 'env(safe-area-inset-top)' : undefined, paddingBottom: mobile ? 'max(8px, env(safe-area-inset-bottom))' : 16 }}
    >
      {mobile ? <PhoneLayout {...props} /> : <DesktopLayout {...props} />}
    </div>
  );
}

function PhoneLayout({ top: topRows, above, below, panel: panelRows, actions, children, collapsible, hideTop, toggleTop }: LayoutProps) {
  const [root, box] = useSize();
  const [topRef, topSize] = useSize();
  const [belowRef, belowSize] = useSize();
  const [actionsRef, actionsSize] = useSize();
  const [hidePanel, togglePanel] = useStoredFlag(HIDE_PANEL_KEY);
  const top = hideTop ? null : topRows;
  const panel = collapsible && hidePanel ? null : panelRows;
  const controls = collapsible && !!panelRows;
  const fixed =
    topSize.h + belowSize.h + actionsSize.h + (controls ? CONTROLS_H : panel ? HANDLE_H : 0);
  const gaps = GAP * [top || above, below, panel || controls, actions].filter(Boolean).length + GAP;
  const boardH = Math.max(160, Math.floor(box.h - fixed - gaps - (panel ? MIN_PANEL : 0)));
  // You choose how much of the screen the board takes: a smaller board leaves more lines for the coach text.
  const [savedScale, setScale] = useState(readScale);
  const scale = panel ? savedScale : 1;
  const boardW = Math.floor(box.w - 16);

  return (
    <div ref={root} className="flex h-full flex-col gap-2 px-2 pt-2">
      {(top || above) && (
        <div ref={topRef} className="shrink-0 space-y-2">
          {top}
          {above}
        </div>
      )}
      <div className="flex shrink-0 justify-center">{box.w > 0 && children(Math.floor(boardW * scale), Math.floor(boardH * scale))}</div>
      {below && (
        <div ref={belowRef} className="shrink-0 space-y-1.5">
          {below}
        </div>
      )}
      {controls ? (
        <div className="-my-1 flex shrink-0 items-center" style={{ height: CONTROLS_H }}>
          {topRows || collapsible ? (
            <button className="w-28 rounded-md py-0.5 text-left text-xs font-medium text-slate-400 active:bg-white/10" onClick={toggleTop}>
              {hideTop ? '▾ Show header' : '▴ Hide header'}
            </button>
          ) : (
            <span className="w-28" />
          )}
          <div className="min-w-0 flex-1">{panel && <ResizeHandle scale={scale} setScale={setScale} boardPx={boardW} />}</div>
          <button className="w-28 rounded-md py-0.5 text-right text-xs font-medium text-slate-400 active:bg-white/10" onClick={togglePanel}>
            {hidePanel ? '▴ Show footer' : '▾ Hide footer'}
          </button>
        </div>
      ) : (
        panel && <ResizeHandle scale={scale} setScale={setScale} boardPx={boardW} />
      )}
      {panel && <div className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain">{panel}</div>}
      {!panel && <div className="flex-1" />}
      {actions && (
        <div ref={actionsRef} className="shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}

/** Drag up for more text (smaller board), down for a bigger board; a tap switches between the two. */
function ResizeHandle({ scale, setScale, boardPx }: { scale: number; setScale: (v: number) => void; boardPx: number }) {
  const drag = useRef<{ y: number; start: number; moved: boolean } | null>(null);
  const clamp = (v: number) => Math.round(Math.min(1, Math.max(MIN_SCALE, v)) * 100) / 100;
  const set = (v: number) => {
    setScale(v);
    saveScale(v);
  };
  return (
    <div
      role="slider"
      aria-label="Board size: drag up for more text, down for a bigger board"
      aria-valuemin={MIN_SCALE * 100}
      aria-valuemax={100}
      aria-valuenow={Math.round(scale * 100)}
      tabIndex={0}
      className="-my-1 flex shrink-0 cursor-row-resize touch-none select-none items-center justify-center"
      style={{ height: HANDLE_H }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { y: e.clientY, start: scale, moved: false };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const dy = e.clientY - d.y;
        if (Math.abs(dy) > 4) d.moved = true;
        if (d.moved) setScale(clamp(d.start + dy / Math.max(1, boardPx)));
      }}
      onPointerUp={(e) => {
        const d = drag.current;
        drag.current = null;
        if (!d) return;
        if (d.moved) set(clamp(d.start + (e.clientY - d.y) / Math.max(1, boardPx)));
        else set(scale > 0.8 ? 0.65 : 1);
      }}
      onPointerCancel={() => {
        drag.current = null;
        saveScale(scale);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowUp') set(clamp(scale - 0.05));
        if (e.key === 'ArrowDown') set(clamp(scale + 0.05));
      }}
    >
      <span className="h-1 w-12 rounded-full bg-white/25" />
    </div>
  );
}

function DesktopLayout({ top: topRows, above, below, panel, actions, children, collapsible, hideTop, toggleTop }: LayoutProps) {
  // On desktop the board is limited by the height, so only the header is worth hiding.
  const top = hideTop ? null : topRows;
  const [left, box] = useSize();
  const [aboveRef, aboveSize] = useSize();
  const [belowRef, belowSize] = useSize();
  const fixed = aboveSize.h + belowSize.h + GAP * 2;
  const boardH = Math.max(200, Math.min(MAX_BOARD, Math.floor(box.h - fixed)));

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col gap-3 px-4 pt-4">
      {top && <div className="shrink-0 space-y-3">{top}</div>}
      <div className="flex min-h-0 flex-1 gap-6">
        <div ref={left} className="flex min-w-0 flex-1 flex-col items-center gap-2">
          {above && (
            <div ref={aboveRef} className="w-full shrink-0" style={{ maxWidth: Math.min(box.w, boardH + 40) }}>
              {above}
            </div>
          )}
          <div className="flex shrink-0 justify-center">{box.w > 0 && children(Math.floor(box.w), boardH)}</div>
          {below && (
            <div ref={belowRef} className="w-full shrink-0 space-y-1.5" style={{ maxWidth: Math.min(box.w, boardH + 40) }}>
              {below}
            </div>
          )}
        </div>
        <aside className="flex min-h-0 w-[400px] shrink-0 flex-col gap-3">
          {collapsible && (
            <div className="-mb-2 flex shrink-0 justify-end">
              <button className="text-xs font-medium text-slate-400 hover:text-slate-200" onClick={toggleTop}>
                {hideTop ? '▾ Show header' : '▴ Hide header for a bigger board'}
              </button>
            </div>
          )}
          {panel && <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain pr-1">{panel}</div>}
          {actions && <div className="shrink-0">{actions}</div>}
        </aside>
      </div>
    </div>
  );
}

/** Side of a square board that fits in (width, height), leaving `beside` pixels of width for an eval bar. */
export function fitBoard(width: number, height: number, beside = 0) {
  return Math.max(160, Math.min(width - beside, height));
}
