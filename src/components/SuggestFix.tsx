import { useState } from 'react';
import { MAX_LEN, type SuggestionContext, canSendDirectly, sendSuggestion } from '../logic/feedback';

/** A "Suggest a fix" button that opens a small overlay form (an overlay, so nothing on the page moves). */
export default function SuggestFix({ context = {}, className = 'btn-ghost' }: { context?: SuggestionContext; className?: string }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const close = () => {
    setOpen(false);
    if (state === 'sent') {
      setText('');
      setState('idle');
    }
  };

  const send = async () => {
    setState('sending');
    try {
      const n = await sendSuggestion(text, context);
      setState('sent');
      setMsg(n ? `Thanks! Sent as suggestion #${n}. Fixes arrive in an app update.` : 'Finish sending it on the GitHub page that opened.');
    } catch (e) {
      setState('error');
      setMsg(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <>
      <button className={className} onClick={() => setOpen(true)}>
        💡 Suggest a fix
      </button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={close}>
          <div className="card w-full max-w-md space-y-3 bg-ink-800 p-4 text-left text-sm" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Suggest a fix">
            <div className="text-lg font-bold">💡 Suggest a fix</div>
            {state === 'sent' ? (
              <p className="text-emerald-300">{msg}</p>
            ) : (
              <>
                <p className="text-slate-400">
                  Found a bug, a wrong move or a confusing explanation? Describe it, and where it happens. The app version and
                  current screen are added automatically{context.error ? ', along with the error' : ''}.
                </p>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value.slice(0, MAX_LEN))}
                  rows={5}
                  autoFocus
                  placeholder="e.g. In the Caro-Kann Advanced lesson, the coach says ...Bf5 but the board shows ..."
                  className="w-full rounded-lg bg-ink-900 p-2 ring-1 ring-white/10 focus:outline-none focus:ring-lotus-400"
                />
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{canSendDirectly ? 'Sent anonymously.' : 'Opens GitHub to send it.'}</span>
                  <span>
                    {text.length}/{MAX_LEN}
                  </span>
                </div>
                {state === 'error' && <p className="text-xs text-rose-300">{msg}</p>}
              </>
            )}
            <div className="flex justify-end gap-2">
              <button className="btn-ghost" onClick={close}>
                {state === 'sent' ? 'Close' : 'Cancel'}
              </button>
              {state !== 'sent' && (
                <button className="btn-primary" onClick={send} disabled={!text.trim() || state === 'sending'}>
                  {state === 'sending' ? 'Sending…' : 'Send'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
