import { useMemo } from 'react';
import { useStore } from '../../lib/store.js';
import { pick, sample, shuffle } from '../../lib/content.js';
import { Photo } from '../../components/ui.jsx';

const OPTIONS = [2, 2, 2, 3, 3, 3, 4, 4, 4, 4];

export default function WhoIsThis({ level, onResult, t }) {
  const people = useStore((s) => s.people);
  const q = useMemo(() => {
    if (people.length < 2) return null;
    const who = pick(people);
    const n = Math.min(OPTIONS[level], people.length);
    return { who, opts: shuffle([who, ...sample(people.filter((p) => p.id !== who.id), n - 1)]) };
  }, [level, people.length]); // eslint-disable-line
  if (!q) return <p className="empty-note">{t('need_family')}</p>;
  return (
    <div className="game-body">
      <p className="prompt">{t('who_is_this')}</p>
      <Photo id={q.who.photo} alt="" className="photo-quiz" />
      <div className={`choices-text choices-${q.opts.length}`}>
        {q.opts.map((p) => (
          <button key={p.id} className="btn btn-choice" onClick={() => onResult(p.id === q.who.id)}>{p.name}</button>
        ))}
      </div>
    </div>
  );
}
