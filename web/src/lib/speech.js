// Reads text aloud with the device's own voices (no internet needed on most tablets).
import { LANGS } from './i18n.js';

let enabled = true, rate = 0.9;
export const configure = (opts) => { if ('enabled' in opts) enabled = opts.enabled; if (opts.rate) rate = opts.rate; };

export function voiceFor(lang) {
  const tag = LANGS[lang]?.speech || 'en-IN';
  const voices = window.speechSynthesis?.getVoices?.() || [];
  return voices.find((v) => v.lang === tag) || voices.find((v) => v.lang?.startsWith(tag.slice(0, 2))) || null;
}

export function say(text, lang = 'en') {
  if (!enabled || !text || !('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGS[lang]?.speech || 'en-IN';
  const v = voiceFor(lang);
  if (v) u.voice = v;
  u.rate = rate;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export const hasVoice = (lang) => Boolean(voiceFor(lang));
