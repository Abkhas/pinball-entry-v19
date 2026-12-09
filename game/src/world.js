// The world step: one frame of play. Flippers advance, balls integrate
// against the walls and the hardware, sensors fire the systems, and the drain
// ends the ball. Every system is called exactly once per frame, in this order.
import { BALL_R, DRAIN_Y, STEP } from './config.js';
import { BUMPERS, stepBumpers } from './bumpers.js';
import { stepBanks } from './banks.js';
import { drainBall, nextAfterBonus } from './drain.js';
import { stepFlippers, collideFlipper } from './flippers.js';
import { checkSkillShot, disarmSkillShot } from './skillshot.js';
import { checkTour } from './tour.js';
import { noteFlipperTouch, stepWhiff } from './multiplier.js';
import { tryStartMultiball } from './multiball.js';
import { stepWizard, tryStartWizard } from './wizard.js';
import { stepLanes } from './lanes.js';
import { stepRail, tryRampEntry } from './ramps.js';
import { POSTS, buildWalls } from './walls.js';
import { collideCircle, collideWall, makeBall, stepBalls } from './physics.js';
import { SPINNER, stepSpinner } from './spinner.js';
import { makeSlings, stepSlings } from './slings.js';
import { stepTilt } from './tilt.js';
import { makePlunger, serveBall, stepPlunger } from './plunger.js';
import { burst, stepParticles } from './particles.js';
import { sfx } from './audio.js';

export function createWorld() {
  return {
    walls: buildWalls(),
    bumpers: BUMPERS.map((b) => ({ ...b, cool: 0, flash: 0 })),
    slings: makeSlings(),
    spinner: { ...SPINNER },
    plunger: makePlunger(),
    flippers: null, // set by main.js (created once, kept across frames)
    parts: [],
  };
}

export function stepWorld(world, s, dt, input, flippers) {
  s.time += dt;
  if (s.messageTimer > 0) s.messageTimer -= dt;
  if (s.flash > 0) s.flash -= dt;
  if (s.trainGlow > 0) s.trainGlow -= dt;
  if (s.coachGlow > 0) s.coachGlow -= dt;
  if (s.towerGlow > 0) s.towerGlow -= dt;
  for (const e of s.events) e.t -= dt;
  s.events = s.events.filter((e) => e.t > 0);
  stepParticles(world.parts, dt);

  if (s.screen === 'bonus') {
    s.bonusTimer -= dt;
    if (s.bonusTimer <= 0) {
      const next = nextAfterBonus(s);
      if (next === 'serve') serveBall(s);
    }
    return;
  }
  if (s.screen !== 'play') return;

  stepWizard(s, dt);
  stepTilt(s, dt);
  stepPlunger(world.plunger, s.balls, s, dt, input);
  stepFlippers(flippers, dt, s.tilted ? { left: false, right: false } : input);

  // Rail rides move the ball along their path; everything else is physics.
  for (const b of s.balls) {
    if (b.rail) stepRail(b, s, dt);
  }
  const collide = (b) => {
    for (const w of world.walls) collideWall(b, w);
    for (const p of POSTS) collideCircle(b, p.x, p.y, p.r, 0.4);
    if (collideFlipper(b, flippers.left) || collideFlipper(b, flippers.right)) {
      noteFlipperTouch(s);
      disarmSkillShot(s);
      sfx.flip();
    }
  };
  stepBalls(s.balls, dt, collide);
  stepSlings(world.slings, s.balls, s, dt);
  stepBumpers(world.bumpers, s.balls, s, dt);
  stepBanks(s.balls, s);
  stepSpinner(world.spinner, s.balls, s, dt);
  stepLanes(s.balls, s);
  for (const b of s.balls) {
    tryRampEntry(b, s);
    if (b.rail === 'tower' && s.wizardLit) tryStartWizard(s);
    checkSkillShot(s, b);
  }
  stepWhiff(s, s.balls);
  checkTour(s);
  tryStartMultiball(s);

  // Drain: a ball that falls through the flipper gap is gone.
  const drained = s.balls.filter((b) => b.y > DRAIN_Y + 18);
  if (drained.length > 0) {
    for (const b of drained) burst(world.parts, b.x, 1360, 10, '#e0452f');
    sfx.drain();
    s.balls = s.balls.filter((b) => b.y <= DRAIN_Y + 18);
    if (s.balls.length === 0) drainBall(s, world);
  }
}
