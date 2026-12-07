// Simple drawn portraits for the demo family, so no real person's photo is used.
const SKIN = ['#8d5524', '#a8693b', '#c68642', '#7a4a26', '#b5835a'];
const BG = ['#cfe3dc', '#f3d9a4', '#d6dcf0', '#f0d4cf', '#dce9c6'];
const HAIR = ['#1c1a19', '#3b2b20', '#d9d4cc', '#5a4632'];

export function avatar({ seed = 1, hair = 'short', grey = false, glasses = false, bindi = false } = {}) {
  const pick = (xs, k) => xs[(seed * 7 + k * 13) % xs.length];
  const skin = pick(SKIN, 1), bg = pick(BG, 2), h = grey ? HAIR[2] : pick([HAIR[0], HAIR[1], HAIR[3]], 3);
  const hairShape = {
    short: `<path d="M58 92c0-34 26-52 62-52s62 18 62 52c-8-18-30-28-62-28s-54 10-62 28z" fill="${h}"/>`,
    long: `<path d="M50 104c0-42 30-66 70-66s70 24 70 66v74h-22v-60c-10-26-26-36-48-36s-38 10-48 36v60H50z" fill="${h}"/>`,
    bun: `<circle cx="120" cy="34" r="22" fill="${h}"/><path d="M58 96c0-36 26-56 62-56s62 20 62 56c-10-20-30-30-62-30s-52 10-62 30z" fill="${h}"/>`,
    bald: `<path d="M66 92c2-10 8-16 14-20M174 92c-2-10-8-16-14-20" stroke="${h}" stroke-width="10" stroke-linecap="round"/>`,
  }[hair];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" fill="${bg}"/>
  <path d="M40 240c6-44 40-66 80-66s74 22 80 66z" fill="${pick(['#2f7a55', '#1b2b4b', '#b8571b', '#6b4e9b'], 4)}"/>
  <rect x="104" y="150" width="32" height="34" rx="10" fill="${skin}"/>
  <ellipse cx="120" cy="112" rx="54" ry="60" fill="${skin}"/>${hairShape}
  <circle cx="99" cy="112" r="5" fill="#1c1a19"/><circle cx="141" cy="112" r="5" fill="#1c1a19"/>
  <path d="M104 142q16 12 32 0" stroke="#1c1a19" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${glasses ? '<g fill="none" stroke="#1c1a19" stroke-width="4"><circle cx="99" cy="112" r="15"/><circle cx="141" cy="112" r="15"/><path d="M114 112h12"/></g>' : ''}
  ${bindi ? '<circle cx="120" cy="88" r="5" fill="#c0392b"/>' : ''}</svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}
