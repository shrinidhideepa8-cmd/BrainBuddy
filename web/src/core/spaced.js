/**
 * Spaced retrieval with errorless learning.
 *
 * Spaced retrieval is a memory technique used in dementia care: a person is
 * asked to recall an important fact (a carer's name, their address, when to
 * take a tablet) at gradually longer intervals. Errorless learning means the
 * person should rarely be wrong, because a wrong answer they produce tends to
 * be remembered as well as a right one.
 *
 * So each fact keeps a ladder of intervals. A correct answer climbs one rung,
 * a miss drops two rungs and the answer is shown at once. The question format
 * also follows the rung: two choices with a first-letter hint at the bottom,
 * then two, three and four choices, and free recall only at the top.
 */

export const LADDER_MIN = [1, 5, 30, 240, 1440, 2880, 5760, 11520, 23040]; // minutes
const MIN = 60_000;

export function newFact(fact, now = Date.now()) {
  return { ...fact, rung: 0, due: now, seen: 0, correct: 0, lastMiss: null, learned: false, log: [] };
}

/** A new fact is first shown with its answer (no question), then asked a minute later. */
export function learn(f, now = Date.now()) {
  return { ...f, learned: true, due: now + MIN, log: [...f.log, { at: now, learn: 1 }] };
}

/** How the next question should look for this fact. */
export function format(f) {
  if (f.rung === 0 || (f.lastMiss && f.rung < 2)) return { choices: 2, hint: true };
  if (f.rung <= 2) return { choices: 2, hint: false };
  if (f.rung <= 4) return { choices: 3, hint: false };
  return { choices: 4, hint: false };
}

export function answer(f, ok, now = Date.now()) {
  const rung = ok ? Math.min(LADDER_MIN.length - 1, f.rung + 1) : Math.max(0, f.rung - 2);
  return {
    ...f,
    rung,
    // a miss is re-asked a minute later with help, so it ends on success
    due: now + (ok ? LADDER_MIN[rung] : 1) * MIN,
    seen: f.seen + 1,
    correct: f.correct + (ok ? 1 : 0),
    lastMiss: ok ? f.lastMiss : now,
    log: [...f.log.slice(-199), { at: now, ok: ok ? 1 : 0, rung }],
  };
}

/**
 * Facts due now. A fact missed in the last ten minutes comes first, so a
 * miss is always followed straight away by a helped success; then the most
 * overdue. At most `newPerSession` unseen facts are introduced at a time.
 */
export function due(facts, now = Date.now(), newPerSession = 2) {
  const recentMiss = (f) => f.lastMiss !== null && now - f.lastMiss < 10 * MIN;
  const ready = facts.filter((f) => f.learned && f.due <= now)
    .sort((a, b) => (recentMiss(b) - recentMiss(a)) || a.due - b.due);
  const fresh = facts.filter((f) => !f.learned).slice(0, newPerSession);
  return [...ready, ...fresh];
}

/** 0-1: how far up the ladder a fact is (shown to caregivers as "learned"). */
export const mastery = (f) => f.rung / (LADDER_MIN.length - 1);
