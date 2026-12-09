import { LANGS, loadFont } from '../../lib/i18n.js';
import { useDevice } from '../../lib/store.js';
import { Logo } from '../../components/ui.jsx';

// English names under each language, so a helper who doesn't read the script can still find it
const EN = { en: 'English', hi: 'Hindi', bn: 'Bengali', te: 'Telugu', mr: 'Marathi', ta: 'Tamil', ur: 'Urdu', gu: 'Gujarati', kn: 'Kannada', ml: 'Malayalam', or: 'Odia', pa: 'Punjabi' };

export default function Language({ pick }) {
  const { lang } = useDevice();
  Object.keys(LANGS).forEach(loadFont);
  return (
    <main className="onboard">
      <div className="onboard-head">
        <Logo size={56} />
        <h1><span aria-hidden="true">🌐</span> Choose your language</h1>
      </div>
      <div className="lang-choose">
        {Object.entries(LANGS).map(([k, v]) => (
          <button key={k} lang={k} className={`lang-card ${lang === k ? 'on' : ''}`} onClick={() => pick(k)}>
            <span className="lang-native" style={{ fontFamily: v.font ? `'${v.font}', var(--body)` : undefined }}>{v.name}</span>
            {k !== 'en' && <span className="lang-en">{EN[k]}</span>}
          </button>
        ))}
      </div>
    </main>
  );
}
