import { findLesson } from '../data/openings';
import { useProgress } from '../store/progress';
import { resetCard } from './srs';

/** Lessons whose moves were corrected in the November 2026 engine audit, before line versions were tracked. */
export const LEGACY_CHANGED: ReadonlySet<string> = new Set([
  'qps-b2', 'ven-p3', 'ck-i4', 'ck-p1', 'ita-i1', 'ita-p2', 'sco-a3', 'sco-b4', 'sco-i2', 'lon-i1', 'lon-a2', 'vfl-p3',
  'vfl-a2', 'vfl-a3', 'egd-a2', 'egd-b2', 'egd-a3', 'egd-b4', 'kg-b4', 'kg-a1', 'mod-p1', 'mod-p2', 'mod-i1', 'mod-b2',
  'dut-p3', 'dut-i1', 'vmd-i3', 'vmd-a1', 'vob-i2', 'pir-i2', 'pir-i4', 'pir-a1', 'scd-i3', 'nim-i4', 'slav-a4',
]);

/** A short fingerprint of a line's moves. Notes don't count, so rewording a comment doesn't reset anyone's review. */
export function lineVersion(line: string): string {
  const moves = line
    .replace(/\{[^}]*\}/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^\d+\.(\.\.)?/, ''))
    .filter(Boolean)
    .join(' ');
  let h = 5381;
  for (let i = 0; i < moves.length; i++) h = ((h << 5) + h + moves.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/**
 * Compare each practised lesson with the moves it has now. A lesson whose moves changed gets its review card
 * reset to due-now and an "updated" mark, so the old line isn't left in memory as if it were still right.
 */
export function syncLineVersions(now = Date.now()) {
  const s = useProgress.getState();
  const ids = new Set([...Object.keys(s.lessons), ...Object.keys(s.cards)]);
  const versions = { ...s.lineVersions };
  const cards = { ...s.cards };
  const updated = { ...s.updated };
  // Trouble spots are stored by ply, so they go when a line changes or disappears.
  const slips = { ...s.slips };
  let changed = false;
  for (const id of Object.keys(slips)) {
    if (!findLesson(id)) {
      delete slips[id];
      changed = true;
    }
  }
  for (const id of ids) {
    const found = findLesson(id);
    if (!found) continue;
    const cur = lineVersion(found.lesson.line);
    const stored = versions[id] ?? (!s.linesTracked && LEGACY_CHANGED.has(id) ? 'legacy' : cur);
    if (stored !== cur) {
      const c = cards[id];
      if (c) cards[id] = resetCard(c, now);
      updated[id] = true;
      delete slips[id];
    }
    if (versions[id] !== cur) {
      versions[id] = cur;
      changed = true;
    }
  }
  if (changed || !s.linesTracked) useProgress.setState({ lineVersions: versions, cards, updated, slips, linesTracked: true });
}
