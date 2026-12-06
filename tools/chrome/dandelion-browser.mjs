// The Phase 2 proxy on the real path: one-breath scenes play through Chrome's
// fake microphone into the real /dandelion page, started by a real tap. The
// page's own detector and seed rules decide; this reads window.__dandelion
// (state, events, seeds released, wind; never audio).
//
//   node tools/chrome/dandelion-browser.mjs <base-url> <scenes-dir> <out.json> [--par 2]
import { readFileSync, writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const argv = process.argv.slice(2);
const par = Number(argv.includes('--par') ? argv[argv.indexOf('--par') + 1] : 2);
const [base, dir, out] = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--par');
const scenes = JSON.parse(readFileSync(`${dir}/index.json`, 'utf8'));
// Android Chrome: the page applies phone wind (from the bottom edge) on Chrome's own engine.
const UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

async function one(s) {
  const b = await launch({ audio: s.file, gpu: true, width: 390, height: 844, ua: UA });
  try {
    await b.goto(`${base}/dandelion`, 1200);
    await b.tap('#start');
    let peak = 0;
    let micT = null;
    let ev;
    for (let i = 0; i < 400; i++) {
      await sleep(100);
      const r = await b.evaluate(`({w: __dandelion.wind, now: performance.now(), mic: (__dandelion.events.find(e => e.type === 'mic') || {}).t ?? null, micDetail: (__dandelion.events.find(e => e.type === 'mic') || {}).detail ?? null})`);
      peak = Math.max(peak, r.w);
      if (typeof r.micDetail === 'string') return { harness: r.micDetail };
      if (r.mic !== null) micT = r.mic;
      // Wait out the scene plus a beat for seeds already loosened to let go.
      if (micT !== null && r.now - micT > s.lenS * 1000 + 800) break;
    }
    ev = await b.evaluate(`({released: __dandelion.released(), attached: __dandelion.attached(), tier: __dandelion.tier, state: __dandelion.state, events: __dandelion.events.filter(e => e.type !== 'state' || true).map(e => ({t: e.t, type: e.type, detail: e.type === 'mic' ? (e.detail && e.detail.label) : e.detail}))})`);
    const total = ev.released + ev.attached;
    const onsets = ev.events.filter((e) => e.type === 'onset').map((e) => +((e.t - micT) / 1000).toFixed(2));
    const firstRelease = ev.events.find((e) => e.type === 'release');
    const label = ev.events.find((e) => e.type === 'mic')?.detail ?? null;
    return { ...s, file: undefined, label, tier: ev.tier, total, released: ev.released, share: ev.released / total, peakWind: +peak.toFixed(3), onsets, firstReleaseS: firstRelease ? +((firstRelease.t - micT) / 1000).toFixed(2) : null, bare: ev.events.some((e) => e.type === 'bare') };
  } finally {
    await b.close();
  }
}

const results = [];
let next = 0;
async function worker() {
  while (next < scenes.length) {
    const s = scenes[next++];
    try {
      let r = await one(s);
      let retries = 0;
      while (r.harness && retries < 2) {
        retries++;
        console.log(`RETRY ${s.clip} ${s.level}: mic ${r.harness}`);
        r = await one(s);
      }
      if (r.harness) r = { clip: s.clip, level: s.level, bed: s.bed, error: `mic ${r.harness}` };
      r.retries = retries;
      results.push(r);
      if (r.error) console.log(`ERR ${s.clip} ${s.level}: ${r.error}`);
      else console.log(`${r.clip} ${r.cat} ${r.level || 'native'} ${r.bed}: ${r.released}/${r.total} (${Math.round(r.share * 100)}%) peak ${r.peakWind} onsets [${r.onsets.join(', ')}] tier ${r.tier} [${r.label}]`);
    } catch (e) {
      console.log(`ERR ${s.clip} ${s.level}: ${e.message}`);
      results.push({ clip: s.clip, level: s.level, bed: s.bed, error: e.message });
    }
    writeFileSync(out, JSON.stringify(results, null, 1));
  }
}
await Promise.all(Array.from({ length: par }, worker));
writeFileSync(out, JSON.stringify(results, null, 1));
