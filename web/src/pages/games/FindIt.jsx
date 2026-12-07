import { useMemo } from 'react';
import { CATEGORIES, NEAR, pick, sample, shuffle } from '../../lib/content.js';

const SIZE = [4, 6, 6, 9, 9, 12, 12, 16, 16, 20];

export default function FindIt({ level, onResult, t }) {
  const { target, grid } = useMemo(() => {
    const cat = pick(Object.keys(CATEGORIES));
    const target = pick(CATEGORIES[cat]);
    // harder levels fill the grid with look-alikes from the same or a near family
    const pool = level >= 5 ? [...CATEGORIES[cat], ...CATEGORIES[NEAR[cat]]] : Object.values(CATEGORIES).flat();
    const others = sample(pool.filter((e) => e !== target), SIZE[level] - 1);
    return { target, grid: shuffle([target, ...others]) };
  }, [level]);
  const cols = grid.length <= 4 ? 2 : grid.length <= 9 ? 3 : grid.length <= 16 ? 4 : 5;
  return (
    <div className="game-body">
      <p className="prompt">{t('find_this')}</p>
      <div className="target" aria-label={target}>{target}</div>
      <div className="cards" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: `min(100%, ${cols * 150}px, calc((100dvh - 300px) * ${cols} / ${Math.ceil(grid.length / cols)}))` }}>
        {grid.map((e, i) => (
          <button key={i} className="card-tile up" onClick={() => onResult(e === target)}><span aria-hidden="true">{e}</span></button>
        ))}
      </div>
    </div>
  );
}
