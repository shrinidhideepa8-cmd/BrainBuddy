import { useStore } from './store.js';
import { translate } from './i18n.js';
import { say } from './speech.js';

export function useT() {
  const lang = useStore((s) => s.profile?.language || 'en');
  const t = (k, v) => translate(lang, k, v);
  t.lang = lang;
  t.say = (text) => say(text, lang);
  return t;
}
