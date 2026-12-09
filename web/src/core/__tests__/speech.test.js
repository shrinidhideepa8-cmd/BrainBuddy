import { describe, expect, it } from 'vitest';
import { pickVoice } from '../../lib/speech.js';

const V = (name, lang, localService = true) => ({ name, lang, localService });

describe('choosing a voice', () => {
  it('prefers a natural online voice in the right language', () => {
    const voices = [V('Microsoft Heera - English (India)', 'en-IN'), V('Microsoft Valluvar - Tamil', 'ta-IN'), V('Microsoft Pallavi Online (Natural) - Tamil (India)', 'ta-IN', false)];
    expect(pickVoice(voices, 'ta').name).toMatch(/Pallavi/);
  });
  it('understands Android-style language tags', () => {
    expect(pickVoice([V('Tamil', 'ta_IN')], 'ta')).not.toBeNull();
  });
  it('accepts the same language from another region', () => {
    expect(pickVoice([V('Tamil (Sri Lanka)', 'ta-LK')], 'ta').lang).toBe('ta-LK');
  });
  it('never offers an English voice for Tamil', () => {
    expect(pickVoice([V('Microsoft Zira', 'en-US'), V('Microsoft Heera', 'en-IN')], 'ta')).toBeNull();
  });
});
