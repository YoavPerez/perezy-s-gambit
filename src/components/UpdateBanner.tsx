import { useEffect, useState } from 'react';
import { apkUpdate } from '../logic/otaUpdate';

/** Floating notice (Home only, so it never covers a board screen's buttons) when an update needs a new APK. */
export default function UpdateBanner() {
  const [url, setUrl] = useState(apkUpdate.url);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const f = () => setUrl(apkUpdate.url);
    apkUpdate.listeners.add(f);
    return () => void apkUpdate.listeners.delete(f);
  }, []);
  if (!url || hidden) return null;
  return (
    <div className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-md items-center gap-3 rounded-xl bg-ink-800 p-3 text-sm shadow-lg ring-1 ring-lotus-400/50">
      <span className="flex-1">A new version of the app is available. Download and install the new APK to get it.</span>
      <a className="btn-primary whitespace-nowrap" href={url} target="_blank" rel="noreferrer">
        Download
      </a>
      <button className="btn-ghost px-2" onClick={() => setHidden(true)} aria-label="Dismiss">
        ✕
      </button>
    </div>
  );
}
