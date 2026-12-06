// Every recipient, sender and dandelion state, captured from the real pages
// on the real GPU path, at 390, 768 and 1440 wide. Blow states are driven by
// real recordings through Chrome's fake microphone; nothing is staged in the
// page beyond waiting for the state to arrive.
//
//   node tools/chrome/captures.mjs <base> <outDir> [widths=390,768,1440] [only=regex]
import { mkdirSync, writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const [base, outDir, widthArg = '390,768,1440', only] = process.argv.slice(2);
const widths = widthArg.split(',').map(Number);
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const INSTAGRAM = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83 Instagram 357.0.0.25.101';
const SILENCE = '/tmp/wp/silence.wav';
const SOFT = '/tmp/wp/seeds/fs272018_-40_quiet.wav';
const MEDIUM = '/tmp/wp/seeds/fs272018_-28_quiet.wav';
const STRONG = '/tmp/wp/seeds/fs272018_-16_quiet.wav';
// The loud bed from the seed scenes, raised 14 dB to about -31 dBFS: a packed bar.
const LOUD_ROOM = '/tmp/wp/loudroom.wav';
const CAKE = '/cake?to=Maya&age=8&icing=strawberry#note=Make+it+a+big+one!+See+you+Saturday.';
const CAKE30 = '/cake?to=Maya&age=30&icing=strawberry#note=Make+it+a+big+one!+See+you+Saturday.';
const HANG = `(() => { navigator.mediaDevices.getUserMedia = () => new Promise(() => {}); })()`;
const NO_MIC = `(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('Requested device not found', 'NotFoundError')); })()`;
const SHARE_STUB = `Object.defineProperty(navigator, 'share', { configurable: true, value: () => Promise.resolve() });`;

const log = [];
let width;

async function waitFor(b, expr, ms = 15000, step = 25) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await b.evaluate(expr).catch(() => false)) return true;
    await sleep(step);
  }
  return false;
}

async function session(opts, fn) {
  const mobile = width < 1000;
  const b = await launch({ gpu: true, width, height: width === 390 ? 844 : width === 768 ? 1024 : 900, mobile, touch: mobile, ua: opts.ua ?? (mobile ? ANDROID : undefined), ...opts });
  try {
    for (const s of opts.scripts ?? []) await b.send('Page.addScriptToEvaluateOnNewDocument', { source: s });
    await fn(b);
  } catch (e) {
    log.push({ width, error: String(e) });
    console.log(width, 'ERROR', e.message);
  } finally {
    await b.close();
  }
}

async function shot(b, name, extra = {}) {
  const dir = `${outDir}/${width}`;
  mkdirSync(dir, { recursive: true });
  await b.shot(`${dir}/${name}.png`, extra.full ?? false);
  const state = await b.evaluate(`(window.__cake && __cake.state) || (window.__dandelion && __dandelion.state) || location.pathname`).catch(() => null);
  log.push({ width, name, state, ...extra.note });
  console.log(width, name, state, extra.note ? JSON.stringify(extra.note) : '');
  if (process.env.CONTRAST && !extra.full) await textBackdrop(b, `${dir}/${name}`);
}

// For text drawn over the canvas, which contrast.mjs can't measure: list every
// visible text run with its colour, then capture the same frame with all text
// made transparent, so tools/chrome/canvas-contrast.py can read the pixels
// actually behind each run.
const COLLECT = `(() => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n.textContent.trim();
    if (!t) continue;
    const el = n.parentElement;
    if (!el || el.closest('[hidden], .visually-hidden, [aria-hidden="true"]')) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    let op = 1;
    for (let e = el; e; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
    if (op < 0.05) continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    const rects = [...r.getClientRects()].filter((q) => q.width > 1 && q.height > 1 && q.bottom > 0 && q.top < innerHeight).map((q) => [q.left, q.top, q.width, q.height]);
    if (!rects.length) continue;
    const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight, 10);
    out.push({ text: t.slice(0, 48), tag: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''), color: cs.color, opacity: op, large: size >= 24 || (size >= 18.66 && weight >= 700), rects });
  }
  return { dpr: devicePixelRatio, runs: out };
})()`;

async function textBackdrop(b, path) {
  const runs = await b.evaluate(COLLECT);
  await b.evaluate(`(() => { const s = document.createElement('style'); s.id = '__hide'; s.textContent = '*, *::before, *::after { color: transparent !important; text-shadow: none !important; caret-color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; }'; document.head.append(s); return 1; })()`);
  await sleep(60);
  await b.shot(`${path}.bg.png`, false);
  await b.evaluate(`(document.getElementById('__hide').remove(), 1)`);
  writeFileSync(`${path}.text.json`, JSON.stringify(runs));
}

