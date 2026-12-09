import { useState } from 'react';
import { useStore } from '../../lib/store.js';
import { TopBar } from '../../components/ui.jsx';
import { useT } from '../../lib/useT.js';
import Overview from './Overview.jsx';
import { Facts, People, Plan } from './Manage.jsx';
import Settings from './Settings.jsx';
import Evidence from './Evidence.jsx';
import Report from './Report.jsx';

const TABS = ['overview', 'family', 'remember', 'plan', 'report', 'settings', 'how'];

export default function Dashboard({ go }) {
  const t = useT();
  const [tab, setTab] = useState('overview');
  const p = useStore((s) => s.profile);
  const demo = useStore((s) => s.demo);
  return (
    <div className="screen carer">
      <TopBar onHome={() => go('home')} title={t('c_area', { name: p.name })} />
      {demo && <p className="demo-note">{t('c_demo_note')}</p>}
      <nav className="tabs" role="tablist">
        {TABS.map((k) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{t(`c_tab_${k}`)}</button>)}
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
