import { useState } from 'react';
import { useStore } from '../../lib/store.js';
import { TopBar } from '../../components/ui.jsx';
import Overview from './Overview.jsx';
import { Facts, People, Plan } from './Manage.jsx';
import Settings from './Settings.jsx';
import Evidence from './Evidence.jsx';
import Report from './Report.jsx';

const TABS = [
  ['overview', 'Overview'], ['family', 'Family'], ['remember', 'To remember'], ['plan', 'Daily plan'],
  ['report', 'Report'], ['settings', 'Settings'], ['how', 'How it works'],
];

export default function Dashboard({ go }) {
  const [tab, setTab] = useState('overview');
  const p = useStore((s) => s.profile);
  const demo = useStore((s) => s.demo);
  return (
    <div className="screen carer">
      <TopBar onHome={() => go('home')} title={`Carer area: ${p.name}`} />
      {demo && <p className="demo-note">You are looking at sample data for a made-up person. Settings → Delete everything to start fresh.</p>}
      <nav className="tabs" role="tablist">
        {TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
      </nav>
      <main className="carer-main">
        {tab === 'overview' && <Overview goTab={setTab} />}
        {tab === 'family' && <People />}
        {tab === 'remember' && <Facts />}
        {tab === 'plan' && <Plan />}
        {tab === 'report' && <Report />}
        {tab === 'settings' && <Settings />}
        {tab === 'how' && <Evidence />}
      </main>
    </div>
  );
}
