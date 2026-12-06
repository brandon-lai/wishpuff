// The browser path: play scene WAVs through Chrome's fake microphone into the
// real /lab page (started by a real tap through CDP), log the detector's
// numbers per frame, and compare them with the Node harness on the same file.
//
//   node tools/chrome/browser-path.mjs <base-url> <out.json> <wav>... [--chrome-processing]
//
// --chrome-processing makes the page request Chrome's own noise suppression,
// auto gain and echo cancellation (via /lab?processing), to measure how much
// breath survives a browser that ignores "processing off".
import { readFileSync, writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';
import { run } from '../corpus/run.ts';
import { decode } from '../corpus/audio.ts';

const argv = process.argv.slice(2);
const processing = argv.includes('--chrome-processing');
const [base, out, ...wavs] = argv.filter((a) => !a.startsWith('--'));

function wavSeconds(path) {
  const b = readFileSync(path);
  return b.readUInt32LE(40) / b.readUInt32LE(28);
}

/** Best lag (in frames) aligning browser lowDb to node lowDb. */
function align(bLow, nLow) {
  let best = 0;
  let bestErr = Infinity;
  for (let lag = -120; lag <= 120; lag++) {
    let e = 0;
    let n = 0;
    for (let i = 0; i < nLow.length; i++) {
      const j = i + lag;
      if (j < 0 || j >= bLow.length) continue;
      const a = Math.max(-140, nLow[i]);
      const c = Math.max(-140, bLow[j]);
      e += Math.abs(a - c);
      n++;
    }
    if (n > nLow.length * 0.6 && e / n < bestErr) {
      bestErr = e / n;
      best = lag;
    }
  }
  return { lag: best, mae: bestErr };
}

const results = [];
for (const wav of wavs) {
  const dur = wavSeconds(wav);
  const b = await launch({ audio: wav, width: 390, height: 844 });
  try {
    await b.goto(`${base}/lab?log${processing ? '&processing' : ''}`, 1500);
    await b.tap('#start');
    await sleep((dur + 1.2) * 1000);
    const page = await b.evaluate(`({label: __lab.info.label, settings: __lab.info.settings, sr: __lab.info.sampleRate, log: __lab.log})`);
    if (!/fake/i.test(page.label)) throw new Error(`not the fake device: ${page.label}`);
    const blog = page.log.filter((f) => !f.cal);
    const node = run(decode(wav)).frames;
    const { lag, mae } = align(blog.map((f) => f.lowDb), node.map((f) => f.lowDb));
    // Compare aligned frames where both are past calibration.
    let dLow = [];
    let dFlat = [];
    for (let i = 0; i < node.length; i++) {
      const j = i + lag;
      if (j < 0 || j >= blog.length) continue;
      if (node[i].lowDb > -110) {
        dLow.push(Math.abs(node[i].lowDb - blog[j].lowDb));
        dFlat.push(Math.abs(node[i].flatness - blog[j].flatness));
      }
    }
    const med = (v) => (v.length ? [...v].sort((a, c) => a - c)[Math.floor(v.length / 2)] : NaN);
    const p90 = (v) => (v.length ? [...v].sort((a, c) => a - c)[Math.floor(v.length * 0.9)] : NaN);
    const bOn = blog.filter((f) => f.onset).map((f) => f.t / 1000);
    const nOn = node.filter((f) => f.onset).map((f) => f.t);
    const bPeak = Math.max(0, ...blog.map((f) => f.wind));
    const nPeak = Math.max(0, ...node.map((f) => f.wind));
    const r = {
      wav: wav.split('/').pop(),
      label: page.label,
      settings: page.settings,
      contextRate: page.sr,
      frames: { browser: blog.length, node: node.length },
      lagFrames: lag,
      lowDbMae: +mae.toFixed(2),
      lowDbAbsDiff: { median: +med(dLow).toFixed(2), p90: +p90(dLow).toFixed(2) },
      flatnessAbsDiff: { median: +med(dFlat).toFixed(3), p90: +p90(dFlat).toFixed(3) },
      onsets: { browser: bOn.length, node: nOn.length },
      peakWind: { browser: +bPeak.toFixed(3), node: +nPeak.toFixed(3) },
    };
    results.push(r);
    console.log(JSON.stringify(r));
  } catch (e) {
    console.log(JSON.stringify({ wav, error: String(e) }));
    results.push({ wav, error: String(e) });
  } finally {
    await b.close();
  }
}
writeFileSync(out, JSON.stringify({ processing, results }, null, 1));
