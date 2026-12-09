// STARDUST playtest: run the game with the bot for N seconds in headless
// Chromium and report page errors, failed requests, and the final state
// (score, balls served, drains, systems touched). Exits 1 on any page error.
import { chromium } from '/home/hatch/workspace/pinball-entry-v16/dev/node_modules/playwright-core/index.mjs';

const BASE = process.env.STARDUST_URL || 'http://localhost:8080/index.html';
const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;
const SECONDS = Number(process.argv[2] ?? 60);

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 900, height: 1400 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console: ${m.text()}`);
});
page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()}`));
await page.goto(`${BASE}?bot=1&seed=7`, { waitUntil: 'networkidle' });
await page.waitForTimeout(SECONDS * 1000);
const state = await page.evaluate(() => {
  const g = window.__stardust;
  if (!g) return { noHandle: true };
  const s = g.state;
  return {
    screen: s.screen,
    score: s.score,
    gold: s.gold,
    goldEarned: s.goldEarned,
    starlight: s.starlight,
    ballsLeft: s.ballsLeft,
    ballNumber: s.ballNumber,
    ballsLive: s.balls.length,
    multiplier: s.multiplier,
    tourLit: s.tour.filter(Boolean).length,
    bankHits: Object.values(s.banks).flat().filter(Boolean).length,
    bankCompletions: Object.values(s.bankCompletions).reduce((a, b) => a + b, 0),
    trainRides: s.trainRides,
    coachRides: s.coachRides,
    towerRides: s.towerRides,
    spinnerSpins: s.spinnerSpins,
    lanesLit: Object.values(s.lanes).filter(Boolean).length,
    locks: s.locks,
    multiball: s.multiball,
    wizardLit: s.wizardLit,
    wizard: s.wizard,
  };
});
console.log('seconds:', SECONDS);
console.log('state:', JSON.stringify(state));
console.log('errors:', errors.length ? errors.join(' | ') : 'none');
await browser.close();
if (errors.length) process.exit(1);
