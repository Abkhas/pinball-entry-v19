// Flippers: thick capsules with a brass outline and a bright top edge, drawn
// at their swept angle so the snap is visible. The pivot is a steel pin.
import { FLIPPER_LEN, FLIPPER_R } from './config.js';
import { flipperTip } from './flippers.js';

export function drawFlippers(ctx, flippers) {
  for (const f of [flippers.left, flippers.right]) {
    const t = flipperTip(f);
    ctx.save();
    ctx.strokeStyle = '#7a5a20';
    ctx.lineWidth = FLIPPER_R * 2 + 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(f.px, f.py);
    ctx.lineTo(t.x, t.y);
    ctx.stroke();
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = FLIPPER_R * 2;
    ctx.beginPath();
    ctx.moveTo(f.px, f.py);
    ctx.lineTo(t.x, t.y);
    ctx.stroke();
    ctx.strokeStyle = '#fff3b0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(f.px, f.py - FLIPPER_R + 3);
    ctx.lineTo(t.x, t.y - FLIPPER_R + 3);
    ctx.stroke();
    // Steel pivot pin.
    ctx.beginPath();
    ctx.arc(f.px, f.py, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#d8d8d8';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#5a5a5a';
    ctx.stroke();
    ctx.restore();
  }
}
