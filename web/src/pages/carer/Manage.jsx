import { useState } from 'react';
import { actions, newId, useStore } from '../../lib/store.js';
import { putPhoto, shrink } from '../../lib/db.js';
import { Photo } from '../../components/ui.jsx';
import { mastery } from '../../core/spaced.js';
import { Meter } from '../../components/charts.jsx';

export function People() {
  const people = useStore((s) => s.people);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const add = async () => {
    setBusy(true);
    let photo = null;
    if (file) { photo = 'ph-' + newId(); await putPhoto(photo, await shrink(file)); }
    actions.addPerson({ name: name.trim(), relation: relation.trim(), photo });
    setName(''); setRelation(''); setFile(null); setBusy(false);
  };
  return (
    <div className="manage">
      <section className="panel">
        <h2>Add a family member or friend</h2>
        <p className="muted small">Photos stay on this tablet. They are used in the family album and the "Who is this?" game. Two or more people are needed for the game.</p>
        <div className="form-grid">
          <label>Name<input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Priya" /></label>
          <label>Who they are<input className="input" value={relation} onChange={(e) => setRelation(e.target.value)} placeholder="Daughter" /></label>
          <label>Photo<input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} /></label>
        </div>
        <button className="btn btn-primary" disabled={!name.trim() || busy} onClick={add}>Add person</button>
      </section>
      <ul className="people-list">
        {people.map((p) => (
          <li key={p.id} className="panel person">
            <Photo id={p.photo} alt={p.name} className="face-md" />
            <div><b>{p.name}</b><span className="muted">{p.relation}</span></div>
            <button className="btn-link danger" onClick={() => actions.removePerson(p.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Facts() {
  const s = useStore();
  const [q, setQ] = useState('');
  const [a, setA] = useState('');
  const [w1, setW1] = useState('');
  const [w2, setW2] = useState('');
  const [person, setPerson] = useState('');
  const add = () => {
    actions.addFact({ question: q.trim(), answer: a.trim(), wrong: [w1, w2].map((x) => x.trim()).filter(Boolean), person: person || null });
    setQ(''); setA(''); setW1(''); setW2(''); setPerson('');
  };
  return (
    <div className="manage">
      <section className="panel">
        <h2>Add something to remember</h2>
        <p className="muted small">Keep it to things that matter day to day. BrainBuddy first shows the answer, then asks again after 1 minute, 5 minutes, 30 minutes, 4 hours, then days apart. Early questions offer two choices and a first-letter hint, so the answer is almost always right; free choices come later. Two wrong answers make good choices.</p>
        <div className="form-grid">
          <label className="span2">Question (as you would ask it)<input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="What is your daughter's name?" /></label>
          <label>Right answer<input className="input" value={a} onChange={(e) => setA(e.target.value)} placeholder="Priya" /></label>
          <label>Show with a photo of<select className="input" value={person} onChange={(e) => setPerson(e.target.value)}><option value="">No photo</option>{s.people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <label>A wrong answer<input className="input" value={w1} onChange={(e) => setW1(e.target.value)} placeholder="Meena" /></label>
          <label>Another wrong answer<input className="input" value={w2} onChange={(e) => setW2(e.target.value)} placeholder="Kavya" /></label>
        </div>
        <button className="btn btn-primary" disabled={!q.trim() || !a.trim()} onClick={add}>Add</button>
      </section>
      <table className="table">
        <thead><tr><th>Question</th><th>Answer</th><th>Learned</th><th className="num">Right</th><th /></tr></thead>
        <tbody>
          {s.facts.map((f) => (
            <tr key={f.id}>
              <td>{f.question}</td><td>{f.answer}</td>
              <td><Meter value={mastery(f)} label="learned" /></td>
              <td className="num">{f.seen ? `${f.correct}/${f.seen}` : '—'}</td>
              <td><button className="btn-link danger" onClick={() => actions.removeFact(f.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ICONS = ['💊', '🍛', '🍵', '🚶', '💧', '🌙', '🩺', '📞', '🙏', '🛁'];
export function Plan() {
  const reminders = useStore((s) => s.reminders);
  const [time, setTime] = useState('08:00');
  const [label, setLabel] = useState('');
  const [icon, setIcon] = useState('💊');
  return (
    <div className="manage">
      <section className="panel">
        <h2>Daily plan</h2>
        <p className="muted small">Shown on the home screen every day. When a time arrives and the app is open, BrainBuddy reads it aloud once. Write it the way you would say it, in any language.</p>
        <div className="form-grid">
          <label>Time<input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
          <label className="span2">What to do<input className="input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Blood pressure tablet after breakfast" /></label>
        </div>
        <div className="icon-pick" role="radiogroup" aria-label="Picture">
          {ICONS.map((i) => <button key={i} role="radio" aria-checked={icon === i} className={icon === i ? 'on' : ''} onClick={() => setIcon(i)}>{i}</button>)}
        </div>
        <button className="btn btn-primary" disabled={!label.trim()} onClick={() => { actions.addReminder({ time, label: label.trim(), icon }); setLabel(''); }}>Add to plan</button>
      </section>
      <ul className="people-list">
        {reminders.map((r) => (
          <li key={r.id} className="panel person">
            <span className="plan-icon">{r.icon}</span>
            <div><b>{r.time}</b><span>{r.label}</span></div>
            <button className="btn-link danger" onClick={() => actions.removeReminder(r.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
