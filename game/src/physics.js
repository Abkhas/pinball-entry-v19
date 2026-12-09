// Ball physics: gravity, substep integration, circle-vs-segment and
// circle-vs-circle collision with restitution. Speed is capped after every
// collision so a flipper can never tunnel the ball through a wall.
import { BALL_R, GRAVITY, MAX_SPEED, STEP, SUBSTEPS, WALL_REST } from './config.js';

export function makeBall(x, y) {
  return { x, y, vx: 0, vy: 0, rail: null, railT: 0, trail: [], served: false, cool: 0 };
}

export function capSpeed(b) {
  const sp = Math.hypot(b.vx, b.vy);
  if (sp > MAX_SPEED) {
    b.vx = (b.vx / sp) * MAX_SPEED;
    b.vy = (b.vy / sp) * MAX_SPEED;
  }
}

// Closest point on segment (x1,y1)-(x2,y2) to point (px,py).
export function closestOnSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return { x: x1 + dx * t, y: y1 + dy * t, t };
}

// Push the ball out of a segment and reflect its velocity. Returns true on hit.
export function collideSegment(b, x1, y1, x2, y2, rest) {
  const c = closestOnSegment(b.x, b.y, x1, y1, x2, y2);
  let dx = b.x - c.x;
  let dy = b.y - c.y;
  let d = Math.hypot(dx, dy);
  if (d >= BALL_R || d === 0) return false;
  dx /= d;
  dy /= d;
  b.x = c.x + dx * BALL_R;
  b.y = c.y + dy * BALL_R;
  const vn = b.vx * dx + b.vy * dy;
  if (vn < 0) {
    b.vx -= (1 + rest) * vn * dx;
    b.vy -= (1 + rest) * vn * dy;
    capSpeed(b);
  }
  return true;
}

// Push the ball out of a circle (bumper, post) and reflect. Returns true on hit.
export function collideCircle(b, cx, cy, r, rest) {
  let dx = b.x - cx;
  let dy = b.y - cy;
  let d = Math.hypot(dx, dy);
  const min = r + BALL_R;
  if (d >= min || d === 0) return false;
  dx /= d;
  dy /= d;
  b.x = cx + dx * min;
  b.y = cy + dy * min;
  const vn = b.vx * dx + b.vy * dy;
  if (vn < 0) {
    b.vx -= (1 + rest) * vn * dx;
    b.vy -= (1 + rest) * vn * dy;
    capSpeed(b);
  }
  return true;
}

export function collideWall(b, wall) {
  return collideSegment(b, wall.x1, wall.y1, wall.x2, wall.y2, wall.rest ?? WALL_REST);
}

export function stepBall(b, dt) {
  b.vy += GRAVITY * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  capSpeed(b);
  b.trail.push({ x: b.x, y: b.y });
  if (b.trail.length > 14) b.trail.shift();
  if (b.cool > 0) b.cool -= dt;
}

export function stepBalls(balls, dt, collide) {
  const sub = STEP / SUBSTEPS;
  for (let i = 0; i < SUBSTEPS; i++) {
    for (const b of balls) {
      if (b.rail) continue; // rail rides move the ball along their path, not by physics
      stepBall(b, sub);
      collide(b);
    }
  }
}
