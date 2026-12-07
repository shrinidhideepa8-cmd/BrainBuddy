import { useEffect, useMemo, useState } from 'react';
import { PAIR_POOL, sample, shuffle } from '../../lib/content.js';

const PAIRS = [2, 2, 3, 3, 4, 4, 5, 6, 7, 8];
const PREVIEW = [4, 3, 4, 3, 4, 3, 3, 3, 3, 2];

export default function Pairs({ level, onResult, t }) {
  const n = PAIRS[level];
  const cards = useMemo(() => shuffle(sample(PAIR_POOL, n).flatMap((e, i) => [{ k: `${i}a`, e }, { k: `${i}b`, e }])), [n]);
  const [peek, setPeek] = useState(true);
  const [open, setOpen] = useState([]);
  const [found, setFound] = useState(new Set());
  const [misses, setMisses] = useState(0);
  const allowed = Math.max(2, n);

  useEffect(() => { const h = setTimeout(() => setPeek(false), PREVIEW[level] * 1000); return () => clearTimeout(h); }, [level]);

  const flip = (c) => {
    if (peek || open.length === 2 || open.includes(c.k) || found.has(c.e)) return;
    const now = [...open, c.k];
    setOpen(now);
    if (now.length === 2) {
      const [a, b] = now.map((k) => cards.find((x) => x.k === k));
      setTimeout(() => {
        if (a.e === b.e) {
          const f = new Set(found).add(a.e);
          setFound(f);
          if (f.size === n) onResult(misses <= allowed);
        } else {
          const m = misses + 1;
          setMisses(m);
          if (m > allowed + 2) onResult(false);
        }
        setOpen([]);
      }, 800);
    }
  };

  const cols = cards.length <= 4 ? 2 : cards.length <= 6 ? 3 : cards.length <= 12 ? 4 : 4;
  return (
    <div className="game-body">
      <p className="prompt">{peek ? t('watch') : t('tap_pairs')}</p>
      <div className="cards" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: `min(100%, ${cols * 150}px, calc((100dvh - 300px) * ${cols} / ${Math.ceil(cards.length / cols)}))` }}>
        {cards.map((c) => {
          const up = peek || open.includes(c.k) || found.has(c.e);
          return (
            <button key={c.k} className={`card-tile ${up ? 'up' : ''} ${found.has(c.e) ? 'found' : ''}`} onClick={() => flip(c)} aria-label={up ? c.e : 'card'}>
              <span aria-hidden="true">{up ? c.e : ''}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
