/**
 * Decline-trend alert.
 *
 * Everyone has bad days. What a caregiver needs to know about is a decline
 * that lasts. Each day the player plays, we score that day on its own
 * (ability.dayScore, averaged across skills). After WARMUP_DAYS days of
 * settling in, the next BASELINE_DAYS days set a personal baseline (median and a
 * robust spread). After that a one-sided CUSUM adds up how far each day falls
 * below the baseline, minus an allowance K, and forgets good days. Only when
 * the running total passes H do we raise an alert, so one bad day never does.
 *
 * K and H were chosen on one simulated group (at most 10% of stable players
 * alerted in six months) and measured once on another; see sim/trend.js.
 * The alert says "consider a check-up", never a diagnosis.
 */

export const WARMUP_DAYS = 5;    // difficulty is still settling; ignored
export const BASELINE_DAYS = 14;
export const K = 1.0;   // chosen on a calibration group in sim/trend.js
export let H = 12;     // ditto: about 9% of stable players alerted in 6 months
export const setH = (h) => { H = h; };

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/**
 * days: [{day: 'YYYY-MM-DD' | number, score: number}] in time order, one per
 * day played. Returns the baseline, the CUSUM path and the first alert.
 */
export function detect(all, { k = K, h = H, baselineDays = BASELINE_DAYS, warmup = WARMUP_DAYS } = {}) {
  const days = all.slice(warmup);
  if (days.length < baselineDays + 3) return { ready: false, needed: baselineDays + 3 - days.length, path: [] };
  const base = days.slice(0, baselineDays).map((d) => d.score);
  const mu = median(base);
  const mad = median(base.map((x) => Math.abs(x - mu))) * 1.4826;
  const sd = Math.max(mad, 0.15);
  let s = 0, alert = null;
  const path = days.slice(baselineDays).map((d) => {
    const z = (mu - d.score) / sd;
    s = Math.max(0, s + z - k);
    if (alert === null && s > h) alert = d.day;
    return { day: d.day, score: d.score, cusum: s };
  });
  // recent slope (per 30 days) over the last 28 days played, for the caregiver's chart
  const tail = days.slice(-28);
  const xs = tail.map((_, i) => i), ys = tail.map((d) => d.score);
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length, my = ys.reduce((a, b) => a + b, 0) / ys.length;
  const slope = xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / Math.max(1e-9, xs.reduce((a, x) => a + (x - mx) ** 2, 0));
  return { ready: true, baseline: mu, spread: sd, path, alert, level: s / h, slope30: slope * 30 };
}

/** The naive rule people reach for first: this week's mean is 15% below last week's. */
export function naiveDetect(days, drop = 0.15) {
  for (let i = 14; i < days.length; i++) {
    const last = days.slice(i - 7, i).map((d) => d.score), prev = days.slice(i - 14, i - 7).map((d) => d.score);
    const a = last.reduce((x, y) => x + y, 0) / 7, b = prev.reduce((x, y) => x + y, 0) / 7;
    // scores are logits, so compare on the success-chance scale at a fixed difficulty
    const pa = 1 / (1 + Math.exp(-a)), pb = 1 / (1 + Math.exp(-b));
    if (pb > 0 && (pb - pa) / pb > drop) return days[i].day;
  }
  return null;
}
