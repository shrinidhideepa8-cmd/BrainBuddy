import { useState } from 'react';
import { useStore } from '../lib/store.js';
import { useT } from '../lib/useT.js';
import { Photo, TopBar } from '../components/ui.jsx';

export default function Family({ go }) {
  const t = useT();
  const people = useStore((s) => s.people);
  const [open, setOpen] = useState(null);
  const p = people.find((x) => x.id === open);
  return (
    <div className="screen">
      <TopBar onHome={() => go('home')} title={t('family')} />
      <main className="album">
        {p ? (
          <div className="album-big">
            <Photo id={p.photo} alt={p.name} className="photo-xl" />
            <p className="album-name">{p.name}</p>
            <p className="album-rel">{p.relation}</p>
            {p.note && <p className="album-note">{p.note}</p>}
            <button className="btn btn-ghost" onClick={() => setOpen(null)}>{t('back')}</button>
          </div>
        ) : people.length ? (
          <ul className="album-grid">
            {people.map((x) => (
              <li key={x.id}>
                <button onClick={() => { setOpen(x.id); t.say(`${x.name}. ${x.relation}`); }}>
                  <Photo id={x.photo} alt={x.name} />
                  <b>{x.name}</b>
                  <span>{x.relation}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-note">{t('need_family')}</p>
        )}
      </main>
    </div>
  );
}
