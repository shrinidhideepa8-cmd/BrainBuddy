import { detect } from '../../core/trend.js';
import { mastery, LADDER_MIN } from '../../core/spaced.js';
import { SKILLS, chance } from '../../core/ability.js';
import { dailySeries, useStore } from '../../lib/store.js';
import { addDays, dayKey } from '../../lib/dates.js';
import { Meter, TrendChart } from '../../components/charts.jsx';

const SKILL_NAME = { memory: 'Memory (pairs)', attention: 'Attention (find it)', language: 'Language (which belongs)', sequence: 'Sequencing (repeat the order)', recognition: 'Recognising family' };
const fmt = (d) => new Date(d + 'T12:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

export default function Overview({ goTab }) {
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

  let status;
  if (!r.ready) status = { cls: 'st-wait', head: 'Learning the usual pattern', body: `After about ${r.needed} more days of play, BrainBuddy will know ${name}'s usual range and start watching for lasting changes.` };
  else if (r.alert) status = { cls: 'st-alert', head: 'A lasting drop since ' + fmt(r.alert), body: `${name}'s game scores have stayed below their usual range for several weeks, not just on a bad day. This can have many causes (sleep, mood, an infection, a new medicine). Consider mentioning it at the next doctor's visit, and print the report from Settings to take along.` };
  else if (r.level > 0.5) status = { cls: 'st-watch', head: 'Worth keeping an eye on', body: `Scores have been a little below ${name}'s usual range recently. One or two low days are normal; BrainBuddy will tell you if it lasts.` };
  else status = { cls: 'st-ok', head: 'Within the usual range', body: `${name}'s recent scores are in line with their own normal. BrainBuddy compares ${name} only with ${name}, not with other people.` };

  const facts = s.facts;
  return (
    <div className="dash-grid">
      <section className={`panel status ${status.cls}`}>
        <h2>{status.head}</h2>
        <p>{status.body}</p>
        {r.ready && (
          <div className="status-meter">
            <span className="small">Evidence of a lasting drop</span>
            <Meter value={r.alert ? 1 : r.level} label="Evidence of a lasting drop" />
          </div>
        )}
      </section>

      <section className="panel stats">
        <div><b>{daysPlayed}/7</b><span>days played this week</span></div>
        <div><b>{minutes}</b><span>minutes of games this week</span></div>
        <div><b>{planned ? Math.round((100 * doneN) / planned) : 0}%</b><span>of plan items ticked off, last 14 days</span></div>
      </section>

      <section className="panel wide">
        <div className="spread"><h2>Daily game score</h2><span className="muted small">Dots are single days; the line is the 7-day average</span></div>
        <TrendChart series={series} baseline={r.ready ? r.baseline : null} spread={r.spread || 0} alertDay={r.alert} />
        <p className="muted small">The score is the difficulty {name} can manage, estimated from every round. Because games adjust to {name}, the share of rounds won stays near 75% even when ability changes, so the score, not wins, is what is tracked.</p>
      </section>

      <section className="panel">
        <h2>By skill</h2>
        <ul className="skills">
          {SKILLS.map((k) => {
            const sk = s.skills[k];
            const recent = sk.history.slice(-30), older = sk.history.slice(-60, -30);
            const diff = older.length >= 10 && recent.length >= 10 ? recent.at(-1).theta - older.at(-1).theta : null;
            return (
              <li key={k}>
                <span>{SKILL_NAME[k]}</span>
                <Meter value={chance(sk.theta, 0)} label={SKILL_NAME[k]} />
                <span className={`delta ${diff === null ? '' : diff < -0.3 ? 'down' : diff > 0.3 ? 'up' : ''}`}>
                  {diff === null ? 'new' : diff < -0.3 ? 'lower' : diff > 0.3 ? 'higher' : 'steady'}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="muted small">Bars show the chance of winning a middle-level round.</p>
      </section>

      <section className="panel">
        <div className="spread"><h2>Things to remember</h2><button className="btn-link" onClick={() => goTab('remember')}>Edit</button></div>
        {facts.length ? (
          <ul className="facts-mini">
            {facts.map((f) => (
              <li key={f.id}>
                <span>{f.question}</span>
                <Meter value={mastery(f)} label="learned" />
                <span className="small muted">{f.seen ? `${Math.round((100 * f.correct) / f.seen)}% right` : 'not started'}</span>
              </li>
            ))}
          </ul>
        ) : <p className="muted">Add a few facts (a name, the home address, when to take a tablet) for daily practice.</p>}
        <p className="muted small">A full bar means the fact is now asked only every {LADDER_MIN.at(-1) / 1440} days.</p>
      </section>
    </div>
  );
}
