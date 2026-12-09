// Staged screenshots: ?shot=cover|play|burst|proof (with &seed=N) paints a
// deterministic scene and sets window.__shotReady. The staged states are
// honest slices of the real game — same table, same systems, same ball —
// with the tour rung lights ADVANCING shot to shot: 2 lit, then 3, then all
// five with the wizard lit. Shot 1 is live play with the ball visible and
// most lamps already lit; there is no title screen anywhere in the set.
import { createState } from './state.js';

function liveBall(x, y, vx, vy) {
  return { x, y, vx, vy, rail: null, railT: 0, trail: [{ x: x - vx * 0.03, y: y - vy * 0.03 }, { x: x - vx * 0.06, y: y - vy * 0.06 }], served: true, cool: 0 };
}

export function stageShot(name, seed) {
  const s = createState();
  s.screen = 'play';
  s.time = 12;
  if (name === 'cover') {
    s.score = 100000;
    s.gold = 55;
    s.goldEarned = 55;
    s.goldBanked = 55;
    s.starlight = 62;
    s.multiplier = 2;
    s.balls = [liveBall(430, 700, 320, -540)];
    s.banks.pan = [true, true, false];
    s.banks.claim = [true, true, false];
    s.banks.shaft = [true, false, false];
    s.banks.vein = [true, true, false];
    s.bankCompletions = { pan: 0, claim: 0, shaft: 0, vein: 0 };
    s.tour = [true, true, false, false, false];
    s.lanes = { G: true, O: true, L: false, D: false };
    s.trainRides = 1;
    s.spinnerSpins = 4;
    s.message = 'GOLD TRAIN RIDE — BANK THE NUGGETS';
    s.messageTimer = 10;
    return s;
  }
  if (name === 'play') {
    s.score = 320000;
    s.gold = 130;
    s.goldEarned = 260;
    s.goldBanked = 130;
    s.starlight = 78;
    s.multiplier = 3;
    const b = liveBall(640, 220, 0, 0);
    b.rail = 'train';
    b.railT = 0.55;
    s.balls = [b];
    s.banks.pan = [true, true, true];
    s.banks.claim = [true, false, false];
    s.banks.shaft = [true, true, false];
    s.banks.vein = [true, false, false];
    s.bankCompletions = { pan: 1, claim: 0, shaft: 0, vein: 0 };
    s.tour = [true, true, true, false, false];
    s.lanes = { G: true, O: true, L: true, D: false };
    s.trainRides = 2;
    s.coachRides = 1;
    s.towerRides = 1;
    s.spinnerSpins = 6;
    s.trainGlow = 1;
    s.message = 'TOUR STOP 3 LIT — THE BANK PAYS DOUBLE';
    s.messageTimer = 10;
    return s;
  }
  if (name === 'burst') {
    s.score = 540000;
    s.gold = 210;
    s.goldEarned = 520;
    s.goldBanked = 210;
    s.starlight = 100;
    s.starlightFull = true;
    s.multiplier = 4;
    s.balls = [
      liveBall(430, 620, -280, -420),
      liveBall(560, 760, 240, -360),
      liveBall(340, 900, 180, 300),
    ];
    s.banks.pan = [true, true, false];
    s.banks.claim = [true, true, true];
    s.banks.shaft = [true, true, false];
    s.banks.vein = [true, true, true];
    s.bankCompletions = { pan: 1, claim: 1, shaft: 1, vein: 1 };
    s.tour = [true, true, true, true, true];
    s.wizardLit = true;
    s.wizard = true;
    s.wizardTimer = 22;
    s.locks = 3;
    s.multiball = true;
    s.multiballBalls = 3;
    s.jackpotLit = true;
    s.lanes = { G: true, O: true, L: true, D: true };
    s.trainRides = 3;
    s.coachRides = 2;
    s.towerRides = 3;
    s.spinnerSpins = 9;
    s.towerGlow = 1;
    s.message = 'HIGH NOON SHOWDOWN — RIDE THE TOWER';
    s.messageTimer = 10;
    return s;
  }
  // proof
  s.screen = 'proof';
  s.score = 1050000;
  return s;
}
