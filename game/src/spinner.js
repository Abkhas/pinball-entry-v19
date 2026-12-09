// The stagecoach spinner: a spinning gate across the upper middle of the
// table. Every pass through spins it, pays points and starlight, and nudges
// the starlight meter toward the full-table light-up.
import { PTS, STAR_SPINNER } from './config.js';
import { addStarlight } from './starlight.js';
import { awardPoints } from './scoring.js';

export const SPINNER = { x: 450, y: 400, half: 46, angle: 0, spin: 0 };

export function stepSpinner(spinner, balls, s, dt) {
  spinner.angle += spinner.spin * dt;
  spinner.spin *= 0.92;
  if (Math.abs(spinner.spin) < 0.05) spinner.spin = 0;
  for (const b of balls) {
    if (b.rail) continue;
    // Crossing the spinner line while moving vertically.
    if (Math.abs(b.x - spinner.x) < spinner.half && Math.abs(b.y - spinner.y) < 14 && Math.abs(b.vy) > 120 && b.cool <= 0) {
      b.cool = 0.25;
      spinner.spin = Math.sign(b.vy) * 14;
      s.spinnerSpins += 1;
      awardPoints(s, PTS.spinner, 'SPINNER');
      addStarlight(s, STAR_SPINNER);
      s.events.push({ text: `SPINNER +2,500`, t: 0.9 });
    }
  }
}
