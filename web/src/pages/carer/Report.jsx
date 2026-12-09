import { detect } from '../../core/trend.js';
import { mastery } from '../../core/spaced.js';
import { dailySeries, useStore } from '../../lib/store.js';
import { localeOf } from '../../lib/i18n.js';
import { useT } from '../../lib/useT.js';
import { TrendChart } from '../../components/charts.jsx';

export default function Report() {
  const t = useT();
  const loc = localeOf(t.lang);
  const s = useStore();
  const series = dailySeries(s);
  const r = detect(series);
  const fmt = (d) => new Date(String(d).length === 10 ? d + 'T12:00' : d).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <div className="report">
      <div className="spread no-print">
        <p className="muted">{t('c_report_note')}</p>
        <button className="btn btn-primary" onClick={() => window.print()}>{t('c_print')}</button>
      </div>
      <article className="panel report-page">
        <h2>{t('c_report_title', { name: s.profile.name })}</h2>
        <p className="muted">
          {t('c_prepared', { date: fmt(new Date()), carer: s.profile.carerName || t('c_the_carer') })}{' '}
          {series.length ? t('c_played_days', { n: series.length, from: fmt(series[0].day), to: fmt(series.at(-1).day) }) : t('c_no_games')}
        </p>
        <h3>{t('c_trend')}</h3>
        <p>{!r.ready ? t('c_trend_wait') : r.alert ? t('c_trend_alert', { date: fmt(r.alert) }) : t('c_trend_ok')}</p>
        <TrendChart series={series} baseline={r.ready ? r.baseline : null} spread={r.spread || 0} alertDay={r.alert} t={t} locale={loc} />
        <h3>{t('c_practising')}</h3>
        <ul>{s.facts.map((f) => <li key={f.id}>{f.question}: {Math.round(mastery(f) * 100)}%, {f.correct}/{f.seen}</li>)}</ul>
        <p className="fine">{t('c_report_fine')}</p>
      </article>
    </div>
  );
}
