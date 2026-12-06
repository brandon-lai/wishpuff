// The cake's ending, measured in the real page: smoke lifetime, the dark
// beat and the lights coming up, with and without reduced motion. Then the
// in-app browser screens by user agent and by behaviour.
//
//   node tools/chrome/ending-inapp.mjs <base> <out.json> [shotsDir]
import { mkdirSync, writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const [base, out, shots] = process.argv.slice(2);
if (shots) mkdirSync(shots, { recursive: true });
const NO_MIC = `(() => { const md = navigator.mediaDevices; md.getUserMedia = () => Promise.reject(new DOMException('Requested device not found', 'NotFoundError')); })()`;

async function ending(reduced) {
  const b = await launch({ gpu: true, width: 390, height: 844, reduced });
  try {
    await b.send('Page.addScriptToEvaluateOnNewDocument', { source: NO_MIC });
    await b.goto(`${base}/cake?to=Sam&age=8#note=Have+a+lovely+day`, 1500);
    await b.tap('#start');
    for (let i = 0; i < 40 && (await b.evaluate('__cake.state')) !== 'hold'; i++) await sleep(100);
    // Sample the page every frame-ish from inside it, so CDP latency doesn't blur the timings.
    await b.evaluate(`(() => { window.__samples = []; const t0 = performance.now();
      const tick = () => { window.__samples.push({ t: performance.now(), smoke: __scene.smoke.alive, beat: document.body.dataset.beat || '', state: __cake.state, room: __scene.room });
        if (performance.now() - t0 < 14000) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); return true; })()`);
    await b.mouse('mouseMoved', 195, 420);
    await b.mouse('mousePressed', 195, 420);
    await sleep(2500);
    await b.mouse('mouseReleased', 195, 420);
    await sleep(11000);
    return await b.evaluate(`(() => {
      const ev = __cake.events, s = window.__samples;
      const at = (type) => (ev.find(e => e.type === type) || {}).t ?? null;
      const outs = ev.filter(e => e.type === 'out').map(e => e.t);
      const allOut = at('all-out'), lightsUp = at('lights-up'), message = at('message');
      const firstSmoke = (s.find(x => x.smoke > 0) || {}).t ?? null;
      const lastSmoke = [...s].reverse().find(x => x.smoke > 0);
      const darkStart = (s.find(x => x.beat === 'dark') || {}).t ?? null;
      const darkEnd = darkStart === null ? null : (s.find(x => x.t > darkStart && x.beat !== 'dark') || {}).t ?? null;
      const roomFull = (s.find(x => lightsUp !== null && x.t > lightsUp && x.room >= 0.99 * Math.max(...s.map(y => y.room))) || {}).t ?? null;
      const r = (x) => x === null ? null : +(x / 1000).toFixed(2);
      return {
        outs: outs.length,
        smokeFromFirstOutS: r(firstSmoke !== null && outs.length ? lastSmoke.t - outs[0] : null),
        smokeAfterLastOutS: r(lastSmoke && outs.length ? lastSmoke.t - Math.max(...outs) : null),
        peakSmoke: Math.max(...s.map(x => x.smoke)),
        darkBeatS: r(allOut !== null && lightsUp !== null ? lightsUp - allOut : null),
        darkAttrS: r(darkStart !== null && darkEnd !== null ? darkEnd - darkStart : null),
        messageAfterLightsUpS: r(message !== null && lightsUp !== null ? message - lightsUp : null),
        roomRampS: r(roomFull !== null && lightsUp !== null ? roomFull - lightsUp : null),
        state: __cake.state,
        announced: document.getElementById('live').textContent,
        wish: document.getElementById('wish').textContent,
        note: document.getElementById('note').textContent,
      };
    })()`);
  } finally {
    await b.close();
  }
}

const UAS = {
  'instagram-ios': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83 Instagram 357.0.0.25.101 (iPhone15,3; iOS 18_1; en_US; en; scale=3.00; 1290x2796; 656463360)',
  'instagram-android': 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP2A.240805.005; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/128.0.6613.127 Mobile Safari/537.36 Instagram 346.0.0.34.108 Android (34/14; 420dpi; 1080x2400; Google/google; Pixel 8; shiba; shiba; en_US; 634108168)',
  'wkwebview-ios': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83',
  'safari-ios': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
};

// Behaviour: the in-app browser blocks the mic (a refusal with no prompt), or
// has no mediaDevices at all.
const BLOCK = `(() => { const md = navigator.mediaDevices; md.getUserMedia = () => Promise.reject(new DOMException('Permission denied', 'NotAllowedError')); })()`;
const NO_MD = `(() => { Object.defineProperty(navigator, 'mediaDevices', { value: undefined, configurable: true }); })()`;

async function inapp(label, ua, behaviour) {
  const b = await launch({ gpu: true, width: 390, height: 844, ua, touch: true });
  try {
    if (behaviour === 'blocked') await b.send('Page.addScriptToEvaluateOnNewDocument', { source: BLOCK });
    if (behaviour === 'no-mediaDevices') await b.send('Page.addScriptToEvaluateOnNewDocument', { source: NO_MD });
    await b.goto(`${base}/cake?to=Maya&age=8&icing=lemon#note=See+you+soon`, 1500);
    await b.tap('#start');
    for (let i = 0; i < 30 && !['inapp', 'hold', 'listening', 'blow'].includes(await b.evaluate('__cake.state')); i++) await sleep(100);
    await sleep(400);
    if (shots) await b.shot(`${shots}/inapp-${label}-${behaviour}.png`);
    return {
      label,
      behaviour,
      ...(await b.evaluate(`({ state: __cake.state,
        title: document.getElementById('inapp-title').textContent,
        how: document.getElementById('inapp-how').textContent,
        chrome: document.getElementById('open-chrome').hidden ? null : document.getElementById('open-chrome').getAttribute('href'),
        holdWhy: document.getElementById('hold-why').textContent,
        holdDetail: document.getElementById('hold-detail').textContent })`)),
    };
  } finally {
    await b.close();
  }
}

const result = { ending: [], inapp: [] };
for (const reduced of [false, true]) {
  const e = await ending(reduced);
  result.ending.push({ reduced, ...e });
  console.log(JSON.stringify({ reduced, ...e }));
}
for (const [label, ua] of Object.entries(UAS)) {
  for (const behaviour of ['blocked', 'no-mediaDevices']) {
    const r = await inapp(label, ua, behaviour);
    result.inapp.push(r);
    console.log(JSON.stringify(r));
  }
}
writeFileSync(out, JSON.stringify(result, null, 2));
