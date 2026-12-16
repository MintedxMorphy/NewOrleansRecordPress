'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Box, X } from 'lucide-react';

const hash = '#model';

export function ModelButton() {
  return (
    <a
      href={hash}
      aria-haspopup="dialog"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 42,
        background: '#102720', color: '#72dfba', border: '1px solid #277758',
        borderRadius: 10, padding: '9px 14px', fontSize: 15, fontWeight: 800,
        textDecoration: 'none', whiteSpace: 'nowrap',
      }}
    >
      <Box size={19} aria-hidden /> Open 3D model
    </a>
  );
}

// Keep the chat and drafts mounted. Only load the viewer after opening it.
export function WarmtoneModel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [source, setSource] = useState('');
  const [error, setError] = useState(false);
  const load = useCallback(async () => {
    setError(false);
    try {
      const viewer = await import('./warmtone-viewer');
      setSource(viewer.default);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    const element = dialog.current!;
    const sync = () => {
      if (window.location.hash === hash) {
        if (!element.open) element.showModal();
        if (!source) void load();
      } else if (element.open) {
        element.close();
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [load, source]);

  return (
    <dialog
      aria-label="WarmTone 3D maintenance model"
      ref={dialog}
      onClose={() => {
        if (window.location.hash === hash) {
          window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
        }
      }}
      style={{
        position: 'fixed', inset: 0, padding: 0, margin: 0, width: '100%',
        height: '100dvh', maxWidth: 'none', maxHeight: 'none', overflow: 'hidden',
        background: '#15242e', color: 'white', border: 0,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{
          display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between',
          padding: '6px 12px', background: '#0d0f12', flexWrap: 'wrap',
        }}>
          <button type="button" onClick={() => dialog.current?.close()} style={{
            display: 'flex', alignItems: 'center', gap: 6, color: '#72dfba',
            fontSize: 14, fontWeight: 700, cursor: 'pointer', padding: '8px 4px',
          }}>
            <X size={18} aria-hidden /> Back to WarmTone Help
          </button>
          <span style={{ fontSize: 12, color: '#c8d2d6' }}>Approximate layout · Verify wiring on the press</span>
        </div>
        {source ? (
          <iframe
            title="Interactive WarmTone 3D viewer"
            style={{ flex: 1, width: '100%', minHeight: 0, border: 0 }}
            srcDoc={source}
          />
        ) : (
          <div style={{ margin: 'auto' }} role="status">
            {error ? <button type="button" onClick={load}>Couldn’t load the model. Try again</button> : 'Loading 3D model…'}
          </div>
        )}
      </div>
    </dialog>
  );
}
