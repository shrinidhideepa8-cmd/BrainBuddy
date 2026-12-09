# Languages

BrainBuddy is available in English, Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Malayalam, Odia and Punjabi. These are the 12 most widely spoken languages of India, covering the large majority of people.

The language is chosen on the second screen, and from then on everything is in that language: log in and sign up, the patient screens and the carer dashboard. The one exception is the technical "How it works" page, which stays in English.

- **Where the strings live:**
  - patient phrases (about 50 per language) in `web/src/lib/i18n.js`;
  - onboarding and dashboard phrases (about 120 per language) in `web/src/lib/i18n-extra/<code>.js`.
- **Tests:** `src/core/__tests__/i18n.test.js` fails if any language is missing a phrase or drops a `{placeholder}`.
- **Translation status:** written for this project and not yet reviewed by native speakers. Before real use, please have each language checked, especially the polite forms of address for older people.
- **Adding a language:**
  1. Add an entry to `LANGS` with its speech tag (for example `as-IN` for Assamese) and its Noto font.
  2. Add a block of patient strings and an `i18n-extra/<code>.js` file. Any missing phrase falls back to English, but the test will flag it.
- **Dates and numbers:** the browser formats these for each language (`Intl`). Urdu uses right-to-left layout and Eastern Arabic digits.
- **Speech:** BrainBuddy has no voices of its own; it uses the ones the browser or device provides (`web/src/lib/speech.js`).
  - **Windows:** Chrome usually has English voices only. Microsoft Edge adds free online "Natural" voices for most Indian languages.
  - **Android:** Settings, then Text-to-speech, then Google, then install the language.
  - **Choosing a voice:** BrainBuddy prefers natural online voices and understands Android-style tags such as `ta_IN`.
  - **No voice available:** it never reads one language with another language's voice. The speaker button is hidden, and the carer's Settings explains how to add the voice.
- **Content entered by the carer** (names, plan items, questions) is shown exactly as typed, so it can be written in any language.
