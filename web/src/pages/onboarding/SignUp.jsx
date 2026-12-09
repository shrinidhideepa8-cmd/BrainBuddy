import { useState } from 'react';
import { actions } from '../../lib/store.js';
import { useT } from '../../lib/useT.js';

const STEPS = ['name', 'carer', 'pin', 'pin2'];

export default function SignUp({ back }) {
  const t = useT();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [carer, setCarer] = useState('');
  const [pin, setPin] = useState('');
  const [pin2, setPin2] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const kind = STEPS[step];

  const canNext = kind === 'name' ? name.trim().length > 0 : kind === 'carer' ? true : kind === 'pin' ? /^\d{4}$/.test(pin) : /^\d{4}$/.test(pin2);
  const next = async () => {
    setErr('');
    if (kind === 'pin2') {
      if (pin2 !== pin) { setErr(t('o_pin_mismatch')); setPin(''); setPin2(''); setStep(2); return; }
      setBusy(true);
      await actions.signUp({ name: name.trim(), carerName: carer.trim(), pin, language: t.lang });
      return;
    }
    setStep(step + 1);
  };
  const prev = () => (step === 0 ? back() : setStep(step - 1));

  const field = {
    name: { q: t('o_q_name'), hint: t('o_q_name_hint'), value: name, set: setName, props: { autoComplete: 'given-name', placeholder: t('o_name_placeholder') } },
    carer: { q: t('o_q_carer'), hint: t('o_q_carer_hint'), value: carer, set: setCarer, props: { placeholder: t('o_name_placeholder') } },
    pin: { q: t('o_q_pin'), hint: t('o_q_pin_hint'), value: pin, set: (v) => setPin(v.replace(/\D/g, '').slice(0, 4)), props: { inputMode: 'numeric', type: 'password', placeholder: '• • • •', maxLength: 4 } },
    pin2: { q: t('o_q_pin2'), hint: '', value: pin2, set: (v) => setPin2(v.replace(/\D/g, '').slice(0, 4)), props: { inputMode: 'numeric', type: 'password', placeholder: '• • • •', maxLength: 4 } },
  }[kind];

  return (
    <main className="onboard">
      <div className="onboard-head">
        <button className="btn-back" onClick={prev} aria-label={t('o_back')}>‹</button>
        <span className="step-label">{t('o_step', { n: step + 1, total: STEPS.length })}</span>
        <span className="steps">{STEPS.map((s, i) => <i key={s} className={i <= step ? 'on' : ''} />)}</span>
      </div>
      <form className="wizard" onSubmit={(e) => { e.preventDefault(); if (canNext && !busy) next(); }}>
        <label className="wizard-q" htmlFor="wizard-input">{field.q}</label>
        {field.hint && <p className="wizard-hint">{field.hint}</p>}
        <input id="wizard-input" key={kind} className="wizard-input" autoFocus value={field.value} onChange={(e) => field.set(e.target.value)} {...field.props} />
        {err && <p className="wizard-err" role="alert">{err}</p>}
        <div className="wizard-actions">
          {kind === 'carer' && !carer.trim() ? (
            <button type="submit" className="btn btn-ghost btn-xl">{t('o_skip')}</button>
          ) : (
            <button type="submit" className="btn btn-primary btn-xl" disabled={!canNext || busy}>{kind === 'pin2' ? t('o_create') : t('o_next')} →</button>
          )}
        </div>
      </form>
    </main>
  );
}
