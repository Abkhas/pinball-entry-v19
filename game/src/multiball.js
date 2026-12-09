// GOLD RUSH multiball: lock 3 nuggets at the water tower (each tower ride
// after the first banks one), then the saloon opens the rush — three balls,
// a 250,000 JACKPOT on the main stage, and every bank target paying double
// gold while the rush runs.
import { PTS } from './config.js';
import { makeBall } from './physics.js';
import { awardPoints } from './scoring.js';

export function tryStartMultiball(s) {
  if (s.multiball || s.locks < 3 || s.starlight < 100) return false;
  s.multiball = true;
  s.multiballBalls = 3;
  s.jackpotLit = true;
  s.balls.push(makeBall(430, 500), makeBall(470, 460));
  for (const b of s.balls) {
    b.vx = (Math.random() - 0.5) * 400;
    b.vy = -300;
    b.served = true;
  }
  s.events.push({ text: 'GOLD RUSH MULTIBALL — JACKPOT 250,000', t: 1.8 });
  s.flash = 0.4;
  return true;
}

export function jackpotHit(s) {
  if (!s.multiball || !s.jackpotLit) return false;
  awardPoints(s, PTS.jackpot, 'GOLD RUSH JACKPOT');
  s.events.push({ text: 'JACKPOT +250,000', t: 1.6 });
  s.flash = 0.5;
  return true;
}

export function endMultiball(s) {
  s.multiball = false;
  s.jackpotLit = false;
  s.locks = 0;
}
