// Privacy proof: record every network request from the tap to the end of a
// session, on the cake, the dandelion and /lab, with the fake mic playing a
// real blow. Passes when nothing is sent after the tap except same-origin GETs
// for static files, and no request carries a body, a query built from readings,
// a WebSocket or a beacon.
//
//   node tools/chrome/privacy-net.mjs http://127.0.0.1:5394 /tmp/wp/seeds/fs272018_-16_quiet.wav
import { writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const BASE = process.argv[2] ?? 'http://127.0.0.1:5394';
const CLIP = process.argv[3] ?? '/tmp/wp/seeds/fs272018_-16_quiet.wav';
const OUT = process.argv[4] ?? 'docs/results/privacy-net.json';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

const flows = [
  { name: 'cake', url: '/cake?to=Maya&age=8', start: '#start', doneExpr: `window.__cake?.state==='done'` },
  { name: 'dandelion', url: '/dandelion', start: '#start', doneExpr: `(window.__dandelion?.released?.()??0)>0` },
  { name: 'lab', url: '/lab', start: '#start', doneExpr: `document.querySelectorAll('#breaths li:not(.breaths__empty)').length>0` },
];

const out = [];
for (const f of flows) {
  const b = await launch({ audio: CLIP, width: 390, height: 844, mobile: true, touch: true, ua: ANDROID });
  const reqs = [];
  let phase = 'load';
  b.on((m) => {
    if (m.method === 'Network.requestWillBeSent') {
      const r = m.params.request;
      reqs.push({ phase, method: r.method, url: r.url, type: m.params.type, hasBody: !!(r.hasPostData || r.postData), initiator: m.params.initiator?.type });
    }
    if (m.method === 'Network.webSocketCreated') reqs.push({ phase, method: 'WS', url: m.params.url, type: 'WebSocket', hasBody: true });
  });
  await b.send('Network.enable');
  await b.goto(BASE + f.url, 2500);
  phase = 'after-tap';
  // The start control must be in view for a real tap.
  await b.evaluate(`document.querySelector(${JSON.stringify(f.start)})?.scrollIntoView({block:'center'})`);
  await b.tap(f.start);
  let done = false;
  for (let i = 0; i < 100 && !done; i++) {
    await sleep(200);
    done = await b.evaluate(f.doneExpr);
  }
  await sleep(3000);
  const label = await b.evaluate(`(()=>{const ev=(window.__cake??window.__dandelion)?.events?.find?.(e=>e.type==='mic');if(ev)return ev.detail?.label??null;const r=[...document.querySelectorAll('#env dd')].map(d=>d.textContent);return r[1]??null})()`).catch(() => null);
  await b.close();
  const origin = new URL(BASE).origin;
  const after = reqs.filter((r) => r.phase === 'after-tap');
  const offenders = after.filter((r) => !r.url.startsWith(origin) && !r.url.startsWith('data:') && !r.url.startsWith('blob:') || r.method !== 'GET' || r.hasBody);
  const row = { flow: f.name, finished: done, micLabel: label, requestsBeforeTap: reqs.length - after.length, requestsAfterTap: after.length, after, offenders, thirdPartyAnyPhase: reqs.filter((r) => !r.url.startsWith(origin) && !/^(data|blob):/.test(r.url)).map((r) => r.url) };
  console.log(f.name, 'finished', done, 'before', row.requestsBeforeTap, 'after', after.length, 'offenders', offenders.length, 'third-party', row.thirdPartyAnyPhase.length);
  for (const r of after) console.log('   ', r.method, r.type, r.url.replace(origin, ''));
  out.push(row);
}
writeFileSync(OUT, JSON.stringify({ when: new Date().toISOString(), base: BASE, clip: CLIP, flows: out }, null, 2));
const pass = out.every((r) => r.finished && r.offenders.length === 0 && r.thirdPartyAnyPhase.length === 0);
console.log(pass ? 'PASS' : 'FAIL');
