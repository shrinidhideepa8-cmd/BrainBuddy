// Pictures used by the games. Emoji keep them readable in every language;
// all are from Unicode 13 or earlier so older tablets can show them.
export const CATEGORIES = {
  fruit: ['🍎', '🍌', '🍇', '🍊', '🍍', '🥭', '🍉', '🍐', '🍒', '🍓'],
  vegetable: ['🥕', '🥦', '🍆', '🥔', '🌽', '🧅', '🥬', '🫑', '🥒', '🧄'],
  animal: ['🐄', '🐐', '🐕', '🐈', '🐘', '🐒', '🐅', '🐎', '🐑', '🐖'],
  bird: ['🐦', '🦜', '🦚', '🦆', '🐓', '🦉', '🕊️', '🦅'],
  vehicle: ['🚗', '🚌', '🛺', '🚲', '🏍️', '🚂', '✈️', '🚜'],
  flower: ['🌸', '🌻', '🌹', '🌼', '🌺', '🌷', '💐', '🏵️'],
  clothing: ['👕', '👗', '🥻', '🧣', '🧦', '👟', '🧢', '👖'],
  music: ['🎻', '🥁', '🎺', '🪕', '🎹', '🎷', '🎸', '🔔'],
};
// categories easily confused with each other, used at harder levels
export const NEAR = { fruit: 'vegetable', vegetable: 'fruit', animal: 'bird', bird: 'animal', flower: 'vegetable', vehicle: 'music', clothing: 'flower', music: 'vehicle' };
export const PAIR_POOL = ['🍎', '🌻', '🐘', '🚲', '🎺', '🪁', '☂️', '🏠', '⭐', '🌙', '🐟', '🍵', '🔑', '📚', '🕯️', '⚽'];

export const shuffle = (xs) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const sample = (xs, n) => shuffle(xs).slice(0, n);
export const pick = (xs) => xs[Math.floor(Math.random() * xs.length)];
