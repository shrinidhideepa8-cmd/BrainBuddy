// Experiment B: spaced retrieval with errorless help vs the same number of
// practice questions asked as a plain daily quiz.
import { answer, due, format, learn, newFact } from '../web/src/core/spaced.js';
import { mean, rng } from '../web/src/core/rng.js';

const MIN = 60_000, DAY = 1440 * MIN;

// memory: recall chance = 2^(-elapsed / halfLife). A real recall strengthens
// the memory more when it was hard (the spacing effect); a lucky guess does not.
function attempt(r, m, now, choices, hint) {
  const p = Math.pow(2, -(now - m.last) / m.h);
  const pr = hint ? p + (1 - p) * 0.5 : p;
  const recalled = r.u() < pr;
  const ok = recalled || (choices > 1 && r.u() < 1 / choices);
  if (recalled) m.h *= 1 + m.g * (1.2 - p);
  else if (!ok) m.h = Math.max(m.h * 0.85, 10 * MIN);
  m.last = now; // the answer is seen either way
  return ok;
}

function person(r) {
  return { h0: Math.exp(r.normal(Math.log(20 * MIN), 0.5)), g: 0.5 + r.u() * 1.0 };
}

export function run({ players = 200, facts = 8, days = 30, perSession = 6, seed = 21 } = {}) {
  const res = {};
  const plans = {
    'spaced retrieval + errorless (BrainBuddy)': 'brainbuddy',
    'same ladder, free recall only': 'free',
    'daily quiz, same number of questions': 'quiz',
  };
  let budget = [];
  for (const [label, kind] of Object.entries(plans)) {
    const r = rng(seed);
    const recall = [], success = [], wrongPerDay = [];
    for (let p = 0; p < players; p++) {
      const who = person(r);
      const mem = Array.from({ length: facts }, () => ({ h: who.h0, g: who.g, last: 0 }));
      let fs = mem.map((_, i) => newFact({ id: i }, 0));
      let asked = 0, ok = 0, wrong = 0, rr = 0;
      for (let d = 0; d < days; d++) {
        for (const hour of [9, 18]) {
          const now = d * DAY + hour * 60 * MIN;
          if (kind === 'quiz') {
            if (d === 0 && hour === 9) mem.forEach((m) => { m.last = now; }); // all facts taught on day one
            const n = budget[p] ? Math.round(budget[p] / (days * 2)) : perSession;
            for (let i = 0; i < n; i++) {
              const j = rr++ % facts;
              const good = attempt(r, mem[j], now + i * MIN, 4, false);
              asked++; ok += good; wrong += !good;
            }
            continue;
          }
          // a session: keep asking whatever is due (a missed fact comes back a minute later)
          let t = now;
          for (let i = 0; i < perSession; i++) {
            const list = due(fs, t);
            if (!list.length) break;
            const f = list[0];
            if (!f.learned) { // shown with its answer, asked a minute later
              mem[f.id].last = t; fs = fs.map((x) => (x.id === f.id ? learn(x, t) : x)); t += MIN; continue;
            }
            const fm = kind === 'free' ? { choices: 1, hint: false } : format(f);
            const good = attempt(r, mem[f.id], t, fm.choices, fm.hint);
            fs = fs.map((x) => (x.id === f.id ? answer(x, good, t) : x));
            asked++; ok += good; wrong += !good; t += MIN;
          }
        }
      }
      if (kind === 'brainbuddy') budget[p] = asked;
      const test = days * DAY + 9 * 60 * MIN; // next morning, free recall, no help
      recall.push(mean(mem.map((m) => Math.pow(2, -(test - m.last) / m.h))));
      success.push(ok / Math.max(1, asked));
      wrongPerDay.push(wrong / days);
    }
    res[label] = { recall_next_day: +mean(recall).toFixed(3), practice_success: +mean(success).toFixed(3), wrong_answers_per_day: +mean(wrongPerDay).toFixed(2) };
  }
  return res;
}
