// Starlight: the second economy, gathered by ramps and the spinner. At 100
// the whole table lights up — the multiball window opens and jackpots light.
// Starlight at 50 or more doubles nugget payouts, so the two economies feed
// each other in both directions.
import { STAR_FULL } from './config.js';

export function addStarlight(s, n) {
  if (s.starlight >= STAR_FULL) return;
  s.starlight = Math.min(STAR_FULL, s.starlight + n);
  if (s.starlight >= STAR_FULL && !s.starlightFull) {
    s.starlightFull = true;
    s.jackpotLit = true;
    s.events.push({ text: 'STARLIGHT FULL — TABLE LIT, JACKPOT OPEN', t: 1.6 });
  }
}
