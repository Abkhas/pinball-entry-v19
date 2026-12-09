// STARDUST proof probe: force the last ball to drain and confirm the game
// reaches the bonus screen and then the proof screen with the ledger.
import { chromium } from '/home/hatch/workspace/pinball-entry-v16/dev/node_modules/playwright-core/index.mjs';

const BASE = process.env.STARDUST_URL || 'http://localhost:8080/index.html';
const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 900, height: 1400 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
await page.goto(`${BASE}?bot=1&seed=7`, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
// Last ball: set up ball 3 with one ball left, then drop it through the drain.
await page.evaluate(() => {
  const s = window.__stardust.state;
  s.ballNumber = 3;
  s.ballsLeft = 1;
  s.score = 500000;
  if (s.balls[0]) { s.balls[0].x = 450; s.balls[0].y = 1390; s.balls[0].vy = 500; }
});
await page.waitForTimeout(1000);
const mid = await page.evaluate(() => {
  const s = window.__stardust.state;
  return { screen: s.screen, bonusTotal: s.bonusTotal, lines: s.bonusLines.length };
});
console.log('after drain:', JSON.stringify(mid));
await page.waitForTimeout(3500);
const end = await page.evaluate(() => {
  const s = window.__stardust.state;
  return { screen: s.screen, score: s.score, ballsLeft: s.ballsLeft };
});
console.log('after bonus:', JSON.stringify(end));
console.log('errors:', errors.length ? errors.join(' | ') : 'none');
await browser.close();
if (end.screen !== 'proof') process.exit(1);
