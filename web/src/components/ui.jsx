import { useEffect, useState } from 'react';
import { getPhoto } from '../lib/db.js';
import { useT } from '../lib/useT.js';

export function Photo({ id, alt, className = '' }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    let live = true;
    if (id) getPhoto(id).then((v) => live && setSrc(v || null));
    return () => { live = false; };
  }, [id]);
  return src ? <img className={`photo ${className}`} src={src} alt={alt} /> : <div className={`photo photo-empty ${className}`} aria-label={alt}>{alt?.[0] || '?'}</div>;
}

export function Speak({ text, label }) {
  const t = useT();
  return (
    <button className="speak" onClick={() => t.say(text)} aria-label={label || t('listen')}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
      <span>{label || t('listen')}</span>
    </button>
  );
}

export function TopBar({ onHome, title, right }) {
  const t = useT();
  return (
    <header className="topbar">
      {onHome ? (
        <button className="btn-quiet" onClick={onHome}>
          <span aria-hidden="true">‹</span> {t('home')}
        </button>
      ) : (
        <span className="brand">
          <Logo /> BrainBuddy
        </span>
      )}
      {title && <h1 className="topbar-title">{title}</h1>}
      <span className="topbar-right">{right}</span>
    </header>
  );
}

export function Logo({ size = 34 }) {
  return <img src="/icon.svg" width={size} height={size} alt="" className="logo" />;
}

/** A gentle full-screen message that fades by itself. */
export function Cheer({ text, kind = 'good' }) {
  return <div className={`cheer cheer-${kind}`} role="status">{text}</div>;
}
