// Keyboard and mouse input: Z / left flipper, / / right flipper, Space or
// Down to charge the plunger, N to nudge, B to buy a starlight burst.
export function createInput(canvas, hooks) {
  const input = { left: false, right: false, plunge: false };
  const keys = { KeyZ: 'left', ArrowLeft: 'left', Slash: 'right', ArrowRight: 'right', Space: 'plunge', ArrowDown: 'plunge' };

  function down(e) {
    const k = keys[e.code];
    if (k) {
      input[k] = true;
      e.preventDefault();
    }
    if (e.code === 'KeyN' && hooks.nudge) hooks.nudge(-1);
    if (e.code === 'KeyB' && hooks.burst) hooks.burst();
    if (e.code === 'KeyR' && hooks.restart) hooks.restart();
  }
  function up(e) {
    const k = keys[e.code];
    if (k) {
      input[k] = false;
      e.preventDefault();
    }
  }
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);

  // Mouse / touch: left half fires the left flipper, right half the right.
  function press(e) {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    if (x < 0.5) input.left = true;
    else input.right = true;
  }
  function release(e) {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    if (x < 0.5) input.left = false;
    else input.right = false;
  }
  canvas.addEventListener('pointerdown', press);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  return input;
}
