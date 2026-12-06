// Frame time on this Mac's real GPU (ANGLE Metal), at real drawing-buffer sizes.
//
//   node tools/chrome/gpu-timing.mjs http://127.0.0.1:5394 [out.json]
//
// For each case the page's own rAF loop is stopped, then 180 frames are drawn
// with scene.frame(1/60) and each is closed by a 1-pixel readPixels, which
// waits for the GPU to finish. That's CPU + GPU per frame, the number that
// decides whether a phone holds 60 fps. It also records the live rAF interval
// for 3 s before stopping the loop. Each case runs three times; uptime's load
// average is recorded with every run because other builds share this Mac.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const BASE = process.argv[2] ?? 'http://127.0.0.1:5394';
const OUT = process.argv[3] ?? 'docs/results/gpu-timing.json';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

const cases = [
  { name: 'cake, 100 year candles, mid-blow, 390x844 @3x', url: '/cake?to=Maya&age=100&candles=year', kind: 'cake' },
  { name: 'cake, 100 year candles, mid-blow, low tier, 390x844 @3x', url: '/cake?to=Maya&age=100&candles=year&q=low', kind: 'cake' },
  { name: 'dandelion, every seed in the air, 390x844 @3x', url: '/dandelion', kind: 'dandelion' },
  { name: 'dandelion, every seed in the air, low tier, 390x844 @3x', url: '/dandelion?q=low', kind: 'dandelion' },
];

const measure = `(async () => {
  const sc = window.__scene;
  if (!sc) return { error: 'no __scene' };
  const raf = sc.frameMs.slice(-180);
  sc.stop();
  const gl = sc.renderer.getContext();
  const px = new Uint8Array(4);
  const kind = KIND;
  if (kind === 'cake') {
    sc.live = false;
    sc.wind = 0.5;
  } else {
    const sim = sc.sim;
    const h = sim.head();
    let k = 0;
    for (const s of sim.seeds) {
      const r = 0.6 + ((k * 0.6180339) % 1) * 3.2;
      s.state = 'free';
      s.freedAt = sim.t;
      s.p = { x: h.x + s.dir.x * r, y: h.y + s.dir.y * r * 1.2 + 0.4, z: h.z + s.dir.z * r };
      s.v = { x: 0, y: 0.05, z: 0 };
      k++;
    }
    sim.attached = 0;
    sim.free = sim.seeds.length;
    sc.wind = 0;
  }
  for (let i = 0; i < 30; i++) { sc.frame(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }
  const t = [];
  for (let i = 0; i < 180; i++) {
    const a = performance.now();
    sc.frame(1 / 60);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    t.push(performance.now() - a);
  }
  const q = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
  const inAir = kind === 'dandelion' ? sc.sim.seeds.filter((s) => s.state === 'free').length : null;
  return {
    buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
    tier: sc.quality?.tier ?? null,
    renderer: (() => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); })(),
    syncedMedian: q(t, 0.5), syncedP95: q(t, 0.95),
    rafMedian: raf.length ? q(raf, 0.5) : null, rafP95: raf.length ? q(raf, 0.95) : null,
    candles: kind === 'cake' ? sc.sim.candles.length : null,
    inAir, seeds: kind === 'dandelion' ? sc.sim.seeds.length : null,
  };
})()`;

const results = [];
for (const c of cases) {
  for (let run = 1; run <= 3; run++) {
    const load = execSync('uptime').toString().trim().replace(/.*load averages?: /, '');
    const b = await launch({ gpu: true, width: 390, height: 844, dpr: 3, mobile: true, touch: true, ua: ANDROID });
    await b.goto(BASE + c.url, 4500);
    const r = await b.evaluate(measure.replace('KIND', JSON.stringify(c.kind)));
    await b.close();
    const row = { case: c.name, run, load, ...r };
    console.log(JSON.stringify(row));
    results.push(row);
    await sleep(500);
  }
}
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const summary = cases.map((c) => {
  const rows = results.filter((r) => r.case === c.name);
  return { case: c.name, buffer: rows[0]?.buffer, tier: rows[0]?.tier, syncedMedianOf3: med(rows.map((r) => r.syncedMedian)), syncedP95Max: Math.max(...rows.map((r) => r.syncedP95)), rafMedianOf3: med(rows.map((r) => r.rafMedian ?? NaN)), loads: rows.map((r) => r.load) };
});
writeFileSync(OUT, JSON.stringify({ when: new Date().toISOString(), method: 'scene.frame(1/60) + 1px readPixels, 180 frames after 30 warm-up; 3 runs per case', summary, results }, null, 2));
console.table(summary.map((s) => ({ case: s.case, buffer: s.buffer?.join('x'), tier: s.tier, 'median ms': s.syncedMedianOf3?.toFixed(2), 'p95 max ms': s.syncedP95Max?.toFixed(2), 'rAF ms': s.rafMedianOf3?.toFixed(1) })));
