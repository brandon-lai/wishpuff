// Phase 1 create-flow proxy: script the sender's flow on /make at 390 wide,
// time it, check that "Get link" opens the share sheet inside the tap (and
// that desktop falls back to copying), and round-trip every awkward field
// through the link into the recipient's page.
//
//   node tools/chrome/make-flow.mjs <base> <out.json>
import { writeFileSync } from 'node:fs';
import { launch, sleep } from './cdp.mjs';

const base = process.argv[2] ?? 'http://127.0.0.1:5394';
const out = process.argv[3] ?? '/tmp/wp/make-flow.json';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

// Records navigator.share calls and whether the tap's activation was still live.
const SHARE_STUB = `
  window.__shares = [];
  Object.defineProperty(navigator, 'share', { configurable: true, value: (data) => {
    window.__shares.push({ data, active: navigator.userActivation ? navigator.userActivation.isActive : null, t: performance.now() });
    return Promise.resolve();
  }});
`;

// Real taps land at viewport coordinates, so scroll the control in first,
// the way a thumb would.
async function tapEl(b, sel) {
  await b.evaluate(`(document.querySelector(${JSON.stringify(sel)}).scrollIntoView({block:'center'}), true)`);
  await sleep(60);
  await b.tap(sel);
}

async function typeInto(b, sel, text) {
  await tapEl(b, sel);
  await b.send('Input.insertText', { text });
}

async function waitFor(b, expr, ms = 8000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await b.evaluate(expr).catch(() => false)) return true;
    await sleep(50);
  }
  return false;
}

async function fill(b, { name, age, note, icing, candles }) {
  await typeInto(b, '#name', name);
  await typeInto(b, '#age', String(age));
  if (note) await typeInto(b, '#note', note);
  if (icing) await b.evaluate(`(document.querySelector('input[name="icing"][value="${icing}"]').click(), true)`);
  if (candles) await b.evaluate(`(()=>{const e=document.querySelector('input[name="candles"][value="${candles}"]'); if(!e.disabled) e.click(); return true})()`);
}

async function recipient(b, url) {
  await b.goto(url, 2500);
  await waitFor(b, `!!window.__cake && window.__cake.total > 0 || document.body.dataset.broken !== undefined`, 8000);
  return b.evaluate(`(()=>({
    title: document.getElementById('title').textContent,
    wish: document.getElementById('wish').textContent,
    wishHtml: document.getElementById('wish').innerHTML,
    note: document.getElementById('note').textContent,
    noteLinks: document.getElementById('note').querySelectorAll('a').length,
    total: window.__cake ? window.__cake.total : null,
    broken: document.body.dataset.broken !== undefined,
  }))()`);
}

const result = { base, timed: [], share: null, copyFallback: null, roundTrips: [], errorState: null };

// 1. Timed phone flow: Android UA, touch, the share sheet stubbed so we can see the call.
{
  const b = await launch({ width: 390, height: 844, ua: ANDROID, touch: true, gpu: true });
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: SHARE_STUB });
  for (let rep = 0; rep < 3; rep++) {
    const t0 = Date.now();
    await b.goto(`${base}/make`, 0);
    await waitFor(b, `location.pathname === '/make' && document.readyState === 'complete' && !!document.getElementById('get')`);
    const loaded = Date.now() - t0;
    await fill(b, { name: 'Maya', age: 8, note: 'Make it a big one!', icing: 'lemon' });
    await tapEl(b, '#get');
    await waitFor(b, `window.__shares.length > 0`, 4000);
    const total = Date.now() - t0;
    const s = await b.evaluate(`window.__shares[0] || null`);
    result.timed.push({ rep, loadedMs: loaded, totalMs: total, share: s });
    if (rep === 0) result.share = s;
  }
  // The recipient side of the shared link.
  if (result.share?.data?.url) result.sharedRecipient = await recipient(b, result.share.data.url);
  // An error state: empty name and a bad age, then Get link.
  await b.goto(`${base}/make`, 1200);
  await typeInto(b, '#age', '0');
  await tapEl(b, '#get');
  await sleep(300);
  result.errorState = await b.evaluate(`(()=>({
    focused: document.activeElement && document.activeElement.id,
    nameErr: document.getElementById('name-err').textContent,
    ageErr: document.getElementById('age-err').textContent,
    nameInvalid: document.getElementById('name').getAttribute('aria-invalid'),
    shares: window.__shares.length,
  }))()`);
  await b.close();
}

