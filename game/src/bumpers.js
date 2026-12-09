// Star bumpers: three glowing five-pointed stars in a triangle under the
// saloon facade. A hit kicks the ball hard, pays points and starlight, and
// flashes the star lamp. A short cooldown stops a trapped ball farming.
import { BUMPER_KICK, PTS, STAR_SPINNER } from './config.js';
import { collideCircle } from './physics.js';
import { addStarlight } from './starlight.js';
import { awardPoints } from './scoring.js';

export const BUMPERS = [
  { x: 300, y: 470, r: 34, name: 'STAR A' },
  { x: 600, y: 470, r: 34, name: 'STAR B' },
  { x: 450, y: 580, r: 34, name: 'STAR C' },
];

export function stepBumpers(bumpers, balls, s, dt) {
  for (const bp of bumpers) {
    if (bp.cool > 0) bp.cool -= dt;
    if (bp.flash > 0) bp.flash -= dt;
    for (const b of balls) {
      if (b.rail) continue;
      if (collideCircle(b, bp.x, bp.y, bp.r, 0.9)) {
        if (bp.cool <= 0) {
          bp.cool = 0.15;
          bp.flash = 0.4;
          const d = Math.hypot(b.x - bp.x, b.y - bp.y) || 1;
          b.vx = ((b.x - bp.x) / d) * BUMPER_KICK;
          b.vy = ((b.y - bp.y) / d) * BUMPER_KICK - 120;
          awardPoints(s, PTS.bumper, bp.name);
          addStarlight(s, 2);
          s.events.push({ text: `${bp.name} +1,000`, t: 0.9 });
        }
      }
    }
  }
}
