// Scoring: every point award goes through here so the multiplier, the
// whiff-stepping note and the fairness rule stay in one place.
import { earnGold } from './economy.js';
import { noteScored, stepUp } from './multiplier.js';

export function awardPoints(s, base, why) {
  const gained = base * s.multiplier;
  s.score += gained;
  noteScored(s);
  if (why && (why.includes('TARGET') || why.includes('RIDE') || why.includes('LANE'))) stepUp(s);
  return gained;
}

export function awardGold(s, n) {
  earnGold(s, n);
  s.goldBanked += n;
  noteScored(s);
}