// 2. Desktop: no share sheet, so Get link copies with a confirmation.
{
  const b = await launch({ width: 1440, height: 900, gpu: true });
  await b.send('Browser.grantPermissions', { permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'], origin: base }).catch(() => {});
  await b.goto(`${base}/make`, 1500);
  await fill(b, { name: 'Sam', age: 30, note: 'Hi' });
  await tapEl(b, '#get');
  await waitFor(b, `!document.getElementById('sent').hidden`, 4000);
  result.copyFallback = await b.evaluate(`(async()=>({
    sentVisible: !document.getElementById('sent').hidden,
    title: document.getElementById('sent-title').textContent,
    how: document.getElementById('sent-how').textContent,
    link: document.getElementById('link').value,
    clipboard: await navigator.clipboard.readText().catch(e => 'unreadable: ' + e.name),
  }))()`);
  await b.close();
}

// 3. Round-trips through the form and into the recipient's page.
const NOTE_CAP = 'Wishing you the happiest of birthdays — may this year bring you calm mornings, loud laughter, good friends and a cake as big as this one. Love!!';
const cases = [
  { label: 'accented', name: 'Zoë Ångström-Núñez', age: 30, note: 'Joyeux anniversaire, chérie !' },
  { label: 'emoji', name: '👩🏽‍🚀 Ada', age: 8, note: 'Blast off 🚀🎂' },
  { label: 'arabic', name: 'نور الهدى', age: 25, note: 'عيد ميلاد سعيد' },
  { label: 'hebrew', name: 'שירה', age: 40, note: 'מזל טוב!' },
  { label: 'cjk', name: '王小明', age: 1, note: '生日快乐' },
  { label: 'japanese+korean', name: 'さくら 김민지', age: 99, note: 'お誕生日おめでとう 생일 축하해' },
  { label: 'message at cap', name: 'Sam', age: 30, note: NOTE_CAP.repeat(2) },
  { label: 'html in name and url in note', name: '<img src=x onerror=alert(1)>', age: 12, note: 'see https://evil.example/x <b>bold</b>' },
  { label: 'age 1', name: 'Bo', age: 1 },
  { label: 'age 100 year candles', name: 'Gran', age: 100, candles: 'year' },
  { label: 'age 101', name: 'Great Gran', age: 101 },
  { label: 'age 120', name: 'Jeanne', age: 120 },
  { label: 'name over cap', name: 'Bartholomew Maximilian Fitzgerald-Montgomery III', age: 50 },
];
{
  const b = await launch({ width: 390, height: 844, ua: ANDROID, touch: true, gpu: true });
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: SHARE_STUB });
  for (const c of cases) {
    await b.goto(`${base}/make`, 1200);
    await fill(b, c);
    const typed = await b.evaluate(`({ name: document.getElementById('name').value, note: document.getElementById('note').value })`);
    await tapEl(b, '#get');
    await waitFor(b, `window.__shares.length > 0`, 3000);
    const s = await b.evaluate(`window.__shares[window.__shares.length - 1] || null`);
    const url = s?.data?.url;
    const r = url ? await recipient(b, url) : null;
    result.roundTrips.push({ ...c, note: c.note ?? '', typed, url, recipient: r });
  }
  // Hand-crafted links: truncated, garbage, out-of-range age, huge name.
  const crafted = [
    ['truncated', `${base}/cake?to=Ma`],
    ['no params', `${base}/cake`],
    ['bad escape', `${base}/cake?to=%E0%A4%A&age=8`],
    ['age -5', `${base}/cake?to=Neg&age=-5`],
    ['age 9999', `${base}/cake?to=Big&age=9999`],
    ['age abc', `${base}/cake?to=Abc&age=abc`],
    ['huge name', `${base}/cake?to=${'A'.repeat(5000)}&age=8`],
    ['script note', `${base}/cake?to=X&age=8#note=%3Cscript%3Ealert(1)%3C%2Fscript%3E`],
  ];
  result.crafted = [];
  for (const [label, url] of crafted) result.crafted.push({ label, url: url.slice(0, 120), recipient: await recipient(b, url) });
  await b.close();
}

writeFileSync(out, JSON.stringify(result, null, 2));
console.log(JSON.stringify({ timed: result.timed.map((t) => ({ loadedMs: t.loadedMs, totalMs: t.totalMs, active: t.share?.active })), errorState: result.errorState, copy: result.copyFallback }, null, 1));
for (const r of result.roundTrips) {
  const okName = r.recipient?.wish === `Happy birthday, ${r.typed.name}`;
  const okNote = r.recipient?.note === r.typed.note;
  console.log(r.label, '| name', okName ? 'ok' : `MISMATCH ${JSON.stringify(r.recipient?.wish)}`, '| note', okNote ? 'ok' : `MISMATCH ${JSON.stringify(r.recipient?.note)} vs ${JSON.stringify(r.typed.note)}`, '| candles', r.recipient?.total, '| links', r.recipient?.noteLinks);
}
for (const c of result.crafted) console.log('crafted', c.label, JSON.stringify(c.recipient));
