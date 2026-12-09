// Whiff-stepping multiplier: it steps UP on aimed shots (bank targets, ramp
// entries, lanes, spinner) and DOWN on a whiff — never a hidden-timer decay.
// A whiff is a ball that falls past the slingshots to the flipper zone having
// scored nothing since it last left the flippers.
export function noteScored(s) {
  s.scoredSinceFlipper = true;
}

export function noteFlipperTouch(s) {
  s.lastFlipperTouch = s.time;
}

export function stepWhiff(s, balls) {
  for (const b of balls) {
    if (b.rail) continue;
    if (b.y > 1120 && b.vy > 0 && !s.scoredSinceFlipper && s.time - s.lastFlipperTouch > 1.5) {
      if (s.multiplier > 1) {
        s.multiplier -= 1;
        s.events.push({ text: `WHIFF — MULTIPLIER DOWN TO x${s.multiplier}`, t: 1.0 });
      }
      s.lastFlipperTouch = s.time; // one step per fall, not per frame
    }
  }
}

export function stepUp(s) {
  if (s.multiplier < 5) s.multiplier += 1;
}
