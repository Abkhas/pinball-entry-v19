// Playtest bot: plays the game the way a person would — charges the plunger,
// fires a flipper when the ball drops toward it, buys a starlight burst when
// it can afford one. Used by the headless playtest, never by the judge.
import { buyStarlightBurst } from './economy.js';

export function botInput(s, flippers) {
  const input = { left: false, right: false, plunge: false };
  const ball = s.balls.find((b) => !b.rail);
  if (!ball) return input;
  // Plunger: charge and release.
  if (ball.x > 826 && ball.y > 1150) {
    input.plunge = true;
    if (Math.random() < 0.02) input.plunge = false;
    return input;
  }
  // Flippers: fire when the ball is falling toward the flipper on that side,
  // and rescue a dead ball resting low on the flippers by flipping under it.
  if (ball.y > 1080 && ball.y < 1310) {
    if (ball.vy > 60 || Math.hypot(ball.vx, ball.vy) < 150) {
      if (ball.x < 450) input.left = true;
      else input.right = true;
    }
  }
  return input;
}

export function botTick(s) {
  if (s.gold >= 50 && s.starlight < 75 && Math.random() < 0.05) buyStarlightBurst(s);
}
