// Experiment C: does the decline alert catch lasting decline early, without
// crying wolf over bad days and bad weeks? H is calibrated on one simulated
// group and measured once on a different one.
import { levelScale, newSkill, nextLevel, update, chance, dayScore, SKILLS } from '../web/src/core/ability.js';
import { detect, naiveDetect } from '../web/src/core/trend.js';
import { mean, pct, rng } from '../web/src/core/rng.js';

const LEVELS = levelScale(10);

export function cohort({ users = 600, days = 180, declineShare = 0.35, seed = 1 } = {}) {
  const r = rng(seed), out = [];
  for (let u = 0; u < users; u++) {
    const base = SKILLS.map(() => r.normal(-0.5, 0.9));
    const declines = r.u() < declineShare;
    const onset = declines ? 30 + r.int(90) : null;
    const slope = declines ? -(0.008 + r.u() * 0.012) : 0; // 0.24 to 0.6 logits a month
    const skills = SKILLS.map(() => newSkill(0));
    const cur = SKILLS.map(() => null);
    let ill = 0;
    const daysOut = [];
    for (let d = 0; d < days; d++) {
      if (ill > 0) ill--; else if (d % 7 === 0 && r.u() < 0.05) ill = 3 + r.int(5); // a bad week: a cold, poor sleep
      if (r.u() > 0.7) continue; // plays on about 70% of days
      const shift = r.normal(0, 0.3) + (ill ? -0.6 : 0) + (declines && d >= onset ? slope * (d - onset) : 0);
      const today = [];
      SKILLS.forEach((_, s) => {
        const rounds = [];
        for (let i = 0; i < 12; i++) {
          cur[s] = nextLevel(skills[s], LEVELS, cur[s]);
          const ok = r.u() < chance(base[s] + shift - 0.01 * i, LEVELS[cur[s]]);
          skills[s] = update(skills[s], LEVELS[cur[s]], ok);
          rounds.push({ d: LEVELS[cur[s]], ok: ok ? 1 : 0 });
        }
        today.push(dayScore(rounds));
      });
      daysOut.push({ day: d, score: mean(today) });
    }
    out.push({ declines, onset, days: daysOut });
  }
  return out;
}

function evaluate(group, h, k) {
  const stable = group.filter((g) => !g.declines), dec = group.filter((g) => g.declines);
  const falseStable = stable.filter((g) => detect(g.days, { h, k }).alert !== null).length / stable.length;
  const early = dec.filter((g) => { const a = detect(g.days, { h, k }).alert; return a !== null && a < g.onset; }).length;
  const hits = dec.map((g) => { const a = detect(g.days, { h, k }).alert; return a !== null && a >= g.onset ? a - g.onset : null; });
  const caught = hits.filter((x) => x !== null);
  return { false_alert_stable: +falseStable.toFixed(3), caught: +(caught.length / dec.length).toFixed(3),
           median_days_to_alert: caught.length ? pct(caught, 0.5) : null, alerted_before_onset: +(early / dec.length).toFixed(3) };
}

function evaluateNaive(group) {
  const stable = group.filter((g) => !g.declines), dec = group.filter((g) => g.declines);
  const falseStable = stable.filter((g) => naiveDetect(g.days) !== null).length / stable.length;
  const hits = dec.map((g) => { const a = naiveDetect(g.days); return a !== null && a >= g.onset ? a - g.onset : null; }).filter((x) => x !== null);
  const early = dec.filter((g) => { const a = naiveDetect(g.days); return a !== null && a < g.onset; }).length;
  return { false_alert_stable: +falseStable.toFixed(3), caught: +(hits.length / dec.length).toFixed(3),
           median_days_to_alert: hits.length ? pct(hits, 0.5) : null, alerted_before_onset: +(early / dec.length).toFixed(3) };
}

export function run() {
  // calibrate on one group: among settings that alert at most 10% of stable
  // players within 6 months, take the one that catches the most decliners
  const cal = cohort({ seed: 101 });
  let best = null;
  for (const k of [0.25, 0.5, 0.75, 1.0, 1.25]) {
    for (const h of [2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 30]) {
      const e = evaluate(cal, h, k);
      if (e.false_alert_stable <= 0.10 && (!best || e.caught > best.e.caught || (e.caught === best.e.caught && e.median_days_to_alert < best.e.median_days_to_alert))) best = { k, h, e };
    }
  }
  const test = cohort({ seed: 202 });
  return { chosen_k: best.k, chosen_h: best.h, calibration: best.e,
           test: { cusum: evaluate(test, best.h, best.k), naive_week_on_week: evaluateNaive(test) },
           users: test.length, days: 180, decline_share: 0.35 };
}
