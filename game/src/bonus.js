// End-of-ball bonus: a real breakdown, one line per system, that sums
// exactly. Gold banked, starlight, tour stops, ramp rides and spinner spins
// each pay their own line; the multiplier applies to the whole bonus. The
// staged proof screen reuses the same ledger shape with the final totals.
import { PROOF_LINES, PROOF_SCORES, PROOF_TOTAL } from './config.js';

export function computeBonus(s) {
  const lines = [
    { label: `GOLD BANKED ${s.goldBanked} x 1,000`, value: s.goldBanked * 1000 },
    { label: `TOUR STOPS ${s.tour.filter(Boolean).length} x 30,000`, value: s.tour.filter(Boolean).length * 30000 },
    { label: `RAMP RIDES ${s.trainRides + s.coachRides + s.towerRides} x 10,000`, value: (s.trainRides + s.coachRides + s.towerRides) * 10000 },
    { label: `SPINNER SPINS ${s.spinnerSpins} x 2,500`, value: s.spinnerSpins * 2500 },
    { label: `STARLIGHT ${s.starlight} x 500`, value: s.starlight * 500 },
  ];
  const subtotal = lines.reduce((a, l) => a + l.value, 0);
  const total = subtotal * s.multiplier;
  return { lines, subtotal, total };
}

export function stagedProof() {
  return {
    lines: PROOF_LINES,
    total: PROOF_TOTAL,
    scores: PROOF_SCORES,
    story: [
      'Ball 1 opened the PAN bank and lit the SALOON stop.',
      'Ball 2 rode the GOLD TRAIN three times for the GOLD BONUS.',
      'Ball 3 locked three nuggets and opened GOLD RUSH multiball.',
      'The HIGH NOON SHOWDOWN paid the 500,000 jackpot at the tower.',
    ],
  };
}
