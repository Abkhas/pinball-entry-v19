// STARDUST probe: sample the live ball position and score every 500ms so a
// stuck ball or a dead orbit shows up as a flat trace.
import { chromium } from '/home/hatch/workspace/pinball-entry-v16/dev/node_modules/playwright-core/index.mjs';

const BASE = process.env.STARDUST_URL || 'http://localhost:8080/index.html';
const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;
const SECONDS = Number(process.argv[2] ?? 30);
const QUERY = process.argv[3] ?? '?bot=1&seed=7';

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 900, height: 1400 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
await page.goto(`${BASE}${QUERY}`, { waitUntil: 'networkidle' });
for (let i = 0; i < SECONDS * 2; i++) {
  await page.waitForTimeout(500);
  const snap = await page.evaluate(() => {
    const g = window.__stardust;
    if (!g) return { noHandle: true };
    const s = g.state;
    const b = s.balls[0];
    return {
      t: Math.round(s.time * 10) / 10,
      score: s.score,
      ball: b ? `${Math.round(b.x)},${Math.round(b.y)} v${Math.round(b.vy)} rail=${b.rail || '-'}` : 'none',
      balls: s.balls.length,
      ballNo: s.ballNumber,
      screen: s.screen,
      ev: s.events.length ? s.events[s.events.length - 1].text : '',
    };
  });
  console.log(JSON.stringify(snap));
}
console.log('errors:', errors.length ? errors.join(' | ') : 'none');
await browser.close();
