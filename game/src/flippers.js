// Flippers: swept rotating capsules with a fast snap up and a slower return.
// The capsule is a segment with radius, so the ball rolls along it and is
// thrown by the angular velocity at the contact point. Angles are absolute:
// the left flipper rests pointing down-right and snaps up-right; the right
// flipper rests pointing down-left and snaps up-left.
import { FLIPPER_LEN, FLIPPER_R, FLIPPER_REST, FLIPPER_RETURN, FLIPPER_SNAP, FLIPPER_UP } from './config.js';
import { capSpeed, closestOnSegment } from './physics.js';

export function makeFlippers() {
  return {
    left: { px: 330, py: 1296, angle: FLIPPER_REST, up: FLIPPER_UP, rest: FLIPPER_REST, vel: 0, pressed: false },
    right: { px: 570, py: 1296, angle: Math.PI - FLIPPER_REST, up: Math.PI + FLIPPER_UP, rest: Math.PI - FLIPPER_REST, vel: 0, pressed: false },
  };
}

export function flipperTip(f) {
  return { x: f.px + FLIPPER_LEN * Math.cos(f.angle), y: f.py + FLIPPER_LEN * Math.sin(f.angle) };
}

export function stepFlipper(f, dt, pressed) {
  const goal = pressed ? f.up : f.rest;
  const speed = pressed ? FLIPPER_SNAP : FLIPPER_RETURN;
  const range = Math.abs(f.up - f.rest);
  const maxStep = (range / speed) * dt;
  const prev = f.angle;
  const diff = goal - f.angle;
  if (Math.abs(diff) <= maxStep) f.angle = goal;
  else f.angle += Math.sign(diff) * maxStep;
  f.vel = (f.angle - prev) / dt;
  f.pressed = pressed;
}

export function stepFlippers(flippers, dt, input) {
  stepFlipper(flippers.left, dt, input.left);
  stepFlipper(flippers.right, dt, input.right);
}

// Collide a ball with a flipper capsule; a moving flipper imparts its sweep.
export function collideFlipper(b, f) {
  const t = flipperTip(f);
  const c = closestOnSegment(b.x, b.y, f.px, f.py, t.x, t.y);
  let dx = b.x - c.x;
  let dy = b.y - c.y;
  let d = Math.hypot(dx, dy);
  const min = FLIPPER_R + 11;
  if (d >= min || d === 0) return false;
  dx /= d;
  dy /= d;
  b.x = c.x + dx * min;
  b.y = c.y + dy * min;
  // Surface velocity at the contact point from the flipper's rotation.
  const r = Math.hypot(c.x - f.px, c.y - f.py);
  const ang = Math.atan2(c.y - f.py, c.x - f.px);
  const svx = -Math.sin(ang) * f.vel * r;
  const svy = Math.cos(ang) * f.vel * r;
  const rvx = b.vx - svx;
  const rvy = b.vy - svy;
  const vn = rvx * dx + rvy * dy;
  if (vn < 0) {
    b.vx -= 1.35 * vn * dx;
    b.vy -= 1.35 * vn * dy;
    // A snapping flipper throws the ball up and out.
    if (f.vel !== 0) {
      b.vx += svx * 0.55;
      b.vy += svy * 0.55;
    }
    capSpeed(b);
  }
  return true;
}
