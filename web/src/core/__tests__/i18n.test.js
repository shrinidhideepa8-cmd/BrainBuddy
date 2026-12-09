import { describe, expect, it } from 'vitest';
import { KEYS, LANGS, STRINGS, translate } from '../../lib/i18n.js';

describe('translations', () => {
  it('every language has every phrase', () => {
    for (const lang of Object.keys(LANGS)) {
      const missing = KEYS.filter((k) => !STRINGS[lang][k]);
      expect(missing, `${lang} is missing ${missing.join(', ')}`).toEqual([]);
    }
  });
  it('keeps every {placeholder} the English text has', () => {
    for (const lang of Object.keys(LANGS)) {
      for (const k of KEYS) {
        const want = [...new Set(STRINGS.en[k].match(/\{\w+\}/g) || [])].sort().join();
        const got = [...new Set(STRINGS[lang][k].match(/\{\w+\}/g) || [])].sort().join();
        expect(got, `${lang}.${k}`).toBe(want);
      }
    }
  });
  it('fills placeholders', () => {
    expect(translate('hi', 'o_step', { n: 1, total: 4 })).toBe('चरण 1 / 4');
  });
});
