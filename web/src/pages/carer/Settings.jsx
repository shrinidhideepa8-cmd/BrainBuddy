import { useRef, useState } from 'react';
import { actions, getState, hashPin, useStore } from '../../lib/store.js';
import { LANGS, loadFont, translate } from '../../lib/i18n.js';
import { configure, pickVoice, say, useVoices } from '../../lib/speech.js';
import { allPhotoEntries, putPhoto } from '../../lib/db.js';
import { demoState } from '../../lib/demo.js';
import { useT } from '../../lib/useT.js';
import { Confirm } from '../../components/ui.jsx';

export default function Settings() {
  const t = useT();
  const p = useStore((s) => s.profile);
  const isDemo = useStore((s) => s.demo);
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');
  const [asking, setAsking] = useState(false);
  const fileRef = useRef();
  const voices = useVoices();
  const voice = pickVoice(voices, p.language);

  const lang = (l) => { loadFont(l); actions.setLanguage(l); };
  const setVoiceOn = (v) => { configure({ enabled: v }); actions.setProfile({ voice: v }); };
  const rate = (r) => { configure({ rate: r }); actions.setProfile({ rate: r }); };
  const savePin = async () => { actions.setProfile({ pinHash: await hashPin(pin) }); setPin(''); setMsg(t('c_pin_changed')); };

  const exportAll = async () => {
    const st = getState();
    const mine = new Set(st.people.map((x) => x.photo).filter(Boolean));
    const photos = Object.fromEntries(Object.entries(await allPhotoEntries()).filter(([k]) => mine.has(k)));
    const blob = new Blob([JSON.stringify({ app: 'brainbuddy', exported: new Date().toISOString(), state: st, photos })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `brainbuddy-backup-${st.profile.name}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importAll = async (file) => {
    try {
      const data = JSON.parse(await file.text());
      if (data.app !== 'brainbuddy' || !data.state?.profile) throw new Error('format');
      for (const [k, v] of Object.entries(data.photos || {})) await putPhoto(k, v);
      actions.replace(data.state);
      setMsg(t('c_restored'));
    } catch {
      setMsg(t('c_restore_fail'));
    }
  };

  return (
    <div className="manage">
      <section className="panel">
        <h2>{t('c_lang_voice')}</h2>
        <div className="lang-grid small-grid">
          {Object.entries(LANGS).map(([k, v]) => (
            <button key={k} lang={k} className={`lang ${p.language === k ? 'on' : ''}`} onClick={() => lang(k)} style={{ fontFamily: v.font ? `'${v.font}', var(--body)` : undefined }}>{v.name}</button>
          ))}
        </div>
        <div className="form-grid">
          <label className="check"><input type="checkbox" checked={p.voice !== false} onChange={(e) => setVoiceOn(e.target.checked)} /> {t('c_read_aloud')}</label>
          <label>{t('c_speed')}
            <input type="range" min="0.6" max="1.2" step="0.05" value={p.rate || 0.9} onChange={(e) => rate(+e.target.value)} />
          </label>
          {voice && <button className="btn btn-ghost" onClick={() => say(translate(p.language, 'greet_morning', { name: p.name }), p.language)}>🔊 {t('c_test_voice')}</button>}
        </div>
        {voice ? (
          <p className="muted small">{t('c_voice_used', { voice: voice.name })}</p>
        ) : (
          <div className="note voice-help">
            <b>{t('c_no_voice', { lang: LANGS[p.language].name })}</b>
            <p>{t('c_voice_help')}</p>
            <button className="btn btn-ghost" onClick={() => window.location.reload()}>{t('c_voice_check')}</button>
          </div>
        )}
      </section>

      <section className="panel">
        <h2>{t('c_names_pin')}</h2>
        <div className="form-grid">
          <label>{t('c_person_name')}<input className="input" value={p.name} onChange={(e) => actions.setProfile({ name: e.target.value })} /></label>
          <label>{t('c_carer_name')}<input className="input" value={p.carerName || ''} onChange={(e) => actions.setProfile({ carerName: e.target.value })} /></label>
          <label>{t('c_new_pin')}<input className="input" inputMode="numeric" maxLength="4" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} /></label>
        </div>
        <button className="btn btn-ghost" disabled={pin.length !== 4} onClick={savePin}>{t('c_change_pin')}</button>
      </section>

      <section className="panel">
        <h2>{t('c_backup')}</h2>
        <p className="muted small">{t('c_backup_note')}</p>
        <div className="row start">
          <button className="btn btn-ghost" onClick={exportAll}>{t('c_save_backup')}</button>
          <button className="btn btn-ghost" onClick={() => fileRef.current.click()}>{t('c_restore')}</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files[0] && importAll(e.target.files[0])} />
        </div>
      </section>

      <section className="panel">
        <h2>{t('c_account')}</h2>
        <div className="row start">
          <button className="btn btn-primary" onClick={() => setAsking(true)}>🚪 {t('c_logout')}</button>
          {!isDemo && <button className="btn btn-ghost" onClick={async () => actions.replace(await demoState(p.language))}>{t('c_load_demo')}</button>}
          <button className="btn btn-danger" onClick={() => { if (window.confirm(t('c_delete_confirm', { name: p.name }))) actions.deleteAccount(); }}>{t('c_delete')}</button>
        </div>
      </section>
      {msg && <p className="note" role="status">{msg}</p>}
      {asking && (
        <Confirm title={t('logout_q', { name: p.name })} body={t('logout_body')} yes={t('logout_yes')} no={t('logout_no')}
          onYes={() => actions.logOut()} onNo={() => setAsking(false)} />
      )}
    </div>
  );
}
