// Android-like Chrome (Pixel UA, touch, 390 wide) with the mic denied: hold to
// blow out the cake and check navigator.vibrate is called once, when the last
// candle goes out, and that a browser without vibrate (deleted) still finishes.
// Usage: node tools/platforms/vibrate.mjs <base>
import { chromium } from 'playwright-core';
const base = process.argv[2] ?? 'http://127.0.0.1:5394';
const UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
const out = [];
for (const has of [true, false]) {
  const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA });
    await ctx.addInitScript((has) => {
      window.__vib = [];
      if (has) navigator.vibrate = (p) => (window.__vib.push({ p, lit: window.__cake ? window.__cake.lit : null, t: performance.now() }), true);
      else delete Navigator.prototype.vibrate;
    }, has);
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`${base}/cake?to=Ana&age=8`);
    await page.waitForFunction(() => window.__cake && window.__cake.total > 0, null, { timeout: 20000 });
    await page.tap('#start');
    await page.waitForFunction(() => window.__cake.state === 'hold', null, { timeout: 10000 });
    await page.focus('#hold-btn');
    await page.keyboard.down('Space');
    await page.waitForFunction(() => window.__cake.state === 'done', null, { timeout: 30000 });
    await page.keyboard.up('Space');
    await page.waitForTimeout(500);
    out.push({ vibrateExists: has, state: await page.evaluate(() => window.__cake.state), calls: await page.evaluate(() => window.__vib), errors });
  } finally {
    await browser.close().catch(() => {});
  }
}
console.log(JSON.stringify(out, null, 1));
