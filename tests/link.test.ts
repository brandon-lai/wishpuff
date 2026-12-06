import { describe, expect, it } from 'vitest';
import { clean, decode, encode, NAME_MAX, NOTE_MAX, type Cake } from '../src/link.ts';
import { cantHear, chromeIntent, desktopHow, detectPlatform, inHomeBrowser } from '../src/platform.ts';

function roundTrip(cake: Cake): Cake {
  const u = new URL(encode(cake), 'https://wishpuff.test');
  const d = decode(u.search, u.hash);
  if (!d.ok) throw new Error(d.reason);
  return d.cake;
}

const base: Cake = { name: 'Sam', age: 30, icing: 'vanilla', candles: 'year', note: '' };

describe('cake link', () => {
  it('round-trips names in every script, emoji and right-to-left', () => {
    for (const name of ['Zoë Ångström', 'Renée-Noëlle', '👩🏽‍🚀 Ada', 'نور', 'שירה', '王小明', 'さくら', '김민지', "O'Brien & <Co>"]) {
      expect(roundTrip({ ...base, name }).name).toBe(name);
    }
  });

  it('round-trips a message at its cap, with newlines and RTL', () => {
    const note = 'מזל טוב! '.repeat(30).slice(0, NOTE_MAX);
    expect(roundTrip({ ...base, note: clean(note, NOTE_MAX, true) }).note).toBe(clean(note, NOTE_MAX, true));
    expect(roundTrip({ ...base, note: 'Line one\nLine two 🎂' }).note).toBe('Line one\nLine two 🎂');
  });

  it('round-trips the edge ages, flavours and candle styles', () => {
    for (const age of [1, 2, 30, 31, 99, 100, 101, 120]) {
      const c = roundTrip({ ...base, age, candles: 'number' });
      expect(c.age).toBe(age);
      expect(c.candles).toBe('number');
    }
    expect(roundTrip({ ...base, age: 100, candles: 'year' }).candles).toBe('year');
    expect(roundTrip({ ...base, icing: 'pistachio' }).icing).toBe('pistachio');
  });

  it('keeps the message when Android hands the cake to Chrome', () => {
    const page = 'https://wishpuff.test' + encode({ ...base, name: 'Zoë', note: 'Make a wish #1 & more' });
    const intent = chromeIntent(page);
    // Android's Intent.parseUri splits at the last '#', and the data URI
    // keeps everything before it; the scheme swaps intent: for https:.
    const cut = intent.lastIndexOf('#');
    expect(intent.startsWith('#Intent;', cut)).toBe(true);
    const opened = new URL('https:' + intent.slice('intent:'.length, cut));
    expect(opened.href).toBe(new URL(page).href);
    const d = decode(opened.search, opened.hash);
    expect(d.ok && d.cake.note).toBe('Make a wish #1 & more');
  });

  it('keeps the message out of the part a server sees', () => {
    const u = new URL(encode({ ...base, note: 'secret wish' }), 'https://wishpuff.test');
    expect(u.pathname + u.search).not.toContain('secret');
    expect(u.hash).toContain('secret');
  });

  it('caps, clamps and cleans hand-crafted links', () => {
    const long = decode(`?to=${'A'.repeat(500)}&age=99999&icing=<script>&candles=lots`, `#note=${'x'.repeat(5000)}`);
    expect(long.ok).toBe(true);
    if (!long.ok) return;
    expect(long.cake.name.length).toBe(NAME_MAX);
    expect(long.cake.age).toBe(120);
    expect(long.cake.icing).toBe('vanilla');
    expect(long.cake.candles).toBe('number');
    expect(long.cake.note.length).toBe(NOTE_MAX);
    expect(long.repaired).toEqual(expect.arrayContaining(['name', 'age', 'icing', 'candles']));

    const neg = decode('?to=Kim&age=-4', '');
    expect(neg.ok && neg.cake.age).toBe(1);
    const nan = decode('?to=Kim&age=abc', '');
    expect(nan.ok && nan.cake.age).toBe(1);
    // A bidi override can't flip the page; controls are dropped.
    const bidi = decode('?to=%E2%80%AEevil%00%0A', '');
    expect(bidi.ok && bidi.cake.name).toBe('evil');
  });

  it('turns a malformed or truncated link into a friendly failure, never a throw', () => {
    expect(decode('', '')).toEqual({ ok: false, reason: 'missing' });
    expect(decode('?to=%20%20', '')).toEqual({ ok: false, reason: 'bad-name' });
    const cut = decode('?to=Ma%E2%80&age=3', '#note=hi%2');
    expect(cut.ok && cut.cake.name).toBe('Ma');
    expect(decode('?to=%', '#%%%').ok).toBe(true);
  });

  it('caps by grapheme, so an emoji is never cut in half', () => {
    const fam = '👨‍👩‍👧‍👦';
    const c = clean(fam.repeat(40), NAME_MAX);
    expect(Array.from(new Intl.Segmenter().segment(c)).length).toBe(NAME_MAX);
    expect(c.endsWith(fam)).toBe(true);
  });
});

describe('in-app browser screen', () => {
  const nav = (userAgent: string) => ({ userAgent, maxTouchPoints: 5 }) as unknown as Navigator;
  const SAFARI = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
  const WKWEBVIEW = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83';

  it('starts the sentence with a capital for an unnamed web view', () => {
    expect(cantHear(detectPlatform(nav(WKWEBVIEW)))).toBe('This app can’t hear you blow.');
    expect(cantHear(detectPlatform(nav(`${WKWEBVIEW} Instagram 357.0`)))).toBe('Instagram can’t hear you blow.');
  });

  it('never tells someone already in Safari to open Safari', () => {
    expect(inHomeBrowser(detectPlatform(nav(SAFARI)))).toBe(true);
    expect(inHomeBrowser(detectPlatform(nav(WKWEBVIEW)))).toBe(false);
  });

  it('never tells a desktop browser with the mic switched off to open itself', () => {
    const firefox = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:159.0) Gecko/20100101 Firefox/159.0';
    const desk = (ua: string) => detectPlatform({ userAgent: ua, maxTouchPoints: 0 } as unknown as Navigator);
    expect(desktopHow(desk(firefox), 'cake')).toBe('Firefox isn’t letting this page use the microphone. Check its site settings, then reload.');
    expect(desktopHow(desk('SomeKiosk/1.0'), 'page')).toBe('Open this page in Chrome, Safari, Firefox or Edge to use the mic.');
  });
});
