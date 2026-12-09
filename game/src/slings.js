// Slingshots: rounded 3D pinball hardware, not flat wedges. Each sling is a
// thick rounded body with two steel posts and a lamp glow, drawn with a fat
// outline and a highlight so it reads as a solid block. A hit kicks the ball
// away and lights the sling lamp; a short cooldown stops farming.
import { PTS, SLING_KICK } from './config.js';
import { collideSegment } from './physics.js';
import { awardPoints } from './scoring.js';

export function makeSlings() {
  return [
    {
      side: 'left',
      // Rounded body: face segment plus two posts.
      x1: 210, y1: 1120, x2: 300, y2: 1170,
      posts: [{ x: 210, y: 1120, r: 9 }, { x: 300, y: 1170, r: 9 }],
      cool: 0, hits: 0, lit: 0,
    },
    {
      side: 'right',
      x1: 690, y1: 1120, x2: 600, y2: 1170,
      posts: [{ x: 690, y: 1120, r: 9 }, { x: 600, y: 1170, r: 9 }],
      cool: 0, hits: 0, lit: 0,
    },
  ];
}

export function stepSlings(slings, balls, s, dt) {
  for (const sl of slings) {
    if (sl.cool > 0) sl.cool -= dt;
    if (sl.lit > 0) sl.lit -= dt;
    for (const b of balls) {
      if (b.rail) continue;
      if (collideSegment(b, sl.x1, sl.y1, sl.x2, sl.y2, 0.2)) {
        if (sl.cool <= 0) {
          sl.cool = 0.18;
          sl.hits += 1;
          sl.lit = 0.5;
          // Kick away from the face, up and out.
          const nx = sl.side === 'left' ? -0.55 : 0.55;
          const ny = -0.83;
          b.vx += nx * SLING_KICK;
          b.vy += ny * SLING_KICK;
          awardPoints(s, PTS.sling, 'SLINGSHOT');
          s.events.push({ text: 'SLINGSHOT +500', t: 0.9 });
        }
      }
    }
  }
}
