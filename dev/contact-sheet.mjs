// STARDUST contact sheet: the judge sees the cover fitted inside 768x480 on
// top and the others in a row beneath it, each in a smaller cell. This
// renders that exact layout so a ball that cannot be found in under a second
// shows up here first.
import { chromium } from '/home/hatch/workspace/pinball-entry-v16/dev/node_modules/playwright-core/index.mjs';
import { readFileSync, writeFileSync } from 'node:fs';

const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;
const b64 = (f) => readFileSync(`screenshots/${f}`).toString('base64');
const html = `<!doctype html><html><body style="margin:0;background:#141233">
<div style="width:768px;margin:0 auto;text-align:center">
<img src="data:image/jpeg;base64,${b64('1-cover.jpg')}" style="height:480px;display:inline-block">
<div style="display:flex;justify-content:center">
<img src="data:image/jpeg;base64,${b64('2-play.jpg')}" style="width:240px;display:block">
<img src="data:image/jpeg;base64,${b64('3-burst.jpg')}" style="width:240px;display:block">
<img src="data:image/jpeg;base64,${b64('4-proof.jpg')}" style="width:240px;display:block">
</div></div></body></html>`;
writeFileSync('/tmp/stardust-contact.html', html);
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 768, height: 900 } });
await page.goto('file:///tmp/stardust-contact.html', { waitUntil: 'load' });
await page.waitForTimeout(500);
await page.screenshot({ path: 'dev/contact-sheet.jpg', type: 'jpeg', quality: 82 });
await browser.close();
console.log('contact sheet written: dev/contact-sheet.jpg');
