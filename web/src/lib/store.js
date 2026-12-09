// All of BrainBuddy's data, kept on this device (localStorage + IndexedDB for photos).
// Several people can have accounts on one tablet; each account's data is stored
// under its own key, and the tablet remembers who is logged in.
import { useSyncExternalStore } from 'react';
import { dayScore, newSkill, SKILLS, update } from '../core/ability.js';
import { answer, learn, newFact } from '../core/spaced.js';
import { dayKey } from './dates.js';
import { delPhoto } from './db.js';

const ACCOUNTS = 'brainbuddy:accounts', CURRENT = 'brainbuddy:current', LANG = 'brainbuddy:lang';
const keyOf = (accountId) => `brainbuddy:v1:${accountId}`;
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

const read = (k, fallback) => { try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or private mode */ } };

let device = { accounts: read(ACCOUNTS, []), current: read(CURRENT, null), lang: read(LANG, null) };
let state = device.current ? { ...blank(), ...read(keyOf(device.current), {}) } : blank();
if (device.current && !state.profile) { device.current = null; write(CURRENT, null); }

const subs = new Set();
const notify = () => subs.forEach((f) => f());
function set(next) {
  state = typeof next === 'function' ? next(state) : next;
  if (device.current) write(keyOf(device.current), state);
  notify();
}
function setDevice(patch) {
  device = { ...device, ...patch };
  write(ACCOUNTS, device.accounts); write(CURRENT, device.current); write(LANG, device.lang);
  notify();
}
export const getState = () => state;
export const useStore = (sel = (s) => s) => sel(useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state));
export const useDevice = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => device);

const id = () => Math.random().toString(36).slice(2, 10);

export async function hashPin(pin) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('brainbuddy:' + pin));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const actions = {
  setProfile(p) {
    set((s) => ({ ...s, profile: { ...(s.profile || {}), ...p } }));
    if (p.name && device.current) setDevice({ accounts: device.accounts.map((a) => (a.id === device.current ? { ...a, name: p.name } : a)) });
  },

  /** The language picked before anyone logs in; also applied to the account. */
  setLanguage(lang) {
    setDevice({ lang });
    if (state.profile) set((s) => ({ ...s, profile: { ...s.profile, language: lang } }));
  },

  async signUp({ name, carerName, pin, language }) {
    const accountId = 'a-' + id();
    setDevice({ accounts: [...device.accounts, { id: accountId, name, created: Date.now() }], current: accountId });
    set({ ...blank(), profile: { name, carerName, language, voice: true, rate: 0.9, pinHash: await hashPin(pin) } });
  },

  logIn(accountId) {
    const saved = { ...blank(), ...read(keyOf(accountId), {}) };
    if (!saved.profile) return;
    if (device.lang) saved.profile = { ...saved.profile, language: device.lang };
    setDevice({ current: accountId });
    set(saved);
  },

  logOut() {
    if (state.profile?.language) device.lang = state.profile.language;
    setDevice({ current: null });
    state = blank();
    notify();
  },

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

  /** Replace the current account's data (restore a backup, or open the demo). */
  replace(next) {
    if (!device.current || next.demo) {
      const accountId = next.demo ? 'a-demo' : 'a-' + id();
      const others = device.accounts.filter((a) => a.id !== accountId);
      setDevice({ accounts: [...others, { id: accountId, name: next.profile.name, created: Date.now(), demo: Boolean(next.demo) }], current: accountId });
    }
    set({ ...blank(), ...next });
  },

  /** Delete the current account and its photos; other accounts are untouched. */
  async deleteAccount() {
    for (const p of state.people) if (p.photo) await delPhoto(p.photo);
    localStorage.removeItem(keyOf(device.current));
    setDevice({ accounts: device.accounts.filter((a) => a.id !== device.current), current: null });
    state = blank();
    notify();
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
