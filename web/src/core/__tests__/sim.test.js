// A small, fast version of the simulations, so a change that breaks the
// algorithms' main claims fails CI. Full runs: npm run sim.
import { describe, expect, it } from 'vitest';
import { run as difficulty } from '../../../../sim/difficulty.js';
import { run as memory } from '../../../../sim/memory.js';

describe('simulated players', () => {
  it('adaptive difficulty stays near 75% with fewer losing streaks than a fixed level', () => {
    const r = difficulty({ players: 60, sessions: 12 });
    expect(Math.abs(r.adaptive.success - 0.75)).toBeLessThan(0.06);
    expect(r.adaptive.sessions_with_3_fails).toBeLessThan(r.fixed.sessions_with_3_fails);
  });
  it('spaced retrieval with help beats the same questions as a plain quiz', () => {
    const r = memory({ players: 40, days: 12 });
    const s = r['spaced retrieval + errorless (BrainBuddy)'], q = r['daily quiz, same number of questions'];
    expect(s.recall_next_day).toBeGreaterThan(q.recall_next_day);
    expect(s.wrong_answers_per_day).toBeLessThan(q.wrong_answers_per_day);
  });
});
