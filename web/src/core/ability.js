/**
 * Adaptive difficulty.
 *
 * Each skill (memory, attention, language, sequencing, recognition) has an
 * ability estimate `theta` on a logistic scale. A round at difficulty `d`
 * succeeds with probability  p = 1 / (1 + e^-(theta - d)).
 *
 * After every round the estimate moves towards the result (an Elo-style
 * update whose step shrinks as evidence builds up). The next round's level
 * is the one whose predicted success is closest to TARGET (75%): hard enough
 * to be engaging, easy enough to stay encouraging.
 *
 * A frustration guard steps down an extra level after two failures in a row,
 * because repeated failure is the fastest way to lose an older player.
 */

export const TARGET = 0.75;
export const SKILLS = ['memory', 'attention', 'language', 'sequence', 'recognition'];
const LOGIT_TARGET = Math.log(TARGET / (1 - TARGET)); // ≈ 1.10

export const chance = (theta, d) => 1 / (1 + Math.exp(-(theta - d)));

export function newSkill(theta = 0) {
  return { theta, rounds: 0, streakFail: 0, history: [] };
}

export function step(rounds) {
  return Math.max(0.12, 0.6 / Math.sqrt(1 + rounds / 8));
}

/** Record one round. `d` = difficulty played, `ok` = success. Returns a new skill state. */
export function update(skill, d, ok, at = Date.now()) {
  const p = chance(skill.theta, d);
  const theta = skill.theta + step(skill.rounds) * ((ok ? 1 : 0) - p);
  return {
    theta,
    rounds: skill.rounds + 1,
    streakFail: ok ? 0 : skill.streakFail + 1,
    history: [...skill.history.slice(-499), { at, d, ok: ok ? 1 : 0, theta }],
  };
}

/**
 * Pick the next level. `levels` = difficulty values of a game's levels, easiest
 * first. `current` = index of the last level played (or null).
 */
export function nextLevel(skill, levels, current = null) {
  const want = skill.theta - LOGIT_TARGET;
  let best = 0;
  levels.forEach((d, i) => {
    if (Math.abs(d - want) < Math.abs(levels[best] - want)) best = i;
  });
  if (current !== null) {
    best = Math.max(current - 2, Math.min(current + 1, best)); // no big jumps up
    if (skill.streakFail >= 2) best = Math.min(best, current - 1); // frustration guard
  }
  return Math.max(0, Math.min(levels.length - 1, best));
}

/** Evenly spaced difficulty values for a game with n levels. */
export const levelScale = (n, lo = -3, hi = 3) => Array.from({ length: n }, (_, i) => lo + ((hi - lo) * i) / (n - 1));

/**
 * One day's ability from that day's rounds alone (maximum a posteriori, a
 * mild prior around the difficulties played). Days are then independent,
 * which the decline alert needs: the running estimate above smooths over
 * days and would make one slow drift look like many signals.
 */
export function dayScore(rounds, priorSd = 1.5) {
  if (!rounds.length) return null;
  const m0 = rounds.reduce((a, r) => a + r.d, 0) / rounds.length;
  let t = m0;
  for (let it = 0; it < 25; it++) {
    let g = -(t - m0) / priorSd ** 2, hss = -1 / priorSd ** 2;
    for (const r of rounds) {
      const p = chance(t, r.d);
      g += r.ok - p;
      hss -= p * (1 - p);
    }
    const nt = t - g / hss;
    if (Math.abs(nt - t) < 1e-6) { t = nt; break; }
    t = nt;
  }
  return t;
}
