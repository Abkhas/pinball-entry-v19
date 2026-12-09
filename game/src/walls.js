// Table walls: the dome is one big ellipse spanning the full width, so the
// plunger lane on the right is part of the orbit — no wall ever crosses the
// lane. A ball rising in the lane meets the arc from inside and is deflected
// left over the top and down the left side. The lane divider ends at y=320,
// below where the arc crosses it (y=236), so the orbit crosses over it with
// clearance. Below the dome the sides run straight to the outlane guides,
// which funnel the ball to the flippers. Posts are small circles the ball
// bounces off.
import { H, LANE_WALL_X, W } from './config.js';

// Ellipse arc from the left side over the top to the right side, as segments.
function domeSegments(cx, cy, rx, ry, steps) {
  const segs = [];
  let prev = null;
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI + (Math.PI * i) / steps; // 180deg -> 360deg: left, top, right
    const x = cx + rx * Math.cos(a);
    const y = cy + ry * Math.sin(a);
    if (prev) segs.push({ x1: prev.x, y1: prev.y, x2: x, y2: y });
    prev = { x, y };
  }
  return segs;
}

export function buildWalls() {
  const walls = [];
  // Dome: centre (450, 430), radii (430, 400) — top at (450, 30), left at
  // (20, 430), right at (880, 430). The lane is inside the ellipse.
  walls.push(...domeSegments(450, 430, 430, 400, 48));
  // Right side down from the dome to the plunger lane bottom.
  walls.push({ x1: 880, y1: 430, x2: 880, y2: 1340 });
  // Left side down from the dome to the outlane guide.
  walls.push({ x1: 20, y1: 430, x2: 20, y2: 1060 });
  // Plunger lane divider: separates the lane from the playfield, ending at
  // y=320 where the orbit crosses over it.
  walls.push({ x1: LANE_WALL_X, y1: 320, x2: LANE_WALL_X, y2: 1140 });
  // Lane bottom: the plunger floor the ball rests on before launch.
  walls.push({ x1: LANE_WALL_X, y1: 1340, x2: 880, y2: 1340 });
  // Left outlane guide: a diagonal that sends the ball toward the left flipper.
  walls.push({ x1: 20, y1: 1060, x2: 150, y2: 1210 });
  // Left inlane guide: runs straight into the left flipper pivot, so the ball
  // rolls off the guide onto the flipper with no notch to wedge in.
  walls.push({ x1: 150, y1: 1210, x2: 330, y2: 1296 });
  // Right inlane guide (stops at the lane wall, never crosses it).
  walls.push({ x1: 570, y1: 1296, x2: 750, y2: 1210 });
  walls.push({ x1: 750, y1: 1210, x2: LANE_WALL_X, y2: 1060 });
  return walls;
}

// Guide posts: small steel pins the ball can bounce off. None sits at a
// flipper pivot — a post there would wedge the ball against the flipper.
export const POSTS = [
  { x: 150, y: 1210, r: 7 },
  { x: 750, y: 1210, r: 7 },
  { x: 450, y: 1080, r: 6 },
];

export function isDrained(ball) {
  return ball.y > H + 40;
}

export function inPlungerLane(ball) {
  return ball.x > LANE_WALL_X + 6 && ball.y > 320;
}
