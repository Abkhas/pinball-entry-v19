// Table renderer: the night sky, the saloon facade anchor, the brass rails,
// the claim banks, the tour lamps, the slingshots and the plunger lane. The
// facade is drawn as a place — lit windows, a neon sign, a water tower and
// string lights — so the dome reads as a saloon under a starry sky.
import { H, TOUR_NAMES, W } from './config.js';
import { BANKS } from './banks.js';
import { LANES } from './lanes.js';
import { lamp, pill, rr, star, text } from './draw.js';
import { BRASS, BRASS_BRIGHT, BRASS_DIM, CREAM, GOLD, INK, LAMP_FILL, SKY_BOTTOM, SKY_TOP, TABLE_EDGE, TABLE_FELT } from './palette.js';
import { RAILS } from './ramps.js';
import { LABELS } from './text.js';

// Fixed stars in the sky, seeded once so every frame matches.
const STARS = [];
{
  let seed = 1234567;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let i = 0; i < 90; i++) STARS.push({ x: 20 + rnd() * 860, y: 20 + rnd() * 300, r: 0.8 + rnd() * 1.8, tw: rnd() * Math.PI * 2 });
}

export function drawSky(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, SKY_TOP);
  g.addColorStop(0.55, SKY_BOTTOM);
  g.addColorStop(1, '#1a0f2e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (const s of STARS) {
    const a = 0.5 + 0.5 * Math.sin(time * 1.5 + s.tw);
    ctx.globalAlpha = 0.35 + 0.55 * a;
    ctx.fillStyle = '#fff6c9';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawFacade(ctx, s, time) {
  // Saloon row across the dome: buildings with lit windows, a porch, a neon
  // sign, and the water tower at the top right.
  ctx.save();
  // Back wall of the street.
  ctx.fillStyle = '#2c1a10';
  rr(ctx, 48, 120, 804, 170, 10);
  ctx.fill();
  // Lit windows: warm rectangles with cross frames.
  const windows = [90, 170, 250, 330, 560, 640];
  for (const x of windows) {
    ctx.fillStyle = '#ffd97a';
    ctx.fillRect(x, 160, 52, 66);
    ctx.fillStyle = 'rgba(60,30,8,0.85)';
    ctx.fillRect(x + 24, 160, 4, 66);
    ctx.fillRect(x, 190, 52, 4);
  }
  // The saloon itself, centre stage, with a porch roof and swinging doors.
  ctx.fillStyle = '#4a2c14';
  rr(ctx, 330, 100, 240, 190, 8);
  ctx.fill();
  ctx.fillStyle = '#6b4423';
  rr(ctx, 318, 92, 264, 26, 8);
  ctx.fill();
  // Neon SALOON sign, glowing.
  ctx.save();
  ctx.shadowColor = '#ffb347';
  ctx.shadowBlur = 18 + 6 * Math.sin(time * 2);
  text(ctx, 'SALOON', 450, 148, 34, '#ffcf6e', 'center', 800);
  ctx.restore();
  text(ctx, 'SALOON', 450, 148, 34, '#ffe9b8', 'center', 800);
  // Swinging doors.
  ctx.fillStyle = '#2c1a10';
  rr(ctx, 420, 210, 30, 80, 4);
  ctx.fill();
  rr(ctx, 452, 210, 30, 80, 4);
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.strokeRect(420, 210, 30, 80);
  ctx.strokeRect(452, 210, 30, 80);
  // Water tower, top right: legs, tank, roof.
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(712, 250);
  ctx.lineTo(700, 130);
  ctx.moveTo(788, 250);
  ctx.lineTo(800, 130);
  ctx.moveTo(706, 190);
  ctx.lineTo(794, 190);
  ctx.stroke();
  ctx.fillStyle = '#7a5a30';
  rr(ctx, 692, 78, 116, 62, 10);
  ctx.fill();
  ctx.fillStyle = '#5c421f';
  ctx.beginPath();
  ctx.moveTo(688, 82);
  ctx.lineTo(750, 52);
  ctx.lineTo(812, 82);
  ctx.closePath();
  ctx.fill();
  text(ctx, 'WATER', 750, 102, 15, CREAM, 'center', 800);
  text(ctx, 'TOWER', 750, 122, 15, CREAM, 'center', 800);
  // String lights arcing under the facade.
  for (let i = 0; i <= 24; i++) {
    const x = 60 + (i / 24) * 780;
    const y = 296 + Math.sin((i / 24) * Math.PI) * 14;
    lamp(ctx, x, y, 4, 2);
  }
  ctx.restore();
}

function drawRails(ctx, s) {
  for (const [key, rail] of Object.entries(RAILS)) {
    const glow = key === 'train' ? s.trainGlow : key === 'coach' ? s.coachGlow : s.towerGlow;
    ctx.save();
    ctx.strokeStyle = glow > 0.3 ? BRASS_BRIGHT : BRASS_DIM;
    ctx.lineWidth = 7;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    rail.path.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    ctx.strokeStyle = '#3a2417';
    ctx.lineWidth = 3;
    ctx.beginPath();
    rail.path.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    // Lit chevrons along the rail so the ride reads as a ride.
    ctx.fillStyle = glow > 0.3 ? '#fff3b0' : '#c9962e';
    for (let i = 1; i < rail.path.length - 1; i++) {
      const [x, y] = rail.path[i];
      ctx.beginPath();
      ctx.moveTo(x, y - 7);
      ctx.lineTo(x + 7, y + 5);
      ctx.lineTo(x - 7, y + 5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawBanks(ctx, s) {
  for (const [bank, def] of Object.entries(BANKS)) {
    const lit = s.banks[bank];
    text(ctx, def.label, def.targets[0].x, def.targets[0].y - 36, 14, CREAM, 'center', 800);
    def.targets.forEach((t, i) => {
      const level = lit[i] ? 2 : 0;
      rr(ctx, t.x - 20, t.y - 20, 40, 40, 6);
      ctx.fillStyle = LAMP_FILL[level];
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = level ? BRASS_BRIGHT : BRASS_DIM;
      ctx.stroke();
      if (lit[i]) {
        ctx.beginPath();
        ctx.arc(t.x, t.y, 26, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,201,60,0.35)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      text(ctx, '★', t.x, t.y + 1, 20, lit[i] ? INK : '#6b4d16', 'center', 800);
    });
    // Completion pips under the bank.
    for (let c = 0; c < 3; c++) {
      lamp(ctx, def.targets[1].x - 24 + c * 24, def.targets[1].y + 38, 5, s.bankCompletions[bank] > c ? 3 : 0);
    }
  }
}

function drawTour(ctx, s) {
  // Brass rail across the mid-lower table with five big lamps — the ladder.
  const xs = [180, 315, 450, 585, 720];
  const y = 980;
  ctx.save();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(150, y);
  ctx.lineTo(750, y);
  ctx.stroke();
  ctx.strokeStyle = BRASS_DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, y + 8);
  ctx.lineTo(750, y + 8);
  ctx.stroke();
  text(ctx, LABELS.tour, 450, y - 52, 15, CREAM, 'center', 800);
  xs.forEach((x, i) => {
    const lit = s.tour[i];
    const level = lit ? (s.wizardLit && i === 4 ? 3 : 2) : 0;
    lamp(ctx, x, y, 17, level);
    text(ctx, String(i + 1), x, y, 16, lit ? INK : '#8a6420', 'center', 800);
    const short = TOUR_NAMES[i] === 'ASSAY OFFICE' ? 'ASSAY' : TOUR_NAMES[i];
    text(ctx, short, x, y + 34, 12, lit ? '#ffe9b8' : '#a8854a', 'center', 700);
  });
  ctx.restore();
}

function drawSlings(ctx, slings) {
  for (const sl of slings) {
    ctx.save();
    // Thick rounded body: a fat capsule along the face, with a highlight.
    ctx.strokeStyle = '#7a5a20';
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sl.x1, sl.y1);
    ctx.lineTo(sl.x2, sl.y2);
    ctx.stroke();
    ctx.strokeStyle = sl.lit > 0 ? '#ffd97a' : '#c9962e';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(sl.x1, sl.y1);
    ctx.lineTo(sl.x2, sl.y2);
    ctx.stroke();
    ctx.strokeStyle = '#ffe9b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sl.x1, sl.y1 - 8);
    ctx.lineTo(sl.x2, sl.y2 - 8);
    ctx.stroke();
    // Steel posts at both ends.
    for (const p of sl.posts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = '#d8d8d8';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#5a5a5a';
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawTable(ctx, world, s, time) {
  drawSky(ctx, time);
  // Table felt inside the dome.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(20, 430);
  ctx.lineTo(20, 1340);
  ctx.lineTo(880, 1340);
  ctx.lineTo(880, 430);
  ctx.closePath();
  ctx.fillStyle = TABLE_FELT;
  ctx.fill();
  ctx.strokeStyle = TABLE_EDGE;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  drawRails(ctx, s);
  drawFacade(ctx, s, time);

  // Bumpers: five-pointed stars, lit when flashing.
  for (const bp of world.bumpers) {
    const flash = bp.flash > 0;
    ctx.save();
    if (flash) {
      ctx.shadowColor = '#ffd97a';
      ctx.shadowBlur = 24;
    }
    star(ctx, bp.x, bp.y, bp.r, 5, flash ? '#ffe9b8' : '#c9962e', '#6b4d16');
    ctx.restore();
    text(ctx, '★', bp.x, bp.y + 1, 22, INK, 'center', 800);
  }

  // Spinner: a vertical bar that spins.
  const sp = world.spinner;
  ctx.save();
  ctx.translate(sp.x, sp.y);
  ctx.rotate(sp.angle);
  rr(ctx, -6, -sp.half, 12, sp.half * 2, 6);
  ctx.fillStyle = '#e0452f';
  ctx.fill();
  ctx.strokeStyle = '#ffd97a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  text(ctx, 'SPINNER', sp.x, sp.y - sp.half - 16, 12, CREAM, 'center', 700);

  // Lanes G O L D.
  for (const lane of LANES) {
    const lit = s.lanes[lane.key];
    lamp(ctx, lane.x, lane.y, 13, lit ? 2 : 0);
    text(ctx, lane.key, lane.x, lane.y, 14, lit ? INK : '#8a6420', 'center', 800);
  }

  drawBanks(ctx, s);
  drawTour(ctx, s);

  // Fairness pill: gold survives the drain.
  pill(ctx, 450, 1062, 640, 34, 'rgba(28,15,8,0.85)', BRASS);
  text(ctx, LABELS.fairness, 450, 1063, 15, '#ffe9b8', 'center', 700);

  drawSlings(ctx, world.slings);

  // Plunger lane: channel, spring and the charge meter.
  ctx.save();
  ctx.fillStyle = '#241505';
  ctx.fillRect(830, 430, 46, 910);
  ctx.strokeStyle = BRASS_DIM;
  ctx.lineWidth = 2;
  ctx.strokeRect(830, 430, 46, 910);
  ctx.fillStyle = '#c9962e';
  ctx.fillRect(846, 1180, 16, 150);
  text(ctx, 'PLUNGE', 853, 1160, 11, CREAM, 'center', 700);
  ctx.restore();

  // Drain label.
  text(ctx, 'DRAIN', 450, 1368, 13, '#a8854a', 'center', 700);
}
