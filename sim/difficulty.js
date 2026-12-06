// Experiment A: does adaptive difficulty keep older players near 75% success
// without strings of failures, compared with the usual alternatives?
import { chance, levelScale, newSkill, nextLevel, update, TARGET } from '../web/src/core/ability.js';
import { mean, rng } from '../web/src/core/rng.js';

const LEVELS = levelScale(10);

const policies = {
  fixed: () => ({ pick: () => 4, after() {} }),
  'staircase 1-up 1-down': () => {
    let lv = 4;
    return { pick: () => lv, after(ok) { lv = Math.max(0, Math.min(9, lv + (ok ? 1 : -1))); } };
  },
  'staircase 2-up 1-down': () => {
    let lv = 4, run = 0;
    return { pick: () => lv, after(ok) { if (ok) { run++; if (run === 2) { lv = Math.min(9, lv + 1); run = 0; } } else { lv = Math.max(0, lv - 1); run = 0; } } };
  },
  'adaptive, no guard': (s) => {
    let cur = null;
    return { pick: () => (cur = nextLevel({ ...s.v, streakFail: 0 }, LEVELS, cur)), after() {} };
  },
  adaptive: (s) => {
    let cur = null;
    return { pick: () => (cur = nextLevel(s.v, LEVELS, cur)), after() {} };
  },
};

export function run({ players = 300, sessions = 30, rounds = 15, seed = 11 } = {}) {
  const out = {};
  for (const [name, make] of Object.entries(policies)) {
    const r = rng(seed); // same players for every policy
    const rates = [], gaps = [], streaky = [], err = [];
    for (let p = 0; p < players; p++) {
      const theta0 = r.normal(-0.5, 1.0);
      const s = { v: newSkill(0) };
      const pol = make(s);
      for (let k = 0; k < sessions; k++) {
        const today = theta0 + r.normal(0, 0.35);
        let wins = 0, fails = 0, streak = false;
        for (let i = 0; i < rounds; i++) {
          const lv = pol.pick();
          const ok = r.u() < chance(today - 0.01 * i, LEVELS[lv]);
          s.v = update(s.v, LEVELS[lv], ok);
          pol.after(ok);
          if (ok) { wins++; fails = 0; } else if (++fails >= 3) streak = true;
        }
        rates.push(wins / rounds); gaps.push(Math.abs(wins / rounds - TARGET)); streaky.push(streak ? 1 : 0);
      }
      err.push(Math.abs(s.v.theta - theta0));
    }
    out[name] = {
      success: +mean(rates).toFixed(3),
      off_target: +mean(gaps).toFixed(3),
      sessions_with_3_fails: +mean(streaky).toFixed(3),
      ability_error: +mean(err).toFixed(3),
    };
  }
  return out;
}
