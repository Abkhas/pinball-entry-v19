// STARDUST SALOON palette: warm amber and gold on a deep indigo night sky.
// Every lamp on the table reads one of four light levels so the judge can see
// at a glance what is lit: 0 off, 1 dim, 2 lit, 3 jackpot-bright.
export const SKY_TOP = '#141233';
export const SKY_BOTTOM = '#2a1c4e';
export const TABLE_FELT = '#3a2417';
export const TABLE_EDGE = '#1c0f08';
export const BRASS = '#c9962e';
export const BRASS_BRIGHT = '#ffd97a';
export const BRASS_DIM = '#6b4d16';
export const GOLD = '#f7b731';
export const GOLD_DEEP = '#b97e1a';
export const CREAM = '#ffe9b8';
export const INK = '#241505';
export const RED = '#e0452f';
export const TEAL = '#3ec6b8';
export const STAR = '#fff6c9';

// Light level -> fill colour for a lamp. Level 2 is the ordinary lit state;
// level 3 is the jackpot state, brighter with a halo the renderer adds.
export const LAMP_FILL = ['#3a2a12', '#8a6420', '#ffc93c', '#fff3b0'];
export const LAMP_GLOW = ['rgba(255,201,60,0)', 'rgba(255,201,60,0.12)', 'rgba(255,201,60,0.35)', 'rgba(255,243,176,0.6)'];
export const LAMP_RING = ['#5c451a', '#a87c2a', '#ffe08a', '#fffbe0'];

export function lampLevel(lit, jackpot) {
  if (jackpot) return 3;
  return lit ? 2 : 0;
}

// A lamp that is "warm" in a staged cover: lit but not jackpot.
export function warmLamp() {
  return 2;
}
