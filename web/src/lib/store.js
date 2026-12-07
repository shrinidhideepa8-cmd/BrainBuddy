// All of BrainBuddy's data, kept on this device (localStorage + IndexedDB for photos).
import { useSyncExternalStore } from 'react';
import { dayScore, newSkill, SKILLS, update } from '../core/ability.js';
import { answer, learn, newFact } from '../core/spaced.js';
import { dayKey } from './dates.js';
import { clearPhotos, delPhoto } from './db.js';

const KEY = 'brainbuddy:v1';
export const GAME_SKILL = { pairs: 'memory', findit: 'attention', belongs: 'language', sequence: 'sequence', whois: 'recognition' };

const blank = () => ({
  version: 1,
  profile: null,
  skills: Object.fromEntries(SKILLS.map((s) => [s, newSkill(0)])),
  levels: {},
  days: {},
  facts: [],
  people: [],
  reminders: [],
  doneLog: {},
  sessions: [],
  demo: false,
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...blank(), ...JSON.parse(raw) } : blank();
  } catch {
    return blank();
  }
}

let state = load();
const subs = new Set();
function set(next) {
  state = typeof next === 'function' ? next(state) : next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or private mode */ }
  subs.forEach((f) => f());
}
export const getState = () => state;
export const useStore = (sel = (s) => s) => sel(useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state));

const id = () => Math.random().toString(36).slice(2, 10);

export async function hashPin(pin) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('brainbuddy:' + pin));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const actions = {
  setProfile: (p) => set((s) => ({ ...s, profile: { ...(s.profile || {}), ...p } })),

  recordRound(game, levelIndex, d, ok, at = Date.now()) {
    const skill = GAME_SKILL[game];
    const day = dayKey(new Date(at));
    set((s) => {
      const days = { ...s.days };
      const today = { ...(days[day] || {}) };
      today[skill] = [...(today[skill] || []), { d: +d.toFixed(3), ok: ok ? 1 : 0 }];
      days[day] = today;
      const keys = Object.keys(days).sort();
      if (keys.length > 400) delete days[keys[0]];
      return { ...s, skills: { ...s.skills, [skill]: update(s.skills[skill], d, ok, at) }, levels: { ...s.levels, [game]: levelIndex }, days };
    });
  },

  logSession: (game, rounds, wins, seconds) =>
    set((s) => ({ ...s, sessions: [...s.sessions.slice(-499), { at: Date.now(), game, rounds, wins, seconds }] })),

  addFact: (f) => set((s) => ({ ...s, facts: [...s.facts, newFact({ id: id(), ...f })] })),
  editFact: (fid, patch) => set((s) => ({ ...s, facts: s.facts.map((f) => (f.id === fid ? { ...f, ...patch } : f)) })),
  removeFact: (fid) => set((s) => ({ ...s, facts: s.facts.filter((f) => f.id !== fid) })),
  learnFact: (fid) => set((s) => ({ ...s, facts: s.facts.map((f) => (f.id === fid ? learn(f) : f)) })),
  answerFact: (fid, ok) => set((s) => ({ ...s, facts: s.facts.map((f) => (f.id === fid ? answer(f, ok) : f)) })),

  addPerson: (p) => set((s) => ({ ...s, people: [...s.people, { id: id(), ...p }] })),
  editPerson: (pid, patch) => set((s) => ({ ...s, people: s.people.map((p) => (p.id === pid ? { ...p, ...patch } : p)) })),
  async removePerson(pid) {
    const p = state.people.find((x) => x.id === pid);
    if (p?.photo) await delPhoto(p.photo);
    set((s) => ({ ...s, people: s.people.filter((x) => x.id !== pid) }));
  },

  addReminder: (r) => set((s) => ({ ...s, reminders: [...s.reminders, { id: id(), ...r }].sort((a, b) => a.time.localeCompare(b.time)) })),
  removeReminder: (rid) => set((s) => ({ ...s, reminders: s.reminders.filter((r) => r.id !== rid) })),
  markDone(rid, day = dayKey()) {
    set((s) => ({ ...s, doneLog: { ...s.doneLog, [day]: [...new Set([...(s.doneLog[day] || []), rid])] } }));
  },

  replace: (next) => set({ ...blank(), ...next }),
  async reset() {
    await clearPhotos();
    localStorage.removeItem(KEY);
    set(blank());
  },
};

/** One score per day played: each skill's day score, averaged. */
export function dailySeries(s = state) {
  return Object.keys(s.days).sort().map((day) => {
    const per = Object.entries(s.days[day]).map(([skill, rounds]) => [skill, dayScore(rounds)]).filter(([, v]) => v !== null);
    return { day, score: per.reduce((a, [, v]) => a + v, 0) / per.length, skills: Object.fromEntries(per), rounds: Object.values(s.days[day]).reduce((a, r) => a + r.length, 0) };
  });
}

export const newId = id;
