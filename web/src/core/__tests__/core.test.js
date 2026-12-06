import { describe, expect, it } from 'vitest';
import { chance, dayScore, levelScale, newSkill, nextLevel, update, TARGET } from '../ability.js';
import { answer, due, format, learn, mastery, newFact, LADDER_MIN } from '../spaced.js';
import { detect, naiveDetect } from '../trend.js';

const MIN = 60_000;
const LEVELS = levelScale(10);

describe('adaptive difficulty', () => {
  it('aims for about 75% success', () => {
    const s = { ...newSkill(1.2) };
    const lv = nextLevel(s, LEVELS);
    expect(Math.abs(chance(s.theta, LEVELS[lv]) - TARGET)).toBeLessThan(0.12);
  });
  it('learns a player\'s ability from results', () => {
    let s = newSkill(0);
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    let cur = null;
    for (let i = 0; i < 300; i++) {
      cur = nextLevel(s, LEVELS, cur);
      s = update(s, LEVELS[cur], rand() < chance(1.5, LEVELS[cur]));
    }
    expect(Math.abs(s.theta - 1.5)).toBeLessThan(0.6);
  });
  it('never jumps more than one level up', () => {
    const s = newSkill(3);
    expect(nextLevel(s, LEVELS, 2)).toBe(3);
  });
  it('steps down after two failures in a row', () => {
    let s = newSkill(0);
    s = update(s, 0, false); s = update(s, 0, false);
    expect(nextLevel(s, LEVELS, 5)).toBeLessThanOrEqual(4);
  });
  it('scores a single day from its own rounds', () => {
    const strong = Array.from({ length: 20 }, () => ({ d: 0, ok: 1 }));
    const weak = Array.from({ length: 20 }, () => ({ d: 0, ok: 0 }));
    expect(dayScore(strong)).toBeGreaterThan(1);
    expect(dayScore(weak)).toBeLessThan(-1);
    expect(dayScore([])).toBeNull();
  });
});

describe('spaced retrieval', () => {
  it('teaches a new fact before asking it', () => {
    const f = newFact({ id: 'a' }, 0);
    expect(due([f], 0)[0].learned).toBe(false);
    const g = learn(f, 0);
    expect(g.due).toBe(MIN);
  });
  it('climbs the ladder on success and drops two rungs on a miss', () => {
    let f = learn(newFact({ id: 'a' }, 0), 0);
    for (let i = 0; i < 4; i++) f = answer(f, true, i * MIN);
    expect(f.rung).toBe(4);
    expect(f.due).toBe(3 * MIN + LADDER_MIN[4] * MIN);
    f = answer(f, false, 10 * MIN);
    expect(f.rung).toBe(2);
    expect(f.due).toBe(11 * MIN); // asked again a minute later, with help
  });
  it('asks a just-missed fact first', () => {
    const a = { ...learn(newFact({ id: 'a' }, 0), 0), due: 0 };
    const b = answer(learn(newFact({ id: 'b' }, 0), 0), false, 5 * MIN);
    expect(due([a, b], 7 * MIN)[0].id).toBe('b');
  });
  it('gives more help lower on the ladder', () => {
    expect(format({ rung: 0, lastMiss: null })).toEqual({ choices: 2, hint: true });
    expect(format({ rung: 6, lastMiss: null }).choices).toBe(4);
    expect(mastery({ rung: LADDER_MIN.length - 1 })).toBe(1);
  });
});

describe('decline alert', () => {
  const steady = (n, noise = 0.3) => Array.from({ length: n }, (_, i) => ({ day: i, score: Math.sin(i * 1.7) * noise }));
  it('waits for enough days', () => {
    expect(detect(steady(10)).ready).toBe(false);
  });
  it('stays quiet through one bad day', () => {
    const days = steady(80);
    days[50] = { day: 50, score: -2.5 };
    expect(detect(days).alert).toBeNull();
  });
  it('alerts on a lasting decline', () => {
    const days = steady(120).map((d) => ({ ...d, score: d.score - (d.day > 40 ? 0.03 * (d.day - 40) : 0) }));
    const r = detect(days);
    expect(r.alert).not.toBeNull();
    expect(r.alert).toBeGreaterThan(40);
    expect(r.slope30).toBeLessThan(0);
  });
  it('one bad week (a cold) fools the naive rule but not the alert', () => {
    const days = steady(90).map((d) => ({ ...d, score: d.score - (d.day >= 50 && d.day < 56 ? 0.5 : 0) }));
    expect(naiveDetect(days)).not.toBeNull();
    expect(detect(days).alert).toBeNull();
  });
});
