// The Phase 1 proxy on the real path: attempt WAVs play through Chrome's fake
// microphone into the real recipient page (/cake), started by a real tap.
// The page's own detector, meter and candle rules decide; this only reads
// window.__cake (state, events, candle out-times; never audio).
//
//   node tools/chrome/cake-browser.mjs <base-url> <attempts-dir> <out.json> [ages=1,8,30,80n] [--par 3]
import { readFileSync, writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const argv = process.argv.slice(2);
const par = Number(argv[argv.indexOf('--par') + 1] || 3);
const [base, dir, out, agesArg] = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--par');
const ages = (agesArg ?? '1,8,30,80n').split(',');
const attempts = JSON.parse(readFileSync(`${dir}/index.json`, 'utf8'));
const LIMIT_S = 30;

const jobs = [];
for (const a of attempts) for (const age of ages) jobs.push({ a, age });

async function one({ a, age }) {
  const n = parseInt(age, 10);
  const candles = age.endsWith('n') ? 'number' : 'year';
  const url = `${base}/cake?to=Sam&age=${n}&icing=vanilla&candles=${candles}`;
  const b = await launch({ audio: a.file, gpu: true, width: 390, height: 844, touch: false });
  try {
    await b.goto(url, 1200);
    await b.tap('#start');
    const t0 = Date.now();
    let s;
    for (;;) {
      await sleep(250);
      s = await b.evaluate(`({state: __cake.state, lit: __cake.lit, total: __cake.total, events: __cake.events, startedAt: __cake.startedAt})`);
      const blowEv = s.events.find((e) => e.type === 'state' && e.detail === 'blow');
      const allOut = s.events.find((e) => e.type === 'all-out');
      if (allOut) break;
      if (blowEv && performance.now && (s.events.at(-1).t - blowEv.t) / 1000 > LIMIT_S + 1) break;
      if ((Date.now() - t0) / 1000 > LIMIT_S + 8) break;
    }
    const cs = await b.evaluate(`__cake.candles()`);
    const label = s.events.find((e) => e.type === 'mic')?.detail?.label ?? null;
    const blowEv = s.events.find((e) => e.type === 'state' && e.detail === 'blow');
    const allOut = s.events.find((e) => e.type === 'all-out');
    const doneS = blowEv && allOut ? (allOut.t - blowEv.t) / 1000 : null;
    const onsets = s.events.filter((e) => e.type === 'onset' && (!allOut || e.t <= allOut.t)).length;
    // Front-first: no candle went out while one clearly nearer the front stayed lit.
    const order = cs.map((c, i) => ({ ...c, i })).filter((c) => c.outAt >= 0).sort((x, y) => x.outAt - y.outAt);
    let frontFirst = true;
    for (let k = 1; k < order.length; k++) if (order[k].z > order[k - 1].z + 0.35 && order[k].outAt > order[k - 1].outAt + 0.05) frontFirst = false;
    // Seconds of audio between the start of the WAV's first blow and the "blow" state,
    // so the reader can see how much of the first breath fell inside calibration.
    return { clip: a.clip, level: a.level, bed: a.bed, age, label, total: s.total, lit: s.lit, doneS, onsets, frontFirst, state: s.state };
  } finally {
    await b.close();
  }
}

const results = [];
let next = 0;
async function worker() {
  while (next < jobs.length) {
    const j = jobs[next++];
    try {
      const r = await one(j);
      results.push(r);
      console.log(`${r.clip} ${r.level} ${r.bed} age ${r.age}: ${r.doneS === null ? 'NOT OUT' : r.doneS.toFixed(1) + ' s'} breaths ${r.onsets} front ${r.frontFirst} [${r.label}]`);
    } catch (e) {
      console.log(`ERR ${j.a.clip} ${j.age}: ${e.message}`);
      results.push({ clip: j.a.clip, level: j.a.level, bed: j.a.bed, age: j.age, error: e.message });
    }
    writeFileSync(out, JSON.stringify(results, null, 1));
  }
}
await Promise.all(Array.from({ length: par }, worker));
writeFileSync(out, JSON.stringify(results, null, 1));
