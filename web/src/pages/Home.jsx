import { useEffect, useState } from 'react';
import { actions, useStore } from '../lib/store.js';
import { useT } from '../lib/useT.js';
import { localeOf } from '../lib/i18n.js';
import { dayKey, minutesNow, toMinutes } from '../lib/dates.js';
import { due } from '../core/spaced.js';
import { Photo, Speak, TopBar } from '../components/ui.jsx';

function useNow() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 20000); return () => clearInterval(i); }, []);
  return now;
}

export default function Home({ go }) {
  const t = useT();
  const s = useStore();
  const now = useNow();
  const loc = localeOf(t.lang);
  const name = s.profile.name;
  const h = now.getHours();
  const greet = t(h < 12 ? 'greet_morning' : h < 17 ? 'greet_afternoon' : 'greet_evening', { name });
  const date = now.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = now.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' });
  const done = new Set(s.doneLog[dayKey(now)] || []);
  const mins = minutesNow(now);
  const items = s.reminders.map((r) => ({ ...r, done: done.has(r.id), passed: toMinutes(r.time) <= mins }));
  const nowItem = items.find((r) => !r.done && r.passed);
  const nextItem = items.find((r) => !r.done && !r.passed);
  const toPractise = due(s.facts, Date.now()).length;
  const fmtTime = (hhmm) => new Date(`2000-01-01T${hhmm}:00`).toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' });

  // say a reminder aloud once when it becomes due while the app is open
  useEffect(() => {
    if (!nowItem) return;
    const k = `brainbuddy:spoken:${dayKey(now)}:${nowItem.id}`;
    if (sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, '1');
    t.say(`${fmtTime(nowItem.time)}. ${nowItem.label}`);
  }, [nowItem?.id]); // eslint-disable-line

  const readAll = `${greet}. ${t('today_is')} ${date}. ${time}.` + (nowItem ? ` ${nowItem.label}.` : nextItem ? ` ${t('next')}: ${fmtTime(nextItem.time)}, ${nextItem.label}.` : '');

  return (
    <div className="screen">
      <TopBar right={<button className="btn-quiet" onClick={() => go('carer')}>{t('carer')}</button>} />
      <main className="home">
        <section className="today">
          <p className="greet">{greet}</p>
          <p className="today-label">{t('today_is')}</p>
          <p className="date">{date}</p>
          <p className="clock">{time}</p>
          <Speak text={readAll} />
        </section>

        <section className="plan" aria-label={t('plan')}>
          <h2>{t('plan')}</h2>
          {nowItem && (
            <div className="plan-now">
              <span className="plan-icon" aria-hidden="true">{nowItem.icon}</span>
              <div>
                <b>{nowItem.label}</b>
                <span>{fmtTime(nowItem.time)}</span>
              </div>
              <button className="btn btn-primary" onClick={() => actions.markDone(nowItem.id)}>{t('mark_done')}</button>
            </div>
          )}
          <ul className="plan-list">
            {items.filter((r) => r !== nowItem).map((r) => (
              <li key={r.id} className={r.done ? 'is-done' : ''}>
                <span className="plan-icon" aria-hidden="true">{r.icon}</span>
                <span className="plan-time">{fmtTime(r.time)}</span>
                <span className="plan-label">{r.label}</span>
                {r.done ? <span className="tick">✓ {t('done')}</span> : null}
              </li>
            ))}
            {!items.length && <li className="muted plan-empty">{t('nothing_left')}</li>}
          </ul>
        </section>

        <nav className="big-actions">
          <button className="big big-play" onClick={() => go('games')}>
            <span className="big-icon" aria-hidden="true">🧩</span>
            {t('play')}
          </button>
          <button className="big big-remember" onClick={() => go('remember')}>
            <span className="big-icon" aria-hidden="true">💡</span>
            {t('remember')}
            {toPractise > 0 && <span className="badge">{toPractise}</span>}
          </button>
          <button className="big big-family" onClick={() => go('family')}>
            <span className="faces" aria-hidden="true">
              {s.people.slice(0, 3).map((p) => <Photo key={p.id} id={p.photo} alt={p.name} className="face-sm" />)}
            </span>
            {t('family')}
          </button>
        </nav>
      </main>
    </div>
  );
}
