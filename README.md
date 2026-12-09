# BrainBuddy

**AI-based cognitive gaming and memory assistance platform for elderly dementia patients.**

BrainBuddy is a tablet app for older adults living with dementia and the family members who look after them. The person gets gentle memory games, practice for the facts that matter most to them, and a simple "today" screen. Their carer gets a dashboard that notices a lasting decline without raising an alarm over one bad day.

**Live app:** _link added after deploy_. Open it, choose a language, then tap **Just looking? Try a demo** to see a made-up person, Kamala, with four months of history.

> BrainBuddy is a memory-support and wellbeing tool, not a medical device. It does not diagnose or treat dementia. All data stays on the device.

## What it does

**Getting started**
1. A welcome screen with the BrainBuddy logo.
2. A language screen. Each language is shown in its own script, with the English name underneath for helpers.
3. Log in or sign up, in the chosen language. Sign-up asks one question per screen: the person's name, their carer, and a 4-digit carer PIN.

From the language screen on, everything is in that language, including the carer dashboard. Several people can have accounts on one tablet. A **Log out** button sits on the home screen next to **Carer**, and asks "Log out?" with big Yes and No buttons so it cannot happen by accident. Logging in means tapping your name, because a password is a barrier for someone with memory loss; the carer PIN protects the settings.

**For the person**
- A home screen with the day, date and time in large type, today's plan (tablets, meals, a walk) and three big buttons. Reminders are read aloud when they come due.
- Five short games, each training one skill: find the pairs (memory), find it (attention), which one belongs (language), repeat the order (sequencing) and who is this (recognising family, with the family's own photos).
- Memory practice for a few important facts ("What is your daughter's name?").
- A family album.
- Large buttons, no timers, no red "wrong" screens, and a read-aloud button on every page.

**For the carer** (behind a 4-digit PIN)
- A trend chart against the person's own usual range, and a plain-language status ("within the usual range", "worth keeping an eye on", "a lasting drop since 16 Nov").
- Progress by skill, facts learned, days played and plan items ticked off.
- Screens to add family photos, facts and the daily plan.
- A one-page report to print for the doctor, and backup and restore.

## What is novel, and measured

Each method was tested on simulated players before going into the app, using the same JavaScript the app runs (`sim/`). These are simulations, not a clinical trial.

### 1. Games that adjust to the person

Each skill has an ability estimate (a logistic, Elo-style model) that updates after every round. The next round is set so the predicted chance of success is 75%, and a frustration guard steps down after two misses in a row. 300 simulated older players, 30 sessions each:

| Method | Rounds won | Sessions with 3 misses in a row |
| --- | --- | --- |
| Fixed level | 45% | 68% |
| Staircase, 1 up 1 down | 49% | 64% |
| Staircase, 2 up 1 down | 68% | 21% |
| Adaptive, no guard | 74% | 18% |
| **BrainBuddy (adaptive + guard)** | **74%** | **14%** |

### 2. Spaced retrieval with errorless learning

Spaced retrieval is a technique used in dementia care: a fact is recalled at growing intervals (1 min, 5 min, 30 min, 4 h, then days apart). BrainBuddy adds errorless learning, because a wrong answer a person produces tends to stick:
- a new fact is first shown with its answer;
- early questions have two choices and a first-letter hint;
- a miss is shown straight away and asked again a minute later;
- free choice comes only once the fact is secure.

200 simulated people, 8 facts, 30 days, the same number of questions for each method:

| Method | Recalled the next day | Wrong answers a day |
| --- | --- | --- |
| **BrainBuddy** | **47%** | **3.1** |
| Same intervals, free recall only | 17% | 5.9 |
| Plain daily quiz | 0% | 7.6 |

### 3. Noticing a lasting decline, not a bad day

Each day's play is scored on its own, as the difficulty the person could manage (a maximum-a-posteriori estimate from that day's rounds). After a 5-day settling-in period and a 14-day personal baseline, a one-sided CUSUM adds up how far days fall below the person's usual range, while good days wipe the total out.

The settings (K = 1.0, H = 12) were chosen on one simulated group of 600 people and measured once on another 600, over six months. 35% of each group slowly declined, and everyone had occasional bad weeks:

| Method | Steady people wrongly alerted | Declines caught | Median days from start of decline to alert |
| --- | --- | --- | --- |
| **BrainBuddy** | **9%** | **87%** | 50 |
| "This week 15% worse than last week" | 99.7% | 15% | 11 |

The obvious week-on-week rule fires for almost everyone, usually because of a bad week. BrainBuddy alerts later but means it, and the alert suggests a check-up, never a diagnosis.

### 4. Private by design

Accounts live on the tablet. There is no server, no sign-in with an email and no tracking. Photos are resized and kept in the browser's IndexedDB on the tablet, and scores in localStorage. It installs like an app and works offline.

## What doesn't work yet

- **Simulations only.** The numbers above come from simulated players whose behaviour I designed. They show the methods do what they are meant to; they say nothing about real patients.
- **The alert is slow.** A median of 50 days after a gentle decline begins. A sharp week-long drop (a fall, an infection) can also trigger it, which is arguably useful but is not what it was tuned for.
- **The games measure game skill.** Scores depend on sleep, mood, eyesight and familiarity with tablets, not only on memory.
- **Translations need checking.** About 170 phrases in each of 11 Indian languages. I wrote them; native speakers should review them before real use (`docs/languages.md`). A test checks that every language has every phrase.
- **Voice depends on the device.** Speech uses the browser's voices. On Windows, Chrome often has English only, while Microsoft Edge has natural voices for most Indian languages; on Android, voices can be installed in the text-to-speech settings. When a language has no voice, BrainBuddy hides the speaker button and the carer's Settings explains how to add one.
- **Accounts are per tablet.** Without a server, a carer cannot log in from their own phone. A backup file moves an account between devices. Cloud accounts would need a database and would change the privacy promise.

## How it is built

```
web/src/core/   the algorithms (pure JavaScript, shared by the app and the simulations)
  ability.js      adaptive difficulty, frustration guard, single-day scores
  spaced.js       spaced retrieval ladder, errorless formats
  trend.js        CUSUM decline alert and the naive rule it is compared with
web/src/        the React app: onboarding, patient screens, games, carer dashboard
  lib/i18n.js     patient phrases in 12 languages; lib/i18n-extra/ onboarding and dashboard phrases
sim/            simulated players and the three experiments → web/src/data/evidence.json
docs/           design notes and translation notes
```

**Stack:** React 19, Vite 8, vite-plugin-pwa (offline and installable), Vitest, IndexedDB, the Web Speech API and Intl date formatting. There are no chart or UI libraries; charts are hand-drawn SVG. Atkinson Hyperlegible (designed for low vision) is used for Latin text and Noto fonts for Indian scripts.

## Run it

You need Node 22.

```bash
cd web
npm install
npm run dev        # the app at http://localhost:5173
npm test           # 22 tests: algorithms, fast simulations, translations, voice choice
npm run sim        # full simulations (about 20 s), rewrites src/data/evidence.json
npm run build      # production build in web/dist
```

## Deploying

`render.yaml` deploys `web/` as a free Render static site. Because it is static, it never sleeps. Any static host works (GitHub Pages, Netlify).

## License

MIT © 2026 Shrinidhi S K
