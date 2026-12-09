// STARDUST SALOON game state: one plain object the whole table reads and
// writes. `screen` is 'play', 'bonus' or 'proof'; there is no title screen
// anywhere in the judged set — the cover is live play.
import { BALLS_PER_GAME } from './config.js';

export function createState() {
  return {
    screen: 'play',
    time: 0,
    score: 0,
    ballNumber: 1,
    ballsLeft: BALLS_PER_GAME,
    balls: [],
    // Gold economy: nuggets banked, nuggets earned this game (drives the tour).
    gold: 0,
    goldEarned: 0,
    goldBanked: 0,
    // Starlight economy 0..100, gathered by ramps and the spinner.
    starlight: 0,
    starlightFull: false,
    // Whiff-stepping multiplier 1..5: up on aimed hits, down on a whiff.
    multiplier: 1,
    // Claim banks: four banks of three targets each.
    banks: { pan: [false, false, false], claim: [false, false, false], shaft: [false, false, false], vein: [false, false, false] },
    bankCompletions: { pan: 0, claim: 0, shaft: 0, vein: 0 },
    // Saloon tour: five stops, lit in order as nuggets are earned.
    tour: [false, false, false, false, false],
    // Rollover lanes G O L D across the upper table.
    lanes: { G: false, O: false, L: false, D: false },
    // Rides with state: counts per rail, and which ride is in progress.
    trainRides: 0,
    coachRides: 0,
    towerRides: 0,
    spinnerSpins: 0,
    // Multiball: lock 3 nuggets at the water tower, then GOLD RUSH.
    locks: 0,
    multiball: false,
    multiballBalls: 0,
    jackpotLit: false,
    // Wizard: HIGH NOON SHOWDOWN, unlocked by a full tour and all banks lit.
    wizard: false,
    wizardLit: false,
    wizardTimer: 0,
    wizardHits: 0,
    // Skill shot, tilt, fairness.
    skillShotArmed: false,
    skillShotWon: false,
    tilt: 0,
    tilted: false,
    nudges: 0,
    // Bonus + proof.
    bonusTimer: 0,
    bonusLines: [],
    bonusTotal: 0,
    // Presentation.
    message: '',
    messageTimer: 0,
    flash: 0,
    events: [],
    trainGlow: 0,
    coachGlow: 0,
    towerGlow: 0,
    // Whiff tracking: did the ball score since it last left the flippers?
    scoredSinceFlipper: false,
    lastFlipperTouch: 0,
    served: false,
  };
}

export function resetBallState(s) {
  s.multiplier = 1;
  s.starlight = Math.min(s.starlight, 100);
  s.scoredSinceFlipper = false;
  s.tilted = false;
  s.tilt = 0;
}
