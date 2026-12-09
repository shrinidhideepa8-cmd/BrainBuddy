import { useState } from 'react';
import { actions, newId, useStore } from '../../lib/store.js';
import { putPhoto, shrink } from '../../lib/db.js';
import { Photo } from '../../components/ui.jsx';
import { mastery } from '../../core/spaced.js';
import { Meter } from '../../components/charts.jsx';
import { useT } from '../../lib/useT.js';

export function People() {
  const t = useT();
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
        <h2>{t('c_add_person')}</h2>
        <p className="muted small">{t('c_people_note')}</p>
        <div className="form-grid">
          <label>{t('c_name')}<input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Priya" /></label>
          <label>{t('c_who_they_are')}<input className="input" value={relation} onChange={(e) => setRelation(e.target.value)} placeholder={t('c_ph_relation')} /></label>
          <label>{t('c_photo')}<input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} /></label>
        </div>
        <button className="btn btn-primary" disabled={!name.trim() || busy} onClick={add}>{t('c_add_person_btn')}</button>
      </section>
      <ul className="people-list">
        {people.map((p) => (
          <li key={p.id} className="panel person">
            <Photo id={p.photo} alt={p.name} className="face-md" />
            <div><b>{p.name}</b><span className="muted">{p.relation}</span></div>
            <button className="btn-link danger" onClick={() => actions.removePerson(p.id)}>{t('c_remove')}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Facts() {
  const t = useT();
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
        <h2>{t('c_add_fact')}</h2>
        <p className="muted small">{t('c_fact_note')}</p>
        <div className="form-grid">
          <label className="span2">{t('c_question')}<input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('c_ph_question')} /></label>
          <label>{t('c_answer')}<input className="input" value={a} onChange={(e) => setA(e.target.value)} placeholder="Priya" /></label>
          <label>{t('c_with_photo')}<select className="input" value={person} onChange={(e) => setPerson(e.target.value)}><option value="">{t('c_no_photo')}</option>{s.people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <label>{t('c_wrong1')}<input className="input" value={w1} onChange={(e) => setW1(e.target.value)} placeholder="Meena" /></label>
          <label>{t('c_wrong2')}<input className="input" value={w2} onChange={(e) => setW2(e.target.value)} placeholder="Kavya" /></label>
        </div>
        <button className="btn btn-primary" disabled={!q.trim() || !a.trim()} onClick={add}>{t('c_add')}</button>
      </section>
      <table className="table">
        <thead><tr><th>{t('c_col_q')}</th><th>{t('c_col_a')}</th><th>{t('c_col_learned')}</th><th className="num">{t('c_col_right')}</th><th /></tr></thead>
        <tbody>
          {s.facts.map((f) => (
            <tr key={f.id}>
              <td>{f.question}</td><td>{f.answer}</td>
              <td><Meter value={mastery(f)} label={t('c_col_learned')} /></td>
              <td className="num">{f.seen ? `${f.correct}/${f.seen}` : '—'}</td>
              <td><button className="btn-link danger" onClick={() => actions.removeFact(f.id)}>{t('c_remove')}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ICONS = ['💊', '🍛', '🍵', '🚶', '💧', '🌙', '🩺', '📞', '🙏', '🛁'];
export function Plan() {
  const t = useT();
  const reminders = useStore((s) => s.reminders);
  const [time, setTime] = useState('08:00');
  const [label, setLabel] = useState('');
  const [icon, setIcon] = useState('💊');
  return (
    <div className="manage">
      <section className="panel">
        <h2>{t('c_plan_title')}</h2>
        <p className="muted small">{t('c_plan_note')}</p>
        <div className="form-grid">
          <label>{t('c_time')}<input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
          <label className="span2">{t('c_what')}<input className="input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder={t('c_ph_plan')} /></label>
        </div>
        <div className="icon-pick" role="radiogroup" aria-label={t('c_photo')}>
          {ICONS.map((i) => <button key={i} role="radio" aria-checked={icon === i} className={icon === i ? 'on' : ''} onClick={() => setIcon(i)}>{i}</button>)}
        </div>
        <button className="btn btn-primary" disabled={!label.trim()} onClick={() => { actions.addReminder({ time, label: label.trim(), icon }); setLabel(''); }}>{t('c_add_plan')}</button>
      </section>
      <ul className="people-list">
        {reminders.map((r) => (
          <li key={r.id} className="panel person">
            <span className="plan-icon">{r.icon}</span>
            <div><b>{r.time}</b><span>{r.label}</span></div>
            <button className="btn-link danger" onClick={() => actions.removeReminder(r.id)}>{t('c_remove')}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
