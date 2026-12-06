// Hold-to-blow on the real recipient page, with the mic denied or missing,
// by touch, mouse and keyboard. Each run taps Start, lands on the hold
// screen, and holds (2.5 s hold, 0.6 s rest) until the last candle is out.
// Then the try-again line: with the mic back, it must start listening.
//
//   node tools/chrome/hold-matrix.mjs <base-url> <out.json>
import { writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const [base, out] = process.argv.slice(2);
const HOLD_MS = 2500;
const REST_MS = 600;
const LIMIT_MS = 60000;

// No microphone: getUserMedia rejects as a phone with no input does, until
// the page sets window.__micBack (the retry test).
const NO_MIC = `(() => {
  const md = navigator.mediaDevices; const real = md.getUserMedia.bind(md);
  md.getUserMedia = (c) => window.__micBack ? real(c) : Promise.reject(new DOMException('Requested device not found', 'NotFoundError'));
})()`;

async function run({ mic, input, age = 8, candles = 'year' }) {
  const b = await launch({ deny: mic === 'denied', touch: input === 'touch', gpu: true, width: 390, height: 844 });
  try {
    if (mic === 'nomic') await b.send('Page.addScriptToEvaluateOnNewDocument', { source: NO_MIC });
    await b.goto(`${base}/cake?to=Sam&age=${age}&icing=vanilla&candles=${candles}`, 1500);
    await b.tap('#start');
    for (let i = 0; i < 40; i++) {
      await sleep(100);
      if ((await b.evaluate('__cake.state')) === 'hold') break;
    }
    const screen = await b.evaluate(`({state: __cake.state, why: document.getElementById('hold-why').textContent, retryShown: !document.getElementById('retry').hidden})`);
    if (screen.state !== 'hold') return { mic, input, age, screen, error: 'no hold screen' };
    let tabs = null;
    if (input === 'keyboard') {
      // Reach the hold button with real Tab presses, as a keyboard user would.
      for (tabs = 1; tabs <= 12; tabs++) {
        await b.key('Tab', 'Tab', 'both', 9);
        if ((await b.evaluate('document.activeElement && document.activeElement.id')) === 'hold-btn') break;
      }
    }
    const t0 = Date.now();
    let holds = 0;
    let done = false;
    while (!done && Date.now() - t0 < LIMIT_MS) {
      holds++;
      if (input === 'touch') await b.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 420 }] });
      else if (input === 'mouse') { await b.mouse('mouseMoved', 195, 420); await b.mouse('mousePressed', 195, 420); }
      else await b.key(' ', 'Space', 'down', 32);
      await sleep(HOLD_MS);
      if (input === 'touch') await b.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      else if (input === 'mouse') await b.mouse('mouseReleased', 195, 420);
      else await b.key(' ', 'Space', 'up', 32);
      await sleep(REST_MS);
      done = (await b.evaluate('__cake.lit')) === 0;
    }
    for (let i = 0; i < 30 && done; i++) {
      if ((await b.evaluate('__cake.state')) === 'done') break;
      await sleep(200);
    }
    const end = await b.evaluate(`({state: __cake.state, lit: __cake.lit, total: __cake.total, allOutMs: (__cake.events.find(e => e.type === 'all-out') || {detail: null}).detail})`);
    return { mic, input, age, candles, screen, tabsToHoldBtn: tabs, holds, seconds: +((Date.now() - t0) / 1000).toFixed(1), ...end };
  } finally {
    await b.close();
  }
}

async function retry(mic) {
  const b = await launch({ deny: mic === 'denied', gpu: true, width: 390, height: 844 });
  try {
    if (mic === 'nomic') await b.send('Page.addScriptToEvaluateOnNewDocument', { source: NO_MIC });
    await b.goto(`${base}/cake?to=Sam&age=8`, 1500);
    await b.tap('#start');
    await sleep(1200);
    const before = await b.evaluate('__cake.state');
    await b.evaluate('window.__micBack = true');
    await b.tap('#retry');
    await sleep(2500);
    const after = await b.evaluate(`({state: __cake.state, mics: __cake.events.filter(e => e.type === 'mic').map(e => typeof e.detail === 'string' ? e.detail : e.detail.label)})`);
    return { retry: mic, before, ...after };
  } finally {
    await b.close();
  }
}

const results = [];
for (const mic of ['denied', 'nomic']) for (const input of ['touch', 'mouse', 'keyboard']) {
  const r = await run({ mic, input });
  console.log(JSON.stringify(r));
  results.push(r);
}
for (const age of [30, 80]) {
  const r = await run({ mic: 'nomic', input: 'keyboard', age });
  console.log(JSON.stringify(r));
  results.push(r);
}
for (const mic of ['nomic', 'denied']) {
  const r = await retry(mic);
  console.log(JSON.stringify(r));
  results.push(r);
}
writeFileSync(out, JSON.stringify(results, null, 1));
