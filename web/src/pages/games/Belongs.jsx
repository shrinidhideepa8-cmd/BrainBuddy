import { useMemo } from 'react';
import { CATEGORIES, NEAR, pick, sample, shuffle } from '../../lib/content.js';

const OPTIONS = [2, 2, 3, 3, 3, 4, 4, 4, 5, 5];

export default function Belongs({ level, onResult, t }) {
  const { cat, items, answer } = useMemo(() => {
    const cat = pick(Object.keys(CATEGORIES));
    const answer = pick(CATEGORIES[cat]);
    const wrongPool = level >= 6 ? CATEGORIES[NEAR[cat]] : Object.entries(CATEGORIES).filter(([k]) => k !== cat).flatMap(([, v]) => v);
    return { cat, answer, items: shuffle([answer, ...sample(wrongPool, OPTIONS[level] - 1)]) };
  }, [level]);
  const q = t('which_is', { category: t(cat) });
  return (
    <div className="game-body">
      <p className="prompt prompt-lg">{q}</p>
      <div className={`choices choices-${items.length}`}>
        {items.map((e) => (
          <button key={e} className="card-tile up tall" onClick={() => onResult(e === answer)}><span aria-hidden="true">{e}</span></button>
        ))}
      </div>
    </div>
  );
}
