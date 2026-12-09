// STARDUST systems test: pure-logic checks that run in Node without a
// browser — the proof ledger sums exactly, the tour lights in order, the
// gold payout grows with bank completions, the multiplier steps up on aimed
// hits and down on a whiff, and the rail paths stay inside the table.
import { PROOF_LINES, PROOF_TOTAL, TOUR_NUGGET_STEPS } from '../game/src/config.js';
import { createState } from '../game/src/state.js';
import { nuggetPayout } from '../game/src/banks.js';
import { checkTour, tourLitCount } from '../game/src/tour.js';
import { stepUp } from '../game/src/multiplier.js';
import { computeBonus } from '../game/src/bonus.js';
import { RAILS } from '../game/src/ramps.js';

let fails = 0;
function check(name, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) fails += 1;
}

const proofSum = PROOF_LINES.reduce((a, l) => a + l.value, 0);
check('proof ledger sums to PROOF_TOTAL', proofSum === PROOF_TOTAL, `${proofSum} vs ${PROOF_TOTAL}`);
check('tour has 5 steps', TOUR_NUGGET_STEPS.length === 5);
check('tour steps strictly increasing', TOUR_NUGGET_STEPS.every((v, i, a) => i === 0 || v > a[i - 1]));

const s = createState();
check('fresh tour is dark', tourLitCount(s) === 0);
s.goldEarned = 55;
checkTour(s);
check('55 gold lights stop 1', tourLitCount(s) === 1);
s.goldEarned = 360;
checkTour(s);
check('360 gold lights 4 stops', tourLitCount(s) === 4);
s.goldEarned = 500;
checkTour(s);
check('500 gold lights all 5 stops', tourLitCount(s) === 5);

const p0 = nuggetPayout(s);
s.bankCompletions.pan = 1;
const p1 = nuggetPayout(s);
check('bank completion raises nugget payout', p1 > p0, `${p0} -> ${p1}`);

const m = createState();
stepUp(m);
stepUp(m);
check('multiplier steps up on aimed hits', m.multiplier === 3);

const b = createState();
b.goldBanked = 10;
b.tour = [true, true, false, false, false];
b.trainRides = 2;
b.spinnerSpins = 4;
b.starlight = 40;
b.multiplier = 2;
const bonus = computeBonus(b);
const manual = (10 * 1000 + 2 * 30000 + 2 * 10000 + 4 * 2500 + 40 * 500) * 2;
check('bonus breakdown sums exactly', bonus.total === manual, `${bonus.total} vs ${manual}`);

for (const [key, rail] of Object.entries(RAILS)) {
  const inside = rail.path.every(([x, y]) => x >= 20 && x <= 880 && y >= 20 && y <= 1340);
  check(`${key} rail path stays inside the table`, inside);
  check(`${key} rail entry is reachable`, rail.entry.x >= 20 && rail.entry.x <= 880);
}

console.log(fails === 0 ? 'ALL SYSTEMS PASS' : `${fails} FAILURES`);
process.exit(fails === 0 ? 0 : 1);
