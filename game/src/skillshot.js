// Skill shot: a fresh launch that rides the orbit all the way around and
// drops through the top lanes without touching a flipper pays 25,000. The
// shot is armed on every serve and disarms on the first flipper touch.
import { PTS } from './config.js';
import { awardPoints } from './scoring.js';

export function armSkillShot(s) {
  s.skillShotArmed = true;
  s.skillShotWon = false;
}

export function checkSkillShot(s, ball) {
  if (!s.skillShotArmed || s.skillShotWon) return;
  // The ball has come all the way around the orbit and is falling past the
  // lanes without a flipper having touched it.
  if (ball.y > 420 && ball.y < 700 && ball.vy > 0 && ball.x < 800) {
    s.skillShotWon = true;
    s.skillShotArmed = false;
    awardPoints(s, PTS.skillShot, 'SKILL SHOT');
    s.events.push({ text: 'SKILL SHOT +25,000', t: 1.4 });
  }
}

export function disarmSkillShot(s) {
  s.skillShotArmed = false;
}
