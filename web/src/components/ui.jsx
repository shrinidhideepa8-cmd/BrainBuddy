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

export function Logo() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#1B2B4B" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={a} cx="20" cy="11" rx="4.2" ry="7.5" fill="#E9A21B" transform={`rotate(${a} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5" fill="#F7E3B0" />
    </svg>
  );
}

/** A gentle full-screen message that fades by itself. */
export function Cheer({ text, kind = 'good' }) {
  return <div className={`cheer cheer-${kind}`} role="status">{text}</div>;
}
