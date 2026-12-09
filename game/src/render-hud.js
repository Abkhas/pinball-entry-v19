// HUD: score, ball, gold, starlight and multiplier across the top strip,
// the message banner under the facade, the event feed, and the tilt meter.
// Everything is drawn inside the frame so it survives the contact sheet.
import { BALLS_PER_GAME } from './config.js';
import { pill, rr, text } from './draw.js';
import { BRASS, CREAM } from './palette.js';
import { eventFeed } from './announce.js';
import { LABELS } from './text.js';

function fmt(n) {
  return n.toLocaleString('en-US');
}

export function drawHud(ctx, s) {
  // Top strip.
  ctx.save();
  ctx.fillStyle = 'rgba(20,18,51,0.92)';
  ctx.fillRect(0, 0, 900, 56);
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(900, 56);
  ctx.stroke();
  text(ctx, LABELS.score, 70, 16, 12, '#a8854a', 'center', 700);
  text(ctx, fmt(s.score), 70, 38, 24, CREAM, 'center', 800);
  text(ctx, LABELS.ball, 450, 16, 12, '#a8854a', 'center', 700);
  text(ctx, `${s.ballNumber} / ${BALLS_PER_GAME}`, 450, 38, 24, CREAM, 'center', 800);
  text(ctx, LABELS.gold, 700, 16, 12, '#a8854a', 'center', 700);
  text(ctx, `${s.gold} GOLD`, 700, 38, 22, '#ffd97a', 'center', 800);
  text(ctx, LABELS.mult, 840, 16, 11, '#a8854a', 'center', 700);
  text(ctx, `x${s.multiplier}`, 840, 38, 22, '#fff3b0', 'center', 800);
  ctx.restore();

  // Starlight meter, left side under the HUD (the right side is the water
  // tower's — a meter there would sit on top of the tower art).
  ctx.save();
  rr(ctx, 20, 66, 150, 18, 9);
  ctx.fillStyle = 'rgba(20,18,51,0.85)';
  ctx.fill();
  ctx.fillStyle = '#3ec6b8';
  const w = (s.starlight / 100) * 146;
  if (w > 0) {
    rr(ctx, 22, 68, w, 14, 7);
    ctx.fill();
  }
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 1;
  rr(ctx, 20, 66, 150, 18, 9);
  ctx.stroke();
  text(ctx, `${LABELS.starlight} ${s.starlight}/100`, 95, 77, 11, CREAM, 'center', 700);
  ctx.restore();

  // Message banner: top centre under the HUD, clear of the facade and the
  // lanes — never across the middle of the table.
  if (s.messageTimer > 0 && s.message) {
    pill(ctx, 450, 75, Math.min(500, s.message.length * 11 + 40), 34, 'rgba(28,15,8,0.9)', BRASS);
    text(ctx, s.message, 450, 76, 16, '#ffe9b8', 'center', 700);
  }

  // Event feed, top-left under the HUD, newest last.
  const feed = eventFeed(s);
  feed.forEach((e, i) => {
    ctx.globalAlpha = 0.45 + 0.55 * (e.t / 1.4);
    text(ctx, e.text, 24, 96 + i * 22, 14, '#ffe9b8', 'left', 600);
  });
  ctx.globalAlpha = 1;

  // Tilt meter, bottom-left.
  if (s.tilt > 0.05) {
    rr(ctx, 24, 1330, 120, 12, 6);
    ctx.fillStyle = '#3a2a12';
    ctx.fill();
    ctx.fillStyle = s.tilted ? '#e0452f' : '#ffc93c';
    rr(ctx, 26, 1332, 116 * Math.min(1, s.tilt / 1.2), 8, 4);
    ctx.fill();
    text(ctx, s.tilted ? 'TILT' : 'TILT', 150, 1336, 12, s.tilted ? '#e0452f' : CREAM, 'left', 700);
  }
}
