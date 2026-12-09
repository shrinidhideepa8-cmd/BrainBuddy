# Languages

Patient screens are available in English, Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Malayalam, Odia and Punjabi. These are the 12 most widely spoken languages of India, covering the large majority of people. The carer dashboard is in English.

- **Where the strings live:** `web/src/lib/i18n.js`, about 50 short strings per language.
- **Translation status:** written for this project and not yet reviewed by native speakers. Before real use, please have each language checked, especially the polite forms of address for older people.
- **Adding a language:**
  1. Add an entry to `LANGS` with its speech tag (for example `as-IN` for Assamese) and its Noto font.
  2. Add a block of strings; any missing key falls back to English.
- **Dates and numbers:** the browser formats these for each language (`Intl`). Urdu uses right-to-left layout and Eastern Arabic digits.
- **Speech:** uses the device's installed voices. On Android: Settings, then Text-to-speech, then install voice data for the language.
- **Content entered by the carer** (names, plan items, questions) is shown exactly as typed, so it can be written in any language.
