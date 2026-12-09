// Plunger: hold to charge, release to launch. A full charge is strong enough
// to ride the orbit all the way around; a soft launch drops the ball into the
// upper lanes. The ball is served into the lane and the skill shot is armed.
import { PLUNGER_BOTTOM, PLUNGER_TOP, PLUNGER_X } from './config.js';
import { makeBall } from './physics.js';
import { armSkillShot } from './skillshot.js';

export function makePlunger() {
  return { charge: 0, charging: false };
}

export function serveBall(s) {
  const b = makeBall(PLUNGER_X, PLUNGER_BOTTOM - 20);
  b.served = true;
  s.balls = [b];
  s.served = true;
  armSkillShot(s);
  return b;
}

export function stepPlunger(plunger, balls, s, dt, input) {
  // Only a ball resting in the lane can be plunged: a launched ball still
  // rising through the lane (|vy| large) must not be re-pinned on the next
  // frame, or the launch would be cancelled before it leaves the floor.
  const ball = balls.find((b) => b.x > 826 && b.y > PLUNGER_TOP && Math.abs(b.vy) < 120);
  if (!ball) {
    plunger.charging = false;
    plunger.charge = 0;
    return;
  }
  if (input.plunge) {
    plunger.charging = true;
    plunger.charge = Math.min(1, plunger.charge + dt * 1.4);
    ball.y = PLUNGER_BOTTOM - 20;
    ball.vx = 0;
    ball.vy = 0;
  } else if (plunger.charging) {
    plunger.charging = false;
    const charge = plunger.charge;
    // Full charge clears the orbit; even a half charge reaches the top.
    ball.vy = -(1250 + charge * 1150);
    ball.vx = -30;
    plunger.charge = 0;
    s.events.push({ text: charge > 0.8 ? 'FULL PLUNGE' : 'LAUNCH', t: 0.7 });
  }
}
