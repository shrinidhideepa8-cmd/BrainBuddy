// Reads text aloud with the voices the device or browser provides. BrainBuddy has
// no voices of its own: Microsoft Edge adds free online voices for most Indian
// languages, Android has them through Google's speech services, and many
// Windows computers otherwise have English only.
import { useEffect, useState } from 'react';
import { LANGS } from './i18n.js';

let enabled = true, rate = 0.9;
export const configure = (opts) => { if ('enabled' in opts) enabled = opts.enabled; if (opts.rate) rate = opts.rate; };

const norm = (tag) => String(tag || '').replace('_', '-').toLowerCase();

/**
 * Best voice for a language from a list of voices: an exact region match
 * (ta-IN) first, then any voice of the language (ta-LK). Among those, the
 * natural-sounding online voices (Edge "Online (Natural)", Google) win.
 */
export function pickVoice(voices, lang) {
  const tag = norm(LANGS[lang]?.speech || 'en-IN');
  const base = tag.split('-')[0];
  const quality = (v) => (/natural|neural/i.test(v.name) ? 3 : /online|google/i.test(v.name) ? 2 : v.localService === false ? 1 : 0);
  const pool = voices.filter((v) => norm(v.lang) === tag);
  const fallback = pool.length ? pool : voices.filter((v) => norm(v.lang).split('-')[0] === base);
  return [...fallback].sort((a, b) => quality(b) - quality(a))[0] || null;
}

const allVoices = () => (typeof window !== 'undefined' && window.speechSynthesis?.getVoices?.()) || [];
export const voiceFor = (lang) => pickVoice(allVoices(), lang);
export const hasVoice = (lang) => Boolean(voiceFor(lang));

/** Re-renders when the browser finishes loading its voices (they arrive late). */
export function useVoices() {
  const [voices, setVoices] = useState(allVoices);
  useEffect(() => {
    const s = window.speechSynthesis;
    if (!s) return undefined;
    const on = () => setVoices(allVoices());
    s.addEventListener?.('voiceschanged', on);
    const timer = setTimeout(on, 1200); // some browsers never fire the event
    return () => { s.removeEventListener?.('voiceschanged', on); clearTimeout(timer); };
  }, []);
  return voices;
}

export function say(text, lang = 'en') {
  if (!enabled || !text || !('speechSynthesis' in window)) return;
  const v = voiceFor(lang);
  if (!v) return; // never read one language with another language's voice
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v;
  u.lang = v.lang;
  u.rate = rate;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
