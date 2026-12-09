import { useStore } from '../lib/store.js';
import { useT } from '../lib/useT.js';
import { TopBar } from '../components/ui.jsx';
import { GAMES } from './games/GameShell.jsx';

// today's three games rotate by day so every skill gets regular practice
const ORDER = ['pairs', 'findit', 'belongs', 'sequence', 'whois'];
export function todaysGames(hasFamily) {
  const list = ORDER.filter((g) => g !== 'whois' || hasFamily);
  const start = Math.floor(Date.now() / 864e5) % list.length;
  return [0, 1, 2].map((i) => list[(start + i) % list.length]);
}

export default function Games({ go }) {
  const t = useT();
  const hasFamily = useStore((s) => s.people.length >= 2);
  const today = todaysGames(hasFamily);
  return (
    <div className="screen">
      <TopBar onHome={() => go('home')} title={t('choose_game')} />
      <main className="games">
        <button className="big big-play wide" onClick={() => go('play', { game: today[0], queue: today.slice(1) })}>
          <span className="big-icon" aria-hidden="true">{today.map((g) => GAMES[g].icon).join(' ')}</span>
          {t('play_today')}
        </button>
        <div className="game-tiles">
          {Object.entries(GAMES).map(([k, g]) => (
            <button key={k} className="game-tile" onClick={() => go('play', { game: k })} disabled={k === 'whois' && !hasFamily}>
              <span className="game-icon" aria-hidden="true">{g.icon}</span>
              <span>{t(g.title)}</span>
              {k === 'whois' && !hasFamily && <span className="tile-note">{t('need_family')}</span>}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
