// What each engine applies when /lab asks for processing off.
// Firefox: a fake stream (media.navigator.streams.fake), so no real device is
// ever opened. WebKit: Playwright's build has no reachable mock-capture switch,
// so getUserMedia is never called there; only getSupportedConstraints().
import { firefox, webkit } from 'playwright-core';
const base = process.argv[2] ?? 'http://127.0.0.1:5393';
const out = {};
{
  const b = await firefox.launch({ firefoxUserPrefs: { 'media.navigator.streams.fake': true, 'media.navigator.permission.disabled': true } });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(`${base}/lab`);
  await p.click('#start');
  await p.waitForFunction(() => window.__lab?.info?.label, null, { timeout: 15000 });
  await p.waitForTimeout(2500);
  out.firefox = await p.evaluate(() => ({ version: navigator.userAgent, info: window.__lab.info, supported: navigator.mediaDevices.getSupportedConstraints(), last: { state: window.__lab.last?.state, wind: window.__lab.last?.wind, floorDb: window.__lab.last?.floorDb } }));
  await b.close();
}
{
  const b = await webkit.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(`${base}/lab`);
  out.webkit = await p.evaluate(() => ({ version: navigator.userAgent, supported: navigator.mediaDevices?.getSupportedConstraints?.(), audioSession: 'audioSession' in navigator }));
  await b.close();
}
console.log(JSON.stringify(out, null, 1));
