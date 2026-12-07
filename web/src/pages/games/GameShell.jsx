import { useEffect, useRef, useState } from 'react';
import { levelScale, nextLevel } from '../../core/ability.js';
import { actions, GAME_SKILL, getState } from '../../lib/store.js';
import { useT } from '../../lib/useT.js';
import { Cheer, TopBar } from '../../components/ui.jsx';
import Pairs from './Pairs.jsx';
import FindIt from './FindIt.jsx';
import Belongs from './Belongs.jsx';
import Sequence from './Sequence.jsx';
import WhoIsThis from './WhoIsThis.jsx';

export const GAMES = {
  pairs: { C: Pairs, title: 'game_pairs', icon: '🃏' },
  findit: { C: FindIt, title: 'game_findit', icon: '🔍' },
  belongs: { C: Belongs, title: 'game_belongs', icon: '🧺' },
  sequence: { C: Sequence, title: 'game_sequence', icon: '🎵' },
  whois: { C: WhoIsThis, title: 'game_whois', icon: '👪' },
};
const LEVELS = levelScale(10);
const ROUNDS = 6;

export default function GameShell({ game, queue = [], go }) {
  const t = useT();
  const { C, title } = GAMES[game];
  const pickLevel = () => nextLevel(getState().skills[GAME_SKILL[game]], LEVELS, getState().levels[game] ?? null);
  const [level, setLevel] = useState(pickLevel);
  const [round, setRound] = useState(0);
  const [wins, setWins] = useState(0);
  const [cheer, setCheer] = useState(null);
  const [over, setOver] = useState(false);
  const started = useRef(Date.now());

  useEffect(() => { t.say(t(title)); }, [game]); // eslint-disable-line

  const result = (ok) => {
    actions.recordRound(game, level, LEVELS[level], ok);
    const msg = ok ? t(Math.random() < 0.5 ? 'well_done' : 'lovely') : t('try_another');
    setCheer({ text: msg, kind: ok ? 'good' : 'soft' });
    t.say(msg);
    setWins((w) => w + (ok ? 1 : 0));
    setTimeout(() => {
      setCheer(null);
      if (round + 1 >= ROUNDS) {
        actions.logSession(game, ROUNDS, wins + (ok ? 1 : 0), Math.round((Date.now() - started.current) / 1000));
        setOver(true);
        t.say(t('finished'));
      } else {
        setLevel(pickLevel());
        setRound((r) => r + 1);
      }
    }, 1500);
  };

  const nextGame = queue[0];
  return (
    <div className="screen">
      <TopBar onHome={() => go('home')} title={t(title)} right={!over && <span className="round-dots" aria-label={`${round + 1} / ${ROUNDS}`}>{Array.from({ length: ROUNDS }, (_, i) => <i key={i} className={i < round ? 'done' : i === round ? 'now' : ''} />)}</span>} />
      <main className="game">
        {over ? (
          <div className="game-over">
            <p className="big-word">{t('finished')}</p>
            <div className="row">
              {nextGame ? (
                <button className="btn btn-primary btn-xl" onClick={() => go('play', { game: nextGame, queue: queue.slice(1) })}>{t('next')}: {t(GAMES[nextGame].title)}</button>
              ) : (
                <button className="btn btn-primary btn-xl" onClick={() => go('play', { game })}>{t('play_again')}</button>
              )}
              <button className="btn btn-ghost btn-xl" onClick={() => go('home')}>{t('home')}</button>
            </div>
          </div>
        ) : (
          <C key={round} level={level} onResult={result} t={t} />
        )}
        {cheer && <Cheer {...cheer} />}
      </main>
    </div>
  );
}
