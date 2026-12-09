import ev from '../../data/evidence.json';
import { useT } from '../../lib/useT.js';

const pct = (v) => `${Math.round(v * 100)}%`;

export default function Evidence() {
  const t = useT();
  const d = ev.difficulty, m = ev.memory, tr = ev.trend.test;
  return (
    <div className="manage prose" lang="en">
      {t.lang !== 'en' && <p className="note" lang={t.lang}>{t('c_how_english')}</p>}
      <section className="panel">
        <h2>How BrainBuddy decides, and how well it works</h2>
        <p>Each method was tested on simulated players before it went into the app, using the same code the app runs. These are simulations, not a clinical trial: they show the methods behave as designed, not that they improve anyone's memory.</p>
      </section>

      <section className="panel">
        <h3>1. Games that adjust to the player</h3>
        <p>Each skill has an ability estimate that moves after every round. The next round is set so the player should succeed about 75% of the time, and after two misses in a row it gets easier. Tested on {300} simulated older players over 30 sessions:</p>
        <table className="table">
          <thead><tr><th>Method</th><th className="num">Rounds won</th><th className="num">Sessions with 3 misses in a row</th></tr></thead>
          <tbody>
            {Object.entries(d).map(([k, v]) => (
              <tr key={k} className={k === 'adaptive' ? 'hl' : ''}><td>{k === 'adaptive' ? 'BrainBuddy (adaptive, with guard)' : k}</td><td className="num">{pct(v.success)}</td><td className="num">{pct(v.sessions_with_3_fails)}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h3>2. Practising what matters</h3>
        <p>Spaced retrieval asks a fact again at growing intervals; errorless learning keeps answers right with choices and hints early on. Same number of questions for each method, 200 simulated players, 8 facts, 30 days:</p>
        <table className="table">
          <thead><tr><th>Method</th><th className="num">Recalled the next day</th><th className="num">Wrong answers a day</th></tr></thead>
          <tbody>
            {Object.entries(m).map(([k, v]) => (
              <tr key={k} className={k.includes('BrainBuddy') ? 'hl' : ''}><td>{k}</td><td className="num">{pct(v.recall_next_day)}</td><td className="num">{v.wrong_answers_per_day}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h3>3. Noticing a lasting change</h3>
        <p>Each day is scored on its own, compared with the person's own usual range, and small drops are added up while good days wipe them out (a CUSUM). Settings were chosen on one simulated group of {ev.trend.users} people and tested once on another, over 6 months, with {pct(ev.trend.decline_share)} of people slowly declining and everyone having bad weeks:</p>
        <table className="table">
          <thead><tr><th>Method</th><th className="num">Steady people wrongly alerted</th><th className="num">Declines caught</th><th className="num">Typical days to alert</th></tr></thead>
          <tbody>
            <tr className="hl"><td>BrainBuddy</td><td className="num">{pct(tr.cusum.false_alert_stable)}</td><td className="num">{pct(tr.cusum.caught)}</td><td className="num">{tr.cusum.median_days_to_alert}</td></tr>
            <tr><td>"This week 15% worse than last week"</td><td className="num">{pct(tr.naive_week_on_week.false_alert_stable)}</td><td className="num">{pct(tr.naive_week_on_week.caught)}</td><td className="num">{tr.naive_week_on_week.median_days_to_alert}</td></tr>
          </tbody>
        </table>
        <p className="muted small">The simple rule fires for nearly everyone, usually because of a bad week, so its "catches" are mostly luck. BrainBuddy alerts later but means it. An alert suggests a check-up; it is never a diagnosis.</p>
      </section>

      <section className="panel">
        <h3>Privacy</h3>
        <p>No account, no server, no tracking. Photos, answers and scores stay in this browser on this device. Backups are files you save yourself.</p>
      </section>
    </div>
  );
}
