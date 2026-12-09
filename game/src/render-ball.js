// The ball: a glowing gold nugget with a light trail — the brightest object
// on the table in every shot, findable in under a second at thumbnail size.
// A soft shadow grounds it on the felt.
import { BALL_R } from './config.js';

export function drawBall(ctx, b) {
  // Trail: fading gold ghosts behind the ball.
  for (let i = 0; i < b.trail.length; i++) {
    const t = b.trail[i];
    const a = (i / b.trail.length) * 0.35;
    ctx.beginPath();
    ctx.arc(t.x, t.y, BALL_R * (0.4 + 0.6 * (i / b.trail.length)), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,217,122,${a})`;
    ctx.fill();
  }
  // Shadow, offset down-right.
  ctx.beginPath();
  ctx.ellipse(b.x + 5, b.y + 8, BALL_R * 0.9, BALL_R * 0.55, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fill();
  // The nugget itself: bright radial gold with a hot core.
  const g = ctx.createRadialGradient(b.x - 4, b.y - 5, 1, b.x, b.y, BALL_R + 2);
  g.addColorStop(0, '#fffbe0');
  g.addColorStop(0.45, '#ffd97a');
  g.addColorStop(1, '#b97e1a');
  ctx.beginPath();
  ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fff3b0';
  ctx.stroke();
  // Halo so the ball pops against the dark felt.
  ctx.beginPath();
  ctx.arc(b.x, b.y, BALL_R + 6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,217,122,0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();
}

export function drawBalls(ctx, balls) {
  for (const b of balls) drawBall(ctx, b);
}
