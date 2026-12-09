# Design notes

## Who it is for

Older adults with mild to moderate memory problems, using a shared family tablet, often with a carer nearby. That shapes every choice:

- **One task per screen.** Buttons are at least 60 px high (the big ones are 150 px), there are no timers, and nothing flashes.
- **Mistakes are never shown in red.** After a miss the screen says "Let's try another one", and in memory practice the answer is shown kindly.
- **Readable type.** Atkinson Hyperlegible is used for Latin text, 20 px and up. Each Indian script gets its own Noto font, loaded only when that language is chosen.
- **Spoken help.** A read-aloud button is on every patient screen, and a reminder is spoken once when it comes due.
- **Calm colours.** Daylight background, navy text, marigold (a flower familiar from Indian festivals) for actions, leaf green for success. Rose appears only on the carer's alert card.

## Getting started and accounts

The first three screens are:
1. the logo;
2. the language;
3. log in or sign up.

Each screen asks for one thing, so a carer and an older person can go through it together.

- **Sign-up:** a four-step wizard with one question per screen and a large input. The carer can be skipped, and the PIN is typed twice.
- **Accounts:** stored per tablet (`brainbuddy:accounts`, with each account's data under `brainbuddy:v1:<id>`), so a family or a day-care centre can share a tablet.
- **Logging in:** tap your name, with no password. A password is the hardest part of most apps for someone with memory loss. The 4-digit carer PIN guards the dashboard instead.
- **Logging out:** a labelled button on the home screen (and in the carer's Settings). It always asks first, with big "No, stay here" and "Yes, log out" buttons, then returns to the log-in screen in the same language.
- **Empty screens explain themselves:** with nothing added yet, memory practice, the daily plan and the "Who is this?" game say what the carer can add, instead of looking finished or broken.

## Adaptive difficulty (`core/ability.js`)

- **Model:** P(success) = 1 / (1 + e^−(θ − d)). θ is the person's ability for one skill; d is the round's difficulty.
- **Levels:** each game has 10 levels mapped evenly onto d = −3 … 3.
- **Update after every round:** θ ← θ + step × (result − P). The step starts at 0.6 and shrinks as rounds build up, but never below 0.12, so it keeps following a person who changes.
- **Choosing the next level:** the level whose predicted success is closest to 75%. It never moves up by more than one level, and after two misses in a row it moves down at least one (the frustration guard).
- **Why 75%:** older adults disengage quickly after repeated failure. 75% keeps the games challenging enough to be worthwhile while staying encouraging.
- **Daily score (`dayScore`):** a maximum-a-posteriori estimate from that day's rounds only, with a weak prior centred on the difficulties played. Days are independent, which the CUSUM needs. The running θ would smooth one drift into many signals.

## Spaced retrieval (`core/spaced.js`)

- **Ladder:** 1 min, 5 min, 30 min, 4 h, 1 day, 2 days, 4 days, 8 days, 16 days.
- **Correct answer:** up one rung. **Miss:** down two rungs and asked again a minute later with help, so practice ends on a success.
- **Format by rung:**

  | Rung | Format |
  | --- | --- |
  | 0, or just missed | 2 choices plus a first-letter hint |
  | 1–2 | 2 choices |
  | 3–4 | 3 choices |
  | 5 and up | 4 choices |

- **New facts:** shown with the answer first. At most two new facts are introduced per session.
- **Choices:** the carer's own wrong answers come first. Other facts' answers are used only to fill up, so the person is never offered "Dr. Mehta or After breakfast?".

## Decline alert (`core/trend.js`)

1. Skip the first 5 days played (difficulty is still settling).
2. Baseline: the median of the next 14 days, with spread = 1.4826 × the median absolute deviation (minimum 0.15).
3. Each later day: z = (baseline − score) / spread, and S = max(0, S + z − K). Alert when S > H.
4. K and H were chosen on a calibration group as the pair that caught the most declines while alerting at most 10% of stable players in six months. They were then measured once on a fresh group (`sim/trend.js`).
5. The carer sees "Within the usual range", "Worth keeping an eye on" (S above half of H) or "A lasting drop since…".

## Simulated players (`sim/`)

- **Ability:** each player has a true ability per skill, a day-to-day wobble (sd 0.3) and tiredness within a session.
- **Bad weeks:** about one week in twenty, ability drops by 0.6 for 3–7 days (a cold, poor sleep).
- **Decliners:** a decline starts between days 30 and 120 and loses 0.24–0.6 points a month.
- **Memory:** a fact's recall chance halves every "half-life". A real recall lengthens the half-life, more so when the recall was hard (the spacing effect). A lucky guess does not. A hint halves the forgetting.
- **Reproducible:** every experiment uses a seeded random generator.

## Data and privacy

- **Scores and settings:** localStorage, under `brainbuddy:v1`.
- **Photos:** resized to 640 px JPEG and kept in IndexedDB.
- **Offline:** the service worker caches the app, so it works without internet once opened.
- **Carer PIN:** stored as a SHA-256 hash. It guards against accidental taps, not a determined attacker.
- **Backup:** a JSON file containing the state and the photos.
