// STARDUST SALOON conductor: boots the canvas, owns the fixed-step loop,
// and hands each frame to the world step and the renderers. Thin by design —
// every system lives in its own module. ?shot=cover|play|burst|proof stages
// a screenshot; ?bot=1 lets the playtest bot play.
import { H, STEP, W } from './config.js';
import { createInput } from './input.js';
import { drawBalls } from './render-ball.js';
import { drawFlippers } from './render-flippers.js';
import { drawHud } from './render-hud.js';
import { drawProof } from './render-proof.js';
import { drawRampLabels } from './render-ramps.js';
import { drawTable } from './render-table.js';
import { createState } from './state.js';
import { stageShot } from './shots.js';
import { botInput, botTick } from './sim.js';
import { createWorld, stepWorld } from './world.js';
import { makeFlippers } from './flippers.js';
import { serveBall } from './plunger.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
// Fixed internal resolution, set once before the first draw: assigning
// canvas.width later would wipe the bitmap.
canvas.width = W;
canvas.height = H;

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') ?? 7);
const world = createWorld();
const flippers = makeFlippers();
let s = createState();
const staged = params.get('shot');
if (staged) s = stageShot(staged, seed);
else serveBall(s);

const input = createInput(canvas, {
  nudge: () => {},
  burst: () => {},
  restart: () => { s = createState(); serveBall(s); },
});
const bot = params.get('bot') === '1';

function render() {
  if (s.screen === 'proof') {
    drawProof(ctx, s);
    return;
  }
  drawTable(ctx, world, s, s.time);
  drawRampLabels(ctx, s);
  drawFlippers(ctx, flippers);
  drawBalls(ctx, s.balls);
  // Particles over the ball, under the HUD.
  for (const p of world.parts) {
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawHud(ctx, s);
  if (s.screen === 'bonus') {
    ctx.fillStyle = 'rgba(20,18,51,0.88)';
    ctx.fillRect(150, 520, 600, 300);
    ctx.strokeStyle = '#c9962e';
    ctx.lineWidth = 3;
    ctx.strokeRect(150, 520, 600, 300);
    ctx.font = '800 30px system-ui, sans-serif';
    ctx.fillStyle = '#ffe9b8';
    ctx.textAlign = 'center';
    ctx.fillText('BALL BONUS', 450, 570);
    s.bonusLines.forEach((line, i) => {
      ctx.font = '600 20px system-ui, sans-serif';
      ctx.fillStyle = '#ffe9b8';
      ctx.textAlign = 'left';
      ctx.fillText(line.label, 180, 620 + i * 34);
      ctx.textAlign = 'right';
      ctx.fillText(line.value.toLocaleString('en-US'), 720, 620 + i * 34);
    });
    ctx.font = '800 26px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('BONUS TOTAL', 180, 620 + s.bonusLines.length * 34 + 10);
    ctx.textAlign = 'right';
    ctx.fillText(s.bonusTotal.toLocaleString('en-US'), 720, 620 + s.bonusLines.length * 34 + 10);
  }
}

let acc = 0;
let last = performance.now();
let frames = 0;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  acc += dt;
  while (acc >= STEP) {
    if (!staged) {
      const inp = bot ? botInput(s, flippers) : input;
      if (bot) botTick(s);
      stepWorld(world, s, STEP, inp, flippers);
    }
    acc -= STEP;
  }
  render();
  frames += 1;
  if (staged && frames === 2) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Playtest handle: the headless runner reads the live state through this.
window.__stardust = { get state() { return s; }, world, flippers };