const SCENARIOS = {
  async 'cake-start'() {
    await session({}, async (b) => {
      await b.goto(base + CAKE, 2500);
      await shot(b, 'cake-01-start');
    });
  },
  async 'cake-asking'() {
    await session({ scripts: [HANG] }, async (b) => {
      await b.goto(base + CAKE, 2000);
      await b.tap('#start');
      await waitFor(b, `__cake.state === 'asking'`);
      await sleep(500);
      await shot(b, 'cake-02-asking');
    });
  },
  async 'cake-hint'() {
    await session({ audio: SILENCE }, async (b) => {
      await b.goto(base + CAKE, 2000);
      await b.tap('#start');
      await waitFor(b, `__cake.state === 'listening'`);
      await sleep(250);
      await shot(b, 'cake-03-listening');
      await waitFor(b, `__cake.state === 'blow'`);
      await sleep(900);
      await shot(b, 'cake-04-hint');
    });
  },
  async 'cake-blow'() {
    await session({ audio: MEDIUM }, async (b) => {
      await b.goto(base + CAKE30, 2000);
      await b.tap('#start');
      await waitFor(b, `__cake.events.some(e => e.type === 'onset')`);
      await sleep(200);
      await shot(b, 'cake-05-bent', { note: { wind: await b.evaluate('__cake.wind') } });
      await waitFor(b, `__scene.sim.candles.some(c => c.state === 'lit' && c.meter > 0.7 * c.resistance)`, 4000, 10);
      await shot(b, 'cake-06-gutter');
      await waitFor(b, `__cake.events.some(e => e.type === 'out')`, 4000, 10);
      await sleep(450);
      await shot(b, 'cake-07-smoke', { note: { lit: await b.evaluate('__cake.lit') } });
      await waitFor(b, `__cake.events.some(e => e.type === 'all-out')`, 15000);
      await sleep(500);
      await shot(b, 'cake-08-dark');
      await waitFor(b, `__cake.state === 'done'`);
      await sleep(2600);
      await shot(b, 'cake-09-done');
    });
  },
  async 'cake-done-reduced'() {
    if (width !== 390) return;
    await session({ audio: STRONG, reduced: true }, async (b) => {
      await b.goto(base + CAKE, 2000);
      await b.tap('#start');
      await waitFor(b, `__cake.state === 'done'`, 20000);
      await sleep(3500);
      await shot(b, 'cake-09-done-reduced');
    });
  },
  async 'cake-closer'() {
    await session({ audio: LOUD_ROOM }, async (b) => {
      await b.goto(base + CAKE, 2000);
      await b.tap('#start');
      const ok = await waitFor(b, `__cake.state === 'blow' && !document.getElementById('closer').hidden`, 6000);
      await sleep(700);
      await shot(b, 'cake-13-closer', { note: { closerShown: ok } });
    });
  },
  async 'cake-denied'() {
    await session({ deny: true }, async (b) => {
      await b.goto(base + CAKE, 2000);
      await b.tap('#start');
      await waitFor(b, `__cake.state === 'hold'`);
      await sleep(400);
      await shot(b, 'cake-10-denied');
    });
  },
  async 'cake-nomic'() {
    await session({ scripts: [NO_MIC] }, async (b) => {
      await b.goto(base + CAKE, 2000);
      await b.tap('#start');
      await waitFor(b, `__cake.state === 'hold'`);
      await sleep(400);
      await shot(b, 'cake-11-nomic');
    });
  },
  async 'cake-inapp'() {
    await session({ ua: INSTAGRAM, touch: true, scripts: [`(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('Permission denied', 'NotAllowedError')); })()`] }, async (b) => {
      await b.goto(base + CAKE, 2000);
      await b.tap('#start');
      await waitFor(b, `__cake.state === 'inapp'`);
      await sleep(400);
      await shot(b, 'cake-12-inapp');
    });
  },
  async 'cake-broken'() {
    await session({}, async (b) => {
      await b.goto(`${base}/cake?age=8`, 2000);
      await shot(b, 'cake-14-broken');
      await b.goto(`${base}/404.html`, 1500);
      await shot(b, 'notfound');
    });
  },
  async make() {
    await session({ scripts: [SHARE_STUB] }, async (b) => {
      if (width >= 1000) await b.send('Browser.grantPermissions', { permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'], origin: base }).catch(() => {});
      await b.goto(`${base}/make`, 2500);
      await shot(b, 'make-01-empty', { full: true });
      await b.evaluate(`(document.getElementById('get').scrollIntoView({block:'center'}), true)`);
      await sleep(100);
      await b.tap('#get');
      await sleep(400);
      await shot(b, 'make-02-error', { full: true });
      await b.evaluate(`(scrollTo(0,0), true)`);
      for (const [sel, text] of [['#name', 'Maya'], ['#age', '30'], ['#note', 'Make it a big one! See you Saturday.']]) {
        await b.evaluate(`(document.querySelector('${sel}').scrollIntoView({block:'center'}), true)`);
        await sleep(60);
        await b.tap(sel);
        await b.send('Input.insertText', { text });
      }
      await b.evaluate(`(document.querySelector('input[name="icing"][value="pistachio"]').click(), document.activeElement.blur(), scrollTo(0,0), true)`);
      await sleep(900);
      await shot(b, 'make-03-filled', { full: true });
      await b.evaluate(`(document.getElementById('get').scrollIntoView({block:'center'}), true)`);
      await sleep(100);
      await b.tap('#get');
      await waitFor(b, `!document.getElementById('sent').hidden`, 3000);
      await sleep(400);
      await shot(b, width >= 1000 ? 'make-04-copied' : 'make-04-shared', { full: true });
    });
  },
  async 'dandelion-soft'() {
    await session({ audio: SOFT }, async (b) => {
      await b.goto(`${base}/dandelion`, 2500);
      await shot(b, 'dand-01-full');
      await b.tap('#start');
      await waitFor(b, `__dandelion.events.some(e => e.type === 'onset')`, 8000);
      const strip = width === 390;
      for (const [i, ms] of [[1, 400], [2, 600], [3, 800], [4, 1200]]) {
        await sleep(ms);
        if (strip) await shot(b, `strip-soft-${i}`, { note: { released: await b.evaluate('__dandelion.released()') } });
      }
      await sleep(2000);
      await shot(b, 'dand-02-after-soft', { note: { released: await b.evaluate('__dandelion.released()') } });
    });
  },
  async 'dandelion-strong'() {
    await session({ audio: STRONG, loop: true }, async (b) => {
      await b.goto(`${base}/dandelion`, 2500);
      await b.tap('#start');
      await waitFor(b, `__dandelion.events.some(e => e.type === 'onset')`, 8000);
      const strip = width === 390;
      for (const [i, ms] of [[1, 400], [2, 600], [3, 800], [4, 1200]]) {
        await sleep(ms);
        if (strip) await shot(b, `strip-strong-${i}`, { note: { released: await b.evaluate('__dandelion.released()') } });
        if (i === 2 && !strip) await shot(b, 'dand-03-strong-mid', { note: { released: await b.evaluate('__dandelion.released()'), inAir: await b.evaluate('__dandelion.inAir()') } });
      }
      if (width === 390) await shot(b, 'dand-03-strong-mid', { note: { released: await b.evaluate('__dandelion.released()'), inAir: await b.evaluate('__dandelion.inAir()') } });
      await waitFor(b, `__dandelion.state === 'bare'`, 20000);
      await sleep(2500);
      await shot(b, 'dand-04-bare');
      await b.tap('#grow');
      await sleep(500);
      await shot(b, 'dand-05-growing');
      await sleep(2500);
      await shot(b, 'dand-06-regrown');
    });
  },
  async 'dandelion-hold'() {
    await session({ scripts: [NO_MIC] }, async (b) => {
      await b.goto(`${base}/dandelion`, 2000);
      await b.tap('#start');
      await waitFor(b, `__dandelion.state === 'hold'`);
      await sleep(400);
      await shot(b, 'dand-07-nomic');
    });
  },
  async lab() {
    await session({ audio: MEDIUM, loop: true }, async (b) => {
      await b.goto(`${base}/lab`, 2000);
      await b.tap('#start').catch(() => {});
      await sleep(5200);
      await shot(b, 'lab', { full: true });
    });
  },
};

for (width of widths) {
  for (const [name, fn] of Object.entries(SCENARIOS)) {
    if (only && !new RegExp(only).test(name)) continue;
    await fn();
  }
}
writeFileSync(`${outDir}/log.json`, JSON.stringify(log, null, 2));
