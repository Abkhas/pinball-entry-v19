// Drain and ball save: when a ball falls through the gap, the bonus is
// counted and the next ball is served — or the game ends on the proof screen.
// Gold stays in the poke across a drain: the economy is never wiped by a
// lost ball, and that rule is printed on the table as a pill.
import { computeBonus } from './bonus.js';
import { endMultiball } from './multiball.js';
import { resetBallState } from './state.js';

export function drainBall(s, world) {
  s.balls = s.balls.filter((b) => b.y < 1400);
  if (s.multiball && s.balls.length > 0) return 'continue';
  if (s.multiball) endMultiball(s);
  const bonus = computeBonus(s);
  s.bonusLines = bonus.lines;
  s.bonusTotal = bonus.total;
  s.score += bonus.total;
  s.screen = 'bonus';
  s.bonusTimer = 3.2;
  return 'bonus';
}

export function nextAfterBonus(s) {
  s.ballsLeft -= 1;
  if (s.ballsLeft <= 0) {
    s.screen = 'proof';
    return 'proof';
  }
  s.ballNumber += 1;
  resetBallState(s);
  s.screen = 'play';
  return 'serve';
}
