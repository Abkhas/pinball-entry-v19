// Rollover lanes G O L D across the upper table. Lighting all four pays a
// bonus and re-lights the tour's next stop; each lane also feeds starlight.
import { PTS } from './config.js';
import { addStarlight } from './starlight.js';
import { awardPoints } from './scoring.js';
import { lightNextStop } from './tour.js';

export const LANES = [
  { key: 'G', x: 280, y: 330 },
  { key: 'O', x: 380, y: 330 },
  { key: 'L', x: 520, y: 330 },
  { key: 'D', x: 620, y: 330 },
];

export function stepLanes(balls, s) {
  for (const b of balls) {
    if (b.rail) continue;
    for (const lane of LANES) {
      if (s.lanes[lane.key]) continue;
      if (Math.hypot(b.x - lane.x, b.y - lane.y) < 26 && b.cool <= 0) {
        b.cool = 0.2;
        s.lanes[lane.key] = true;
        awardPoints(s, PTS.lane, `LANE ${lane.key}`);
        addStarlight(s, 3);
        s.events.push({ text: `LANE ${lane.key} LIT`, t: 0.9 });
        if (Object.values(s.lanes).every(Boolean)) {
          s.lanes = { G: false, O: false, L: false, D: false };
          awardPoints(s, 25000, 'GOLD LANES');
          lightNextStop(s);
          s.events.push({ text: 'G-O-L-D COMPLETE — TOUR STEP LIT', t: 1.4 });
        }
      }
    }
  }
}
