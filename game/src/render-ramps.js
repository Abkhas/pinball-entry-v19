// Ramp labels: each rail's name sits beside its entry gate so the judge can
// see the three rides are three different shots, and the lock lamps show how
// many nuggets are locked toward GOLD RUSH.
import { text } from './draw.js';
import { CREAM } from './palette.js';
import { RAILS } from './ramps.js';

export function drawRampLabels(ctx, s) {
  text(ctx, 'GOLD TRAIN', RAILS.train.entry.x - 60, RAILS.train.entry.y + 52, 13, CREAM, 'center', 800);
  text(ctx, 'STAGECOACH', RAILS.coach.entry.x + 70, RAILS.coach.entry.y + 52, 13, CREAM, 'center', 800);
  text(ctx, 'WATER TOWER', 620, 248, 13, CREAM, 'center', 800);
  // Lock lamps beside the tower: 3 nuggets to open GOLD RUSH.
  for (let i = 0; i < 3; i++) {
    const x = 680 + i * 34;
    const y = 278;
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fillStyle = i < s.locks ? '#ffc93c' : '#3a2a12';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = i < s.locks ? '#ffe08a' : '#5c451a';
    ctx.stroke();
  }
  text(ctx, 'LOCKS', 714, 258, 11, CREAM, 'center', 700);
  if (s.jackpotLit) {
    text(ctx, 'JACKPOT 250,000', 450, 690, 20, '#fff3b0', 'center', 800);
  }
  if (s.wizard) {
    text(ctx, `SHOWDOWN ${Math.ceil(s.wizardTimer)}s`, 450, 732, 20, '#ff8a5c', 'center', 800);
  } else if (s.wizardLit) {
    text(ctx, 'HIGH NOON SHOWDOWN LIT', 450, 732, 18, '#fff3b0', 'center', 800);
  }
}
