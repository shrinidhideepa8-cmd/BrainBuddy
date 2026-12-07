import { useState } from 'react';
import { actions, hashPin } from '../lib/store.js';
import { LANGS, loadFont, translate } from '../lib/i18n.js';
import { demoState } from '../lib/demo.js';
import { Logo } from '../components/ui.jsx';

export default function Setup() {
  const [lang, setLang] = useState('en');
  const [name, setName] = useState('');
  const [carer, setCarer] = useState('');
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const ok = name.trim() && /^\d{4}$/.test(pin);

  const pick = (l) => { loadFont(l); setLang(l); };
  const start = async () => {
    actions.setProfile({ name: name.trim(), carerName: carer.trim(), language: lang, voice: true, rate: 0.9, pinHash: await hashPin(pin) });
  };
  const demo = async () => {
    setBusy(true);
    actions.replace(await demoState(lang));
  };

  return (
    <main className="setup">
      <div className="setup-head">
        <Logo />
        <div>
          <h1>BrainBuddy</h1>
          <p>Memory games and daily memory support for older adults living with dementia, with a dashboard for the family.</p>
        </div>
      </div>

      <section className="card">
        <h2>1. Language for the person using BrainBuddy</h2>
        <div className="lang-grid">
          {Object.entries(LANGS).map(([k, v]) => (
            <button key={k} lang={k} className={`lang ${lang === k ? 'on' : ''}`} onClick={() => pick(k)} style={{ fontFamily: v.font ? `'${v.font}', var(--body)` : undefined }}>
              {v.name}
            </button>
          ))}
        </div>
        <p className="muted small" lang={lang}>{translate(lang, 'greet_morning', { name: name || '…' })}</p>
      </section>

      <section className="card">
        <h2>2. About the person and their carer</h2>
        <div className="form-grid">
          <label>Their first name<input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Kamala" /></label>
          <label>Your name (the carer)<input className="input" value={carer} onChange={(e) => setCarer(e.target.value)} placeholder="e.g. Ravi" /></label>
          <label>Carer PIN (4 digits)
            <input className="input" inputMode="numeric" maxLength="4" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} placeholder="••••" />
            <span className="muted small">Keeps the settings away from accidental taps.</span>
          </label>
        </div>
        <button className="btn btn-primary" disabled={!ok} onClick={start}>Start using BrainBuddy</button>
      </section>

      <section className="card card-soft">
        <h2>Just looking?</h2>
        <p>Open BrainBuddy with a made-up person, Kamala: a family album, things to remember, daily reminders and four months of game history. The carer area opens without a PIN.</p>
        <button className="btn btn-ghost" onClick={demo} disabled={busy}>{busy ? 'Preparing…' : 'Try with sample data'}</button>
      </section>

      <p className="fine">Everything stays on this device. BrainBuddy is a wellbeing and memory-support tool, not a medical device: it does not diagnose or treat dementia.</p>
    </main>
  );
}
