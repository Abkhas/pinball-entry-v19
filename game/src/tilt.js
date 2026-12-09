// Tilt: nudging is allowed, but three hard nudges in one ball tilts the
// table — flippers go dead for the rest of the ball and the bonus is lost.
export function stepTilt(s, dt) {
  if (s.tilt > 0) s.tilt = Math.max(0, s.tilt - dt * 0.4);
}

export function nudge(s, dx) {
  if (s.tilted) return;
  s.tilt += 0.4;
  s.nudges += 1;
  if (s.tilt >= 1.2) {
    s.tilted = true;
    s.events.push({ text: 'TILT — FLIPPERS DEAD', t: 1.6 });
  }
}
