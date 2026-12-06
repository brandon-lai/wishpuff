import { firefox } from 'playwright-core';
const B = process.argv[2];
const br = await firefox.launch({ firefoxUserPrefs: { 'permissions.default.microphone': 2 } });
const out = {};
for (const route of ['/cake?to=Ana&age=8', '/dandelion']) {
  const p = await br.newPage({ viewport: { width: 390, height: 844 } });
  const log = [];
  await p.exposeFunction('__note', (t) => log.push(t));
  await p.addInitScript(() => {
    new MutationObserver(() => { const l = document.getElementById('live'); if (l && l.textContent) window.__note(l.textContent); })
      .observe(document, { subtree: true, childList: true, characterData: true });
  });
  await p.goto(B + route);
  await p.waitForTimeout(800);
  await p.focus('#start'); await p.keyboard.press('Enter');
  await p.waitForTimeout(1500);
  out[route] = {
    live: log, active: await p.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.tagName) + ' panel=' + (a.dataset.panel || '') : null; }),
    detail: await p.evaluate(() => document.getElementById('hold-detail')?.textContent),
    why: await p.evaluate(() => (document.getElementById('hold-why') || document.querySelector('[data-panel="hold"] .lede'))?.textContent),
  };
  await p.keyboard.press('Tab');
  out[route].afterTab = await p.evaluate(() => document.activeElement?.id || document.activeElement?.textContent?.slice(0, 30));
}
console.log(JSON.stringify(out, null, 1)); await br.close();
