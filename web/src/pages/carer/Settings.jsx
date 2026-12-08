import { useRef, useState } from 'react';
import { actions, getState, hashPin, useStore } from '../../lib/store.js';
import { LANGS, loadFont, translate } from '../../lib/i18n.js';
import { configure, hasVoice, say } from '../../lib/speech.js';
import { allPhotoEntries, clearPhotos, putPhoto } from '../../lib/db.js';
import { demoState } from '../../lib/demo.js';

export default function Settings() {
  const p = useStore((s) => s.profile);
  const isDemo = useStore((s) => s.demo);
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');
  const fileRef = useRef();

  const lang = (l) => { loadFont(l); actions.setProfile({ language: l }); };
  const voice = (v) => { configure({ enabled: v }); actions.setProfile({ voice: v }); };
  const rate = (r) => { configure({ rate: r }); actions.setProfile({ rate: r }); };
  const savePin = async () => { actions.setProfile({ pinHash: await hashPin(pin) }); setPin(''); setMsg('PIN changed.'); };

  const exportAll = async () => {
    const blob = new Blob([JSON.stringify({ app: 'brainbuddy', exported: new Date().toISOString(), state: getState(), photos: await allPhotoEntries() })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `brainbuddy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importAll = async (file) => {
    try {
      const data = JSON.parse(await file.text());
      if (data.app !== 'brainbuddy' || !data.state?.profile) throw new Error('not a BrainBuddy backup');
      await clearPhotos();
      for (const [k, v] of Object.entries(data.photos || {})) await putPhoto(k, v);
      actions.replace(data.state);
      setMsg('Backup restored.');
    } catch (e) {
      setMsg(`Could not restore: ${e.message}.`);
    }
  };

  return (
    <div className="manage">
      <section className="panel">
        <h2>Language and voice</h2>
        <div className="lang-grid small-grid">
          {Object.entries(LANGS).map(([k, v]) => (
            <button key={k} lang={k} className={`lang ${p.language === k ? 'on' : ''}`} onClick={() => lang(k)} style={{ fontFamily: v.font ? `'${v.font}', var(--body)` : undefined }}>{v.name}</button>
          ))}
        </div>
        <div className="form-grid">
          <label className="check"><input type="checkbox" checked={p.voice !== false} onChange={(e) => voice(e.target.checked)} /> Read things aloud</label>
          <label>Speaking speed
            <input type="range" min="0.6" max="1.2" step="0.05" value={p.rate || 0.9} onChange={(e) => rate(+e.target.value)} />
          </label>
          <button className="btn btn-ghost" onClick={() => say(translate(p.language, 'greet_morning', { name: p.name }), p.language)}>Test the voice</button>
        </div>
        {!hasVoice(p.language) && <p className="note">This device has no {LANGS[p.language].name} voice installed, so speech may use another language or stay silent. On Android: Settings, then Text-to-speech, then install voice data for the language.</p>}
      </section>

      <section className="panel">
        <h2>Names and PIN</h2>
        <div className="form-grid">
          <label>Person's name<input className="input" value={p.name} onChange={(e) => actions.setProfile({ name: e.target.value })} /></label>
          <label>Carer's name<input className="input" value={p.carerName || ''} onChange={(e) => actions.setProfile({ carerName: e.target.value })} /></label>
          <label>New 4-digit PIN<input className="input" inputMode="numeric" maxLength="4" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} /></label>
        </div>
        <button className="btn btn-ghost" disabled={pin.length !== 4} onClick={savePin}>Change PIN</button>
      </section>

      <section className="panel">
        <h2>Backup</h2>
        <p className="muted small">BrainBuddy keeps everything on this device and nowhere else. Save a backup file now and then, or to move to a new tablet.</p>
        <div className="row">
          <button className="btn btn-ghost" onClick={exportAll}>Save a backup file</button>
          <button className="btn btn-ghost" onClick={() => fileRef.current.click()}>Restore from a backup</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files[0] && importAll(e.target.files[0])} />
        </div>
      </section>

      <section className="panel">
        <h2>{isDemo ? 'Sample data' : 'Start again'}</h2>
        <div className="row">
          <button className="btn btn-ghost" onClick={async () => actions.replace(await demoState(p.language))}>Load sample data (Kamala)</button>
          <button className="btn btn-danger" onClick={() => { if (window.confirm('Delete all of BrainBuddy\'s data on this device, including photos? This cannot be undone.')) actions.reset(); }}>Delete everything</button>
        </div>
      </section>
      {msg && <p className="note" role="status">{msg}</p>}
    </div>
  );
}
