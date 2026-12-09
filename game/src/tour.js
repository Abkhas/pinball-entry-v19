// Saloon tour: five stops along the brass rail — SALOON, BANK, ASSAY OFFICE,
// STABLE, DEPOT. Nuggets earned light the stops in order; each lit stop
// changes a rule (a multiplier step, a payout raise, a lock) and raises bank
// payouts. The five lamps ARE the five-rung ladder, and their lights are the
// visible climb across the four screenshots.
import { PTS, TOUR_NAMES, TOUR_NUGGET_STEPS } from './config.js';
import { awardPoints } from './scoring.js';

export function tourLitCount(s) {
  return s.tour.filter(Boolean).length;
}

export function checkTour(s) {
  for (let i = 0; i < 5; i++) {
    if (!s.tour[i] && s.goldEarned >= TOUR_NUGGET_STEPS[i]) {
      lightStop(s, i);
    }
  }
  // All five stops lit and every bank completed at least once: wizard ready.
  const banksDone = Object.values(s.bankCompletions).every((c) => c >= 1);
  if (tourLitCount(s) === 5 && banksDone && !s.wizard && !s.wizardLit) {
    s.wizardLit = true;
    s.events.push({ text: 'HIGH NOON SHOWDOWN LIT — RIDE THE TOWER', t: 1.6 });
  }
}

export function lightStop(s, i) {
  if (s.tour[i]) return;
  s.tour[i] = true;
  awardPoints(s, PTS.tourStep, `TOUR ${TOUR_NAMES[i]}`);
  s.events.push({ text: `TOUR STOP LIT: ${TOUR_NAMES[i]}`, t: 1.2 });
  if (s.multiplier < 5) s.multiplier += 1;
}

export function lightNextStop(s) {
  const next = s.tour.findIndex((t) => !t);
  if (next === -1) return;
  lightStop(s, next);
}
