import { useState } from 'react';
import { hashPin, useStore } from '../../lib/store.js';
import { useT } from '../../lib/useT.js';
import { TopBar } from '../../components/ui.jsx';

export default function Lock({ go, onOpen }) {
  const t = useT();
  const hash = useStore((s) => s.profile?.pinHash);
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');
  if (!hash) { queueMicrotask(onOpen); return null; } // sample data: no PIN
  const tryPin = async (p) => {
    setPin(p);
    if (p.length === 4) {
      if ((await hashPin(p)) === hash) onOpen();
      else { setErr(t('c_wrong_pin')); setPin(''); }
    }
  };
  return (
    <div className="screen">
      <TopBar onHome={() => go('home')} title={t('carer')} />
      <main className="lock">
        <p>{t('c_enter_pin')}</p>
        <div className="pin-dots" aria-live="polite">{[0, 1, 2, 3].map((i) => <i key={i} className={i < pin.length ? 'on' : ''} />)}</div>
        <div className="keypad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((k, i) => (
            k === '' ? <span key={i} /> :
              <button key={i} className="key" onClick={() => tryPin(k === '⌫' ? pin.slice(0, -1) : (pin + k).slice(0, 4))}>{k}</button>
          ))}
        </div>
        {err && <p className="error">{err}</p>}
      </main>
    </div>
  );
}
