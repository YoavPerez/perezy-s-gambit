import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { useGames } from '../store/games';
import { useProgress } from '../store/progress';
import { syncLineVersions } from './lineVersions';

/** The saved stores, copied as their raw persisted strings so a restore is byte-for-byte what was saved. */
export const BACKUP_KEYS = ['opening-dojo-progress', 'opening-dojo-chesscom'] as const;

export interface Backup {
  app: 'opening-dojo';
  version: 1;
  exportedAt: string;
  data: Partial<Record<(typeof BACKUP_KEYS)[number], string>>;
}

export function makeBackup(storage: Pick<Storage, 'getItem'>, now = new Date()): Backup {
  const data: Backup['data'] = {};
  for (const k of BACKUP_KEYS) {
    const v = storage.getItem(k);
    if (v !== null) data[k] = v;
  }
  return { app: 'opening-dojo', version: 1, exportedAt: now.toISOString(), data };
}

/** Checks a backup file and returns the entries to restore. Throws a readable message if it isn't one. */
export function parseBackup(text: string): Backup['data'] {
  let b: Partial<Backup>;
  try {
    b = JSON.parse(text);
  } catch {
    throw new Error('That file isn’t a backup (not valid JSON).');
  }
  if (b?.app !== 'opening-dojo' || b.version !== 1 || typeof b.data !== 'object' || !b.data) {
    throw new Error('That file isn’t an Opening Dojo backup.');
  }
  const out: Backup['data'] = {};
  for (const k of BACKUP_KEYS) {
    const v = b.data[k];
    if (v === undefined) continue;
    if (typeof v !== 'string') throw new Error('The backup file is damaged.');
    try {
      JSON.parse(v); // must be a valid saved store
    } catch {
      throw new Error('The backup file is damaged.');
    }
    out[k] = v;
  }
  if (!out['opening-dojo-progress']) throw new Error('The backup has no progress in it.');
  return out;
}

export function backupFileName(now = new Date()) {
  return `opening-dojo-backup-${now.toISOString().slice(0, 10)}.json`;
}

/** Saves the backup: the Android share sheet in the app (Drive, email, Files…), a download on the web. */
export async function exportBackup() {
  const text = JSON.stringify(makeBackup(localStorage));
  const name = backupFileName();
  if (Capacitor.isNativePlatform()) {
    const { uri } = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 });
    try {
      await Share.share({ title: 'Opening Dojo backup', files: [uri], dialogTitle: 'Save your backup' });
    } catch (e) {
      // Closing the share sheet isn't an error worth showing.
      if (!/cancel/i.test(String(e))) throw e;
    }
    return;
  }
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Replaces the saved progress (and games, if the backup has them) with the backup's and reloads them into the app. */
export async function importBackup(file: File) {
  const entries = parseBackup(await file.text());
  for (const [k, v] of Object.entries(entries)) localStorage.setItem(k, v);
  await useProgress.persist.rehydrate();
  await useGames.persist.rehydrate();
  syncLineVersions();
}
