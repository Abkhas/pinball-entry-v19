// Tiny WebAudio bleeps: a flipper snap, a bumper ring, a bank chime, a
// jackpot arpeggio. Silent in headless runs — every call is guarded.
let ctx = null;

function ac() {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, dur, type, vol) {
  const c = ac();
  if (!c) return;
  try {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type || 'square';
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.04, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + dur);
  } catch {
    // Audio is decoration; a failure never stops the game.
  }
}

export const sfx = {
  flip() { tone(220, 0.06, 'square', 0.05); },
  bumper() { tone(660, 0.09, 'sine', 0.06); },
  bank() { tone(880, 0.12, 'triangle', 0.06); tone(1320, 0.14, 'triangle', 0.04); },
  rail() { tone(520, 0.1, 'sawtooth', 0.04); tone(780, 0.12, 'sawtooth', 0.04); },
  jackpot() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.18, 'triangle', 0.07), i * 90)); },
  drain() { tone(160, 0.3, 'sine', 0.05); },
};
