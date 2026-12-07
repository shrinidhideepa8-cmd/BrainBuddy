import { useEffect, useMemo, useState } from 'react';

const LENGTH = [2, 3, 3, 4, 4, 5, 5, 6, 6, 7];
const SPEED = [1000, 950, 900, 850, 800, 750, 700, 650, 600, 550];
const PADS = [
  { c: 'var(--pad-1)', s: '●' }, { c: 'var(--pad-2)', s: '▲' },
  { c: 'var(--pad-3)', s: '■' }, { c: 'var(--pad-4)', s: '◆' },
];

export default function Sequence({ level, onResult, t }) {
  const seq = useMemo(() => Array.from({ length: LENGTH[level] }, () => Math.floor(Math.random() * 4)), [level]);
  const [lit, setLit] = useState(null);
  const [showing, setShowing] = useState(true);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    let i = 0, alive = true;
    const run = () => {
      if (!alive) return;
      if (i >= seq.length) { setLit(null); setShowing(false); return; }
      setLit(seq[i]);
      setTimeout(() => { setLit(null); i++; setTimeout(run, 250); }, SPEED[level]);
    };
    const h = setTimeout(run, 900);
    return () => { alive = false; clearTimeout(h); };
  }, [seq, level]);

  const tap = (k) => {
    if (showing) return;
    setLit(k);
    setTimeout(() => setLit(null), 250);
    if (k !== seq[pos]) return onResult(false);
    if (pos + 1 === seq.length) return onResult(true);
    setPos(pos + 1);
  };

  return (
    <div className="game-body">
      <p className="prompt">{showing ? t('watch') : t('your_turn')}</p>
      <div className="pads">
        {PADS.map((p, k) => (
          <button key={k} className={`pad ${lit === k ? 'lit' : ''}`} style={{ '--c': p.c }} onClick={() => tap(k)} disabled={showing} aria-label={`pad ${k + 1}`}>
            <span aria-hidden="true">{p.s}</span>
          </button>
        ))}
      </div>
      <p className="muted center">{showing ? '' : `${pos} / ${seq.length}`}</p>
    </div>
  );
}
