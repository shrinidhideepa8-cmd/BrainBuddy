import { useDevice, useStore } from './store.js';
import { translate } from './i18n.js';
import { say } from './speech.js';

export function useT() {
  const profileLang = useStore((s) => s.profile?.language);
  const device = useDevice();
  const lang = profileLang || device.lang || 'en';
  const t = (k, v) => translate(lang, k, v);
  t.lang = lang;
  t.say = (text) => say(text, lang);
  return t;
}
