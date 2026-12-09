import { useMemo, useState } from 'react';
import { due, format } from '../core/spaced.js';
import { actions, getState, useStore } from '../lib/store.js';
import { useT } from '../lib/useT.js';
import { shuffle } from '../lib/content.js';
import { Cheer, Photo, Speak, TopBar } from '../components/ui.jsx';

const PER_SESSION = 6;

export default function Remember({ go }) {
  const t = useT();
  const people = useStore((s) => s.people);
  const [count, setCount] = useState(0);
  const [stage, setStage] = useState('ask'); // ask | reveal
  const [cheer, setCheer] = useState(null);
  const [tick, setTick] = useState(0);
  const f = useMemo(() => (count < PER_SESSION ? due(getState().facts, Date.now())[0] : null), [count, tick]); // eslint-disable-line

  const person = f?.person ? people.find((p) => p.id === f.person) : null;
  const fm = f ? format(f) : null;
  const options = useMemo(() => {
    if (!f) return [];
    // the carer's own wrong answers first; other facts' answers only to fill up
    const own = shuffle((f.wrong || []).filter((a) => a && a !== f.answer));
    const others = shuffle(getState().facts.filter((x) => x.id !== f.id).map((x) => x.answer).filter((a) => a && a !== f.answer && !own.includes(a)));
    return shuffle([f.answer, ...[...own, ...others].slice(0, Math.max(0, fm.choices - 1))]);
  }, [f?.id, f?.rung]); // eslint-disable-line

  if (!f) {
    return (
      <div className="screen">
        <TopBar onHome={() => go('home')} title={t('remember')} />
        <main className="remember"><p className="big-word">{t(getState().facts.length ? 'nothing_due' : 'no_facts')}</p>
          <button className="btn btn-primary btn-xl" onClick={() => go('home')}>{t('home')}</button></main>
      </div>
    );
  }

  const next = () => { setStage('ask'); setCount((c) => c + 1); setTick((x) => x + 1); };
  const choose = (a) => {
    const ok = a === f.answer;
    actions.answerFact(f.id, ok);
    if (ok) {
      const m = t('well_done');
      setCheer({ text: m, kind: 'good' });
      t.say(m);
      setTimeout(() => { setCheer(null); next(); }, 1400);
    } else {
      setStage('reveal');
      t.say(`${t('almost')} ${f.answer}`);
    }
  };

  return (
    <div className="screen">
      <TopBar onHome={() => go('home')} title={t('remember')} />
      <main className="remember">
        {person && <Photo id={person.photo} alt={person.name} className="photo-quiz" />}
        {!f.learned ? (
          <div className="learn">
            <p className="muted">{t('learn_this')}</p>
            <p className="question">{f.question}</p>
            <p className="answer-big">{f.answer}</p>
            <Speak text={`${f.question} ${f.answer}`} />
            <button className="btn btn-primary btn-xl" onClick={() => { actions.learnFact(f.id); next(); }}>{t('ill_remember')}</button>
          </div>
        ) : stage === 'reveal' ? (
          <div className="learn">
            <p className="question">{f.question}</p>
            <p className="muted">{t('almost')}</p>
            <p className="answer-big">{f.answer}</p>
            <button className="btn btn-primary btn-xl" onClick={next}>{t('ill_remember')}</button>
          </div>
        ) : (
          <div className="ask">
            <p className="question">{f.question}</p>
            <Speak text={f.question} />
            {fm.hint && <p className="hint">{t('starts_with')} “{[...f.answer][0]}…”</p>}
            <div className={`choices-text choices-${options.length}`}>
              {options.map((a) => <button key={a} className="btn btn-choice" onClick={() => choose(a)}>{a}</button>)}
            </div>
          </div>
        )}
        {cheer && <Cheer {...cheer} />}
      </main>
    </div>
  );
}
