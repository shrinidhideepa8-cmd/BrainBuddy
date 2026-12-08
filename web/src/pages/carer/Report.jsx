import { detect } from '../../core/trend.js';
import { mastery } from '../../core/spaced.js';
import { dailySeries, useStore } from '../../lib/store.js';
import { TrendChart } from '../../components/charts.jsx';

export default function Report() {
  const s = useStore();
  const series = dailySeries(s);
  const r = detect(series);
  const from = series[0]?.day, to = series.at(-1)?.day;
  return (
    <div className="report">
      <div className="spread no-print">
        <p className="muted">A one-page summary to show a doctor. Use your browser's print or save as PDF.</p>
        <button className="btn btn-primary" onClick={() => window.print()}>Print or save as PDF</button>
      </div>
      <article className="panel report-page">
        <h2>BrainBuddy summary: {s.profile.name}</h2>
        <p className="muted">Prepared {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} by {s.profile.carerName || 'the carer'}. {from ? `Games played on ${series.length} days between ${from} and ${to}.` : 'No games played yet.'}</p>
        <h3>Trend</h3>
        <p>{!r.ready ? 'Not enough days yet to judge a trend.' : r.alert ? `Scores have stayed below this person's own usual range since ${r.alert}. Change over the last four weeks: ${r.slope30.toFixed(2)} points per 30 days.` : 'Scores are within this person\'s own usual range.'}</p>
        <TrendChart series={series} baseline={r.ready ? r.baseline : null} spread={r.spread || 0} alertDay={r.alert} />
        <h3>Things being practised</h3>
        <ul>{s.facts.map((f) => <li key={f.id}>{f.question} ({Math.round(mastery(f) * 100)}% learned, {f.correct}/{f.seen} right)</li>)}</ul>
        <p className="fine">BrainBuddy is a memory-support and wellbeing app, not a diagnostic test. Scores come from home games and are affected by sleep, mood, illness and the device. Please interpret them alongside a clinical assessment.</p>
      </article>
    </div>
  );
}
