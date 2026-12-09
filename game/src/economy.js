// Gold economy: nuggets are the saloon's currency. They are earned from bank
// targets and rides, banked at the end of a ball, and they survive a drain —
// gold stays in your poke across a drain, so a lost ball never wipes the
// economy. Nuggets also buy starlight bursts (50 nuggets -> +25 starlight).
import { BURST_STARLIGHT, NUGGET_BURST_COST } from './config.js';
import { addStarlight } from './starlight.js';
import { checkTour } from './tour.js';

export function earnGold(s, n) {
  s.gold += n;
  s.goldEarned += n;
  checkTour(s);
}

export function buyStarlightBurst(s) {
  if (s.gold < NUGGET_BURST_COST) return false;
  s.gold -= NUGGET_BURST_COST;
  addStarlight(s, BURST_STARLIGHT);
  s.events.push({ text: 'STARLIGHT BURST BOUGHT +25', t: 1.0 });
  return true;
}
