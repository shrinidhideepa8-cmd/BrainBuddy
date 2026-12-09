import { useEffect, useRef, useState } from 'react';
import { actions, useDevice, useStore } from './lib/store.js';
import { LANGS, loadFont } from './lib/i18n.js';
import { configure } from './lib/speech.js';
import Welcome from './pages/onboarding/Welcome.jsx';
import Language from './pages/onboarding/Language.jsx';
import Auth from './pages/onboarding/Auth.jsx';
import SignUp from './pages/onboarding/SignUp.jsx';
import Home from './pages/Home.jsx';
import Games from './pages/Games.jsx';
import GameShell from './pages/games/GameShell.jsx';
import Remember from './pages/Remember.jsx';
import Family from './pages/Family.jsx';
import Lock from './pages/carer/Lock.jsx';
import Dashboard from './pages/carer/Dashboard.jsx';

export default function App() {
  const profile = useStore((s) => s.profile);
  const [view, setView] = useState({ name: 'home' });
  const [unlocked, setUnlocked] = useState(false);
  const device = useDevice();
  const [onboard, setOnboard] = useState('welcome'); // welcome | language | auth | signup
  const lang = profile?.language || device.lang || 'en';

  useEffect(() => {
    loadFont(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = LANGS[lang]?.dir || 'ltr';
    document.documentElement.style.setProperty('--script', LANGS[lang]?.font ? `'${LANGS[lang].font}'` : 'var(--latin)');
    configure({ enabled: profile?.voice !== false, rate: profile?.rate || 0.9 });
  }, [lang, profile?.voice, profile?.rate]);

  // the browser/Android back button returns to the home screen instead of leaving the app
  // after logging out, go straight to the log-in choice in the same language
  const had = useRef(Boolean(profile));
  useEffect(() => {
    if (had.current && !profile) { setOnboard('auth'); setView({ name: 'home' }); setUnlocked(false); }
    had.current = Boolean(profile);
  }, [profile]);

  useEffect(() => {
    const onPop = () => setView({ name: 'home' });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const go = (name, params = {}) => {
    if (name !== 'carer') setUnlocked(false);
    if (name !== 'home') history.pushState({}, '');
    setView({ name, ...params });
    window.scrollTo(0, 0);
  };

  if (!profile) {
    if (onboard === 'welcome') return <Welcome next={() => setOnboard('language')} />;
    if (onboard === 'language') return <Language pick={(l) => { loadFont(l); actions.setLanguage(l); setOnboard('auth'); }} />;
    if (onboard === 'signup') return <SignUp back={() => setOnboard('auth')} />;
    return <Auth signUp={() => setOnboard('signup')} changeLang={() => setOnboard('language')} />;
  }
  switch (view.name) {
    case 'games': return <Games go={go} />;
    case 'play': return <GameShell key={view.game + (view.queue || []).join()} game={view.game} queue={view.queue} go={go} />;
    case 'remember': return <Remember go={go} />;
    case 'family': return <Family go={go} />;
    case 'carer': return unlocked ? <Dashboard go={go} /> : <Lock go={go} onOpen={() => setUnlocked(true)} />;
    default: return <Home go={go} />;
  }
}
