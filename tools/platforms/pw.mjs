// Firefox and WebKit (Playwright builds) on the real pages: what each engine
// applies when asked to turn voice processing off, that a non-breath fake mic
// never triggers, and that hold-to-blow (pointer and keyboard) finishes the
// cake and clears the dandelion with the mic denied or missing.
// Never touches a real microphone: Firefox uses its fake stream, WebKit its
// mock capture device. Usage: node tools/platforms/pw.mjs <base> <outDir>
import { firefox, webkit } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:5394';
const out = process.argv[3] ?? '/tmp/wp/pw';
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];

async function until(page, fn, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await page.evaluate(fn)) return true;
    await sleep(100);
  }
  return false;
}

function launch(name, mic) {
  if (name === 'firefox') {
    return firefox.launch({
      firefoxUserPrefs: {
        'media.navigator.streams.fake': true,
        'media.navigator.permission.disabled': mic === 'grant',
        'permissions.default.microphone': mic === 'grant' ? 1 : 2,
        'media.autoplay.default': 0,
      },
    });
  }
  return webkit.launch();
}

async function context(browser, name, mic) {
  const opts = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: false };
  if (name === 'webkit') opts.isMobile = false;
  const ctx = await browser.newContext(opts);
  if (mic === 'grant' && name === 'webkit') await ctx.grantPermissions(['microphone']);
  if (mic === 'none') {
    await ctx.addInitScript(() => {
      Object.defineProperty(navigator, 'mediaDevices', { value: undefined, configurable: true });
    });
  }
  return ctx;
}

async function run(name, mic) {
  const browser = await launch(name, mic);
  try {
    return await body(browser, name, mic);
  } finally {
    await browser.close().catch(() => {});
  }
}

async function body(browser, name, mic) {
  const ctx = await context(browser, name, mic);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  const r = { engine: name, version: browser.version(), mic, errors };
  await page.goto(`${base}/cake?to=Ana&age=8`);
  await page.waitForFunction(() => window.__cake && window.__cake.total > 0, null, { timeout: 15000 });
  r.tier = await page.evaluate(() => window.__cake.tier);
  r.webgl2 = await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'));
  await page.screenshot({ path: `${out}/${name}-${mic}-start.png` });
  await page.click('#start');
  await until(page, () => !['start', 'asking'].includes(window.__cake.state), 8000);
  r.afterTap = await page.evaluate(() => window.__cake.state);
  r.micEvent = await page.evaluate(() => (window.__cake.events.find((e) => e.type === 'mic') || {}).detail ?? null);
  r.sampleRate = await page.evaluate(() => {
    try {
      return new (window.AudioContext || window.webkitAudioContext)().sampleRate;
    } catch {
      return null;
    }
  });
  if (mic === 'grant') {
    // The fake streams are a tone or silence, never breath: nothing should fire.
    await sleep(5000);
    r.onsetsFromFakeMic = await page.evaluate(() => window.__cake.events.filter((e) => e.type === 'onset').length);
    r.litAfter5s = await page.evaluate(() => window.__cake.lit);
    await page.screenshot({ path: `${out}/${name}-${mic}-listening.png` });
  } else {
    if (r.afterTap === 'inapp') {
      r.inappHow = await page.evaluate(() => document.getElementById('inapp-how').textContent);
      await page.screenshot({ path: `${out}/${name}-${mic}-inapp.png` });
      await page.getByRole('button', { name: 'Press and hold to blow instead' }).click();
      await until(page, () => window.__cake.state === 'hold', 5000);
    }
    r.retryVisible = await page.evaluate(() => {
      const b = document.getElementById('retry');
      return !!b && !b.hidden && b.getBoundingClientRect().height > 0;
    });
    await page.screenshot({ path: `${out}/${name}-${mic}-hold.png` });
    // Pointer: press and hold the screen.
    const t0 = Date.now();
    await page.mouse.move(195, 300);
    await page.mouse.down();
    r.pointerDone = await until(page, () => window.__cake.state === 'done', 20000);
    await page.mouse.up();
    r.pointerSeconds = (Date.now() - t0) / 1000;
    await sleep(3500);
    await page.screenshot({ path: `${out}/${name}-${mic}-done.png` });
    r.wish = await page.evaluate(() => document.getElementById('wish').textContent);
    r.live = await page.evaluate(() => document.getElementById('live').textContent);
    // Keyboard: Relight, then hold Space on the Hold button.
    await page.click('#relight');
    await until(page, () => window.__cake.state === 'hold', 5000);
    await page.focus('#hold-btn');
    const t1 = Date.now();
    await page.keyboard.down('Space');
    r.keyboardDone = await until(page, () => window.__cake.state === 'done', 20000);
    await page.keyboard.up('Space');
    r.keyboardSeconds = (Date.now() - t1) / 1000;
  }
  // Dandelion: same permission state; hold clears the head.
  await page.goto(`${base}/dandelion`);
  await page.waitForFunction(() => window.__dandelion && window.__dandelion.attached() > 0, null, { timeout: 15000 });
  await page.click('#start');
  await until(page, () => !['start', 'asking'].includes(window.__dandelion.state), 8000);
  r.dandelionAfterTap = await page.evaluate(() => window.__dandelion.state);
  if (r.dandelionAfterTap === 'inapp') {
    await page.getByRole('button', { name: 'Press and hold to blow instead' }).click();
    await until(page, () => window.__dandelion.state === 'hold', 5000);
  }
  if (mic !== 'grant') {
    await page.mouse.move(195, 300);
    await page.mouse.down();
    await sleep(2500);
    await page.mouse.up();
    await sleep(1500);
    r.dandelionReleased = await page.evaluate(() => window.__dandelion.released());
    r.dandelionLeft = await page.evaluate(() => window.__dandelion.attached());
    await page.screenshot({ path: `${out}/${name}-${mic}-dandelion.png` });
  } else {
    await sleep(4000);
    r.dandelionReleasedByFakeMic = await page.evaluate(() => window.__dandelion.released());
  }
  return r;
}

for (const name of ['firefox', 'webkit']) {
  for (const mic of ['grant', 'deny', 'none']) {
    try {
      const r = await run(name, mic);
      results.push(r);
      console.log(JSON.stringify(r));
    } catch (e) {
      results.push({ engine: name, mic, failed: String(e).slice(0, 400) });
      console.log(name, mic, 'FAILED', String(e).slice(0, 400));
    }
  }
}
writeFileSync(`${out}/pw.json`, JSON.stringify(results, null, 2));
