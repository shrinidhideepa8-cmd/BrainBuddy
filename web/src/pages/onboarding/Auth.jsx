import { useState } from 'react';
import { actions, useDevice } from '../../lib/store.js';
import { demoState } from '../../lib/demo.js';
import { useT } from '../../lib/useT.js';
import { Logo } from '../../components/ui.jsx';

export default function Auth({ signUp, changeLang }) {
  const t = useT();
  const { accounts } = useDevice();
  const [mode, setMode] = useState('choose'); // choose | login
  const [busy, setBusy] = useState(false);
  const demo = async () => { setBusy(true); actions.replace(await demoState(t.lang)); };
  const real = accounts.filter((a) => !a.demo);

  if (mode === 'login') {
    return (
      <main className="onboard">
        <div className="onboard-head">
          <button className="btn-back" onClick={() => setMode('choose')} aria-label={t('o_back')}>‹</button>
          <h1>{t('o_who')}</h1>
        </div>
        {accounts.length ? (
          <ul className="account-list">
            {accounts.map((a) => (
              <li key={a.id}>
                <button className="account" onClick={() => actions.logIn(a.id)}>
                  <span className="account-initial" aria-hidden="true">{[...a.name][0]}</span>
                  <span className="account-name">{a.name}{a.demo ? ' (demo)' : ''}</span>
                  <span aria-hidden="true" className="account-go">→</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="onboard-note">{t('o_no_accounts')}</p>
        )}
        <button className="btn btn-ghost btn-xl" onClick={signUp}>{t('o_not_you')}</button>
      </main>
    );
  }

  return (
    <main className="onboard">
      <div className="onboard-head center-head">
        <Logo size={88} />
        <h1>{t('o_welcome_title')}</h1>
      </div>
      <div className="auth-choices">
        <button className="auth-card auth-new" onClick={signUp}>
          <span className="auth-icon" aria-hidden="true">🌱</span>
          <span className="auth-small">{t('o_new')}</span>
          <span className="auth-big">{t('o_signup')}</span>
        </button>
        <button className="auth-card auth-back" onClick={() => setMode('login')}>
          <span className="auth-icon" aria-hidden="true">👋</span>
          <span className="auth-small">{t('o_have')}</span>
          <span className="auth-big">{t('o_login')}</span>
          {real.length > 0 && <span className="auth-count">{real.length}</span>}
        </button>
      </div>
      <div className="auth-foot">
        <button className="btn-link" onClick={demo} disabled={busy}>{busy ? '…' : t('o_demo')}</button>
        <button className="btn-link" onClick={changeLang}>🌐 {t('o_change_lang')}</button>
      </div>
      <p className="onboard-note small">{t('o_device_note')}</p>
    </main>
  );
}
