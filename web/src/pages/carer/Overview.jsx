import { detect } from '../../core/trend.js';
import { mastery, LADDER_MIN } from '../../core/spaced.js';
import { SKILLS, chance } from '../../core/ability.js';
import { dailySeries, useStore } from '../../lib/store.js';
import { addDays, dayKey } from '../../lib/dates.js';
import { localeOf } from '../../lib/i18n.js';
import { useT } from '../../lib/useT.js';
import { Meter, TrendChart } from '../../components/charts.jsx';

export default function Overview({ goTab }) {
  const t = useT();
  const loc = localeOf(t.lang);
  const s = useStore();
  const series = dailySeries(s);
  const r = detect(series.map((d) => ({ day: d.day, score: d.score })));
  const today = dayKey();
  const last7 = Array.from({ length: 7 }, (_, i) => addDays(today, -i));
  const daysPlayed = last7.filter((d) => s.days[d]).length;
  const minutes = Math.round(s.sessions.filter((x) => last7.includes(dayKey(new Date(x.at)))).reduce((a, x) => a + x.seconds, 0) / 60);
  const last14 = Array.from({ length: 14 }, (_, i) => addDays(today, -i - 1));
  const planned = s.reminders.length * last14.length;
  const doneN = last14.reduce((a, d) => a + (s.doneLog[d] || []).filter((id) => s.reminders.some((x) => x.id === id)).length, 0);
  const name = s.profile.name;
  const fmt = (d) => new Date(d + 'T12:00').toLocaleDateString(loc, { day: 'numeric', month: 'short' });

  let status;
  if (!r.ready) status = { cls: 'st-wait', head: t('c_st_wait_h'), body: t('c_st_wait_b', { n: r.needed, name }) };
  else if (r.alert) status = { cls: 'st-alert', head: t('c_st_alert_h', { date: fmt(r.alert) }), body: t('c_st_alert_b', { name }) };
  else if (r.level > 0.5) status = { cls: 'st-watch', head: t('c_st_watch_h'), body: t('c_st_watch_b', { name }) };
  else status = { cls: 'st-ok', head: t('c_st_ok_h'), body: t('c_st_ok_b', { name }) };

  return (
    <div className="dash-grid">
      <section className={`panel status ${status.cls}`}>
        <h2>{status.head}</h2>
        <p>{status.body}</p>
        {r.ready && (
          <div className="status-meter">
            <span className="small">{t('c_evidence')}</span>
            <Meter value={r.alert ? 1 : r.level} label={t('c_evidence')} />
          </div>
        )}
      </section>

      <section className="panel stats">
        <div><b>{daysPlayed}/7</b><span>{t('c_days_played')}</span></div>
        <div><b>{minutes}</b><span>{t('c_minutes')}</span></div>
        <div><b>{planned ? Math.round((100 * doneN) / planned) : 0}%</b><span>{t('c_plan_done')}</span></div>
      </section>

      <section className="panel wide">
        <div className="spread"><h2>{t('c_score_title')}</h2><span className="muted small">{t('c_score_legend')}</span></div>
        <TrendChart series={series} baseline={r.ready ? r.baseline : null} spread={r.spread || 0} alertDay={r.alert} t={t} locale={loc} />
        <p className="muted small">{t('c_score_note', { name })}</p>
      </section>

      <section className="panel">
        <h2>{t('c_by_skill')}</h2>
        <ul className="skills">
          {SKILLS.map((k) => {
            const sk = s.skills[k];
            const recent = sk.history.slice(-30), older = sk.history.slice(-60, -30);
            const diff = older.length >= 10 && recent.length >= 10 ? recent.at(-1).theta - older.at(-1).theta : null;
            return (
              <li key={k}>
                <span>{t(`c_sk_${k}`)}</span>
                <Meter value={chance(sk.theta, 0)} label={t(`c_sk_${k}`)} />
                <span className={`delta ${diff === null ? '' : diff < -0.3 ? 'down' : diff > 0.3 ? 'up' : ''}`}>
                  {t(diff === null ? 'c_new' : diff < -0.3 ? 'c_lower_d' : diff > 0.3 ? 'c_higher_d' : 'c_steady')}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="muted small">{t('c_bars_note')}</p>
      </section>

      <section className="panel">
        <div className="spread"><h2>{t('c_things')}</h2><button className="btn-link" onClick={() => goTab('remember')}>{t('c_edit')}</button></div>
        {s.facts.length ? (
          <ul className="facts-mini">
            {s.facts.map((f) => (
              <li key={f.id}>
                <span>{f.question}</span>
                <Meter value={mastery(f)} label={t('c_col_learned')} />
                <span className="small muted">{f.seen ? t('c_right', { n: Math.round((100 * f.correct) / f.seen) }) : t('c_not_started')}</span>
              </li>
            ))}
          </ul>
        ) : <p className="muted">{t('c_add_facts_hint')}</p>}
        <p className="muted small">{t('c_full_bar', { n: LADDER_MIN.at(-1) / 1440 })}</p>
      </section>
    </div>
  );
}
