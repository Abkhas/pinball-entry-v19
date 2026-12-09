// The three rail rides — each a real ride with state, not a sensor. When the
// ball enters a ride's gate with enough upward speed it is captured onto the
// rail and travels its drawn path; at the end it is released with a kick and
// paid. GOLD TRAIN rides the saloon roof (3rd ride pays the GOLD BONUS),
// STAGECOACH loops the left side gathering starlight, WATER TOWER is the top
// capture that banks the tour step and lights the wizard path.
import { PTS, STAR_COACH_RIDE, STAR_TOWER_RIDE, STAR_TRAIN_RIDE } from './config.js';
import { addStarlight } from './starlight.js';
import { awardPoints } from './scoring.js';
import { lightNextStop } from './tour.js';

export const RAILS = {
  train: {
    name: 'GOLD TRAIN',
    entry: { x: 760, y: 980, r: 42 },
    path: [
      [760, 980], [800, 700], [770, 420], [640, 220], [450, 150], [280, 210], [230, 360],
    ],
    exitV: { vx: -260, vy: 320 },
  },
  coach: {
    name: 'STAGECOACH',
    entry: { x: 150, y: 980, r: 42 },
    path: [
      [150, 980], [120, 700], [170, 430], [330, 250], [520, 200], [650, 300], [620, 470],
    ],
    exitV: { vx: 240, vy: 380 },
  },
  tower: {
    name: 'WATER TOWER',
    entry: { x: 450, y: 320, r: 40 },
    path: [
      [450, 320], [600, 250], [720, 340], [730, 520], [660, 640],
    ],
    exitV: { vx: -200, vy: 420 },
  },
};

function pathPoint(path, t) {
  const segs = path.length - 1;
  const ft = Math.max(0, Math.min(1, t)) * segs;
  const i = Math.min(segs - 1, Math.floor(ft));
  const f = ft - i;
  return {
    x: path[i][0] + (path[i + 1][0] - path[i][0]) * f,
    y: path[i][1] + (path[i + 1][1] - path[i][1]) * f,
  };
}

export function tryRampEntry(b, s) {
  if (b.rail || b.cool > 0) return;
  for (const [key, rail] of Object.entries(RAILS)) {
    const d = Math.hypot(b.x - rail.entry.x, b.y - rail.entry.y);
    if (d < rail.entry.r && b.vy < -180) {
      b.rail = key;
      b.railT = 0;
      b.vx = 0;
      b.vy = 0;
      return;
    }
  }
}

export function stepRail(b, s, dt) {
  if (!b.rail) return;
  const rail = RAILS[b.rail];
  b.railT += dt / 1.1; // a ride takes about 1.1 seconds
  const p = pathPoint(rail.path, b.railT);
  b.x = p.x;
  b.y = p.y;
  if (b.railT >= 1) {
    const key = b.rail;
    b.rail = null;
    b.railT = 0;
    b.vx = rail.exitV.vx;
    b.vy = rail.exitV.vy;
    b.cool = 0.3;
    rideReward(s, key);
  }
}

export function rideReward(s, key) {
  if (key === 'train') {
    s.trainRides += 1;
    s.trainGlow = 1;
    awardPoints(s, PTS.trainRide, 'GOLD TRAIN');
    addStarlight(s, STAR_TRAIN_RIDE);
    s.events.push({ text: 'GOLD TRAIN +10,000', t: 1.0 });
    if (s.trainRides % 3 === 0) {
      awardPoints(s, PTS.trainBonus, 'GOLD BONUS');
      s.events.push({ text: 'GOLD BONUS +25,000', t: 1.4 });
    }
  } else if (key === 'coach') {
    s.coachRides += 1;
    s.coachGlow = 1;
    awardPoints(s, PTS.coachRide, 'STAGECOACH');
    addStarlight(s, STAR_COACH_RIDE);
    s.events.push({ text: 'STAGECOACH +10,000', t: 1.0 });
  } else if (key === 'tower') {
    s.towerRides += 1;
    s.towerGlow = 1;
    awardPoints(s, s.wizard ? PTS.wizardRide : PTS.towerRide, 'WATER TOWER');
    addStarlight(s, STAR_TOWER_RIDE);
    lightNextStop(s);
    if (s.wizard) {
      s.wizardHits += 1;
      s.events.push({ text: 'SHOWDOWN HIT +100,000', t: 1.0 });
      if (s.wizardHits >= 3) {
        awardPoints(s, PTS.wizardJackpot, 'HIGH NOON JACKPOT');
        s.events.push({ text: 'HIGH NOON JACKPOT +500,000', t: 1.6 });
        s.wizardHits = 0;
      }
    } else {
      s.events.push({ text: 'WATER TOWER +15,000', t: 1.0 });
    }
    if (s.towerRides >= 3 && s.locks < 3) {
      s.locks += 1;
      awardPoints(s, PTS.lock, 'NUGGET LOCKED');
      s.events.push({ text: `GOLD LOCKED ${s.locks}/3`, t: 1.2 });
    }
  }
}
