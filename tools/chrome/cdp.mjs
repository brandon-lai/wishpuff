// A small CDP driver for Wishpuff's browser-path tests (no dependencies).
//
// launch({ audio: 'clip.wav', width, height, mobile, gpu }) starts a private
// headless Chrome whose ONLY microphone is Chrome's fake device playing
// `audio` once (%noloop). The real Mac microphone is never reachable:
// --use-fake-device-for-media-stream replaces every capture device, and
// --use-fake-ui-for-media-stream answers the permission prompt. Every run
// checks the track label before trusting a result.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch(opts = {}) {
  const port = 9300 + Math.floor(Math.random() * 600);
  const profile = mkdtempSync(join(tmpdir(), 'wishpuff-cdp-'));
  const args = [
    '--headless=new',
    ...(opts.gpu ? ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] : opts.gl ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--use-gl=angle'] : ['--disable-gpu']),
    '--no-first-run',
    '--hide-scrollbars',
    '--autoplay-policy=user-gesture-required',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    `--window-size=${opts.width ?? 1200},${opts.height ?? 900}`,
  ];
  // Every run replaces capture devices with Chrome's fake device, even runs
  // with no audio file, so nothing can ever open this Mac's microphone.
  args.push('--use-fake-device-for-media-stream');
  if (opts.deny) args.push('--deny-permission-prompts');
  else args.push('--use-fake-ui-for-media-stream');
  if (opts.audio) {
    args.push(`--use-file-for-fake-audio-capture=${opts.audio}${opts.loop ? '' : '%noloop'}`);
    // On macOS the sandboxed out-of-process audio service cannot open the
    // file and the fake device delivers digital silence; run it in-process.
    args.push('--disable-features=AudioServiceOutOfProcess');
  }
  if (opts.extraArgs) args.push(...opts.extraArgs);
  args.push('about:blank');
  const chrome = spawn(CHROME, args, { stdio: 'ignore' });
  let target;
  for (let i = 0; i < 80 && !target; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      target = list.find((t) => t.type === 'page');
    } catch {}
    if (!target) await sleep(200);
  }
  if (!target) throw new Error('chrome did not start');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    } else if (m.method) for (const l of listeners) l(m);
  };
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const n = ++id;
      pending.set(n, resolve);
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression: `Promise.resolve(${expression}).then(v=>JSON.stringify(v))`, awaitPromise: true, returnByValue: true });
    const v = r.result?.result?.value;
    if (v === undefined) throw new Error(`evaluate failed: ${JSON.stringify(r.result?.exceptionDetails ?? r.result)}`);
    return JSON.parse(v);
  };
  await send('Page.enable');
  await send('Runtime.enable');
  const width = opts.width ?? 390;
  const height = opts.height ?? 844;
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: opts.dpr ?? 1, mobile: opts.mobile ?? width < 700 });
  if (opts.touch) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  if (opts.ua) await send('Emulation.setUserAgentOverride', { userAgent: opts.ua });
  if (opts.reduced) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  return {
    send,
    evaluate,
    on: (fn) => listeners.push(fn),
    async goto(url, settle = 1500) {
      await send('Page.navigate', { url });
      await sleep(settle);
    },
    /** A real tap: trusted mouse events at an element's centre. */
    async tap(selector) {
      const box = await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
      if (!box) throw new Error(`no element ${selector}`);
      return this.tapAt(box.x, box.y);
    },
    async tapAt(x, y, holdMs = 40) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await sleep(holdMs);
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    },
    async mouse(type, x, y) {
      await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
    },
    async key(key, code, type = 'both', vk = 0) {
      const k = { key, code, windowsVirtualKeyCode: vk };
      if (type !== 'up') await send('Input.dispatchKeyEvent', { type: 'keyDown', ...k });
      if (type !== 'down') await send('Input.dispatchKeyEvent', { type: 'keyUp', ...k });
    },
    async shot(path, beyond = false) {
      const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: beyond });
      writeFileSync(path, Buffer.from(r.result.data, 'base64'));
    },
    async close() {
      try {
        ws.close();
      } catch {}
      try {
        chrome.kill();
      } catch {}
      await sleep(300);
      try {
        rmSync(profile, { recursive: true, force: true });
      } catch {}
    },
  };
}
