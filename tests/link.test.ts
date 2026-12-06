import { describe, expect, it } from 'vitest';
import { clean, decode, encode, NAME_MAX, NOTE_MAX, type Cake } from '../src/link.ts';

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
