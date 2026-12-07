// "Try with sample data": a made-up person, family and 120 days of simulated play,
// generated with the same algorithms the app uses. A slow decline starts on day 60
// so the caregiver dashboard has something to show.
import { chance, levelScale, newSkill, nextLevel, update, SKILLS } from '../core/ability.js';
import { answer, learn, newFact } from '../core/spaced.js';
import { rng } from '../core/rng.js';
import { avatar } from './avatar.js';
import { addDays, dayKey } from './dates.js';
import { clearPhotos, putPhoto } from './db.js';

const LEVELS = levelScale(10);
const GAMES = { memory: 'pairs', attention: 'findit', language: 'belongs', sequence: 'sequence', recognition: 'whois' };

export async function demoState(language = 'en') {
  await clearPhotos();
  const people = [
    { id: 'p1', name: 'Priya', relation: 'Daughter', look: { seed: 2, hair: 'long', bindi: true } },
    { id: 'p2', name: 'Ravi', relation: 'Son', look: { seed: 5, hair: 'short' } },
    { id: 'p3', name: 'Mohan', relation: 'Husband', look: { seed: 3, hair: 'bald', grey: true, glasses: true } },
    { id: 'p4', name: 'Anu', relation: 'Granddaughter', look: { seed: 8, hair: 'bun' } },
    { id: 'p5', name: 'Lakshmi', relation: 'Sister', look: { seed: 6, hair: 'bun', grey: true, bindi: true } },
  ];
  for (const p of people) await putPhoto(p.id, avatar(p.look));

  const r = rng(7);
  const today = dayKey();
  const start = addDays(today, -120);
  const skills = Object.fromEntries(SKILLS.map((s) => [s, newSkill(0)]));
  const base = { memory: -0.6, attention: 0.2, language: 0.4, sequence: -0.3, recognition: 0.5 };
  const levels = {}, cur = {}, days = {}, sessions = [];
  for (let d = 0; d < 120; d++) {
    if (r.u() > 0.75) continue;
    const day = addDays(start, d);
    const shift = r.normal(0, 0.3) + (d >= 60 ? -0.022 * (d - 60) : 0);
    days[day] = {};
    for (const s of SKILLS) {
      const rounds = [];
      let wins = 0;
      for (let i = 0; i < 10; i++) {
        cur[s] = nextLevel(skills[s], LEVELS, cur[s] ?? null);
        const ok = r.u() < chance(base[s] + shift - 0.01 * i, LEVELS[cur[s]]);
        const at = new Date(day + 'T10:00:00').getTime() + i * 40000;
        skills[s] = update(skills[s], LEVELS[cur[s]], ok, at);
        rounds.push({ d: +LEVELS[cur[s]].toFixed(3), ok: ok ? 1 : 0 });
        wins += ok;
      }
      days[day][s] = rounds;
      levels[GAMES[s]] = cur[s];
      sessions.push({ at: new Date(day + 'T10:00:00').getTime(), game: GAMES[s], rounds: 10, wins, seconds: 180 + r.int(240) });
    }
  }

  const now = Date.now(), DAY = 864e5;
  const facts = [
    { q: "What is your daughter's name?", a: 'Priya', wrong: ['Meena', 'Kavya'], person: 'p1', rungs: 6 },
    { q: 'Who is your son?', a: 'Ravi', wrong: ['Suresh', 'Arjun'], person: 'p2', rungs: 4 },
    { q: 'Where do you live?', a: 'Jayanagar, Bengaluru', wrong: ['Mysuru', 'Chennai'], rungs: 5 },
    { q: 'When do you take your blood pressure tablet?', a: 'After breakfast', wrong: ['Before bed', 'At lunch'], rungs: 2 },
    { q: "What is your doctor's name?", a: 'Dr. Mehta', wrong: ['Dr. Rao', 'Dr. Iyer'], rungs: 0 },
  ].map((f, i) => {
    let x = learn(newFact({ id: 'f' + i, question: f.q, answer: f.a, wrong: f.wrong, person: f.person || null }, now - 20 * DAY), now - 20 * DAY);
    for (let k = 0; k < f.rungs; k++) x = answer(x, true, now - (20 - k * 3) * DAY);
    return { ...x, due: Math.min(x.due, now + (i % 2 ? 0 : 3600e3)) };
  });

  const reminders = [
    { id: 'r1', time: '08:00', label: 'Blood pressure tablet after breakfast', icon: '💊' },
    { id: 'r2', time: '13:00', label: 'Lunch with Ravi', icon: '🍛' },
    { id: 'r3', time: '16:30', label: 'Evening walk in the park', icon: '🚶' },
    { id: 'r4', time: '21:00', label: 'Night tablet and glass of water', icon: '🌙' },
  ];
  const doneLog = {};
  Object.keys(days).forEach((d) => { doneLog[d] = reminders.filter(() => r.u() < 0.85).map((x) => x.id); });

  return {
    version: 1,
    profile: { name: 'Kamala', language, voice: true, rate: 0.9, carerName: 'Ravi', pinHash: null },
    skills, levels, days, sessions, facts, reminders, doneLog,
    people: people.map(({ look, ...p }) => ({ ...p, photo: p.id })),
    demo: true,
  };
}
