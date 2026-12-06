import { describe, expect, it } from 'vitest';
import { drawable, imageUrl, injectMeta, previewFields } from '../api/_preview.ts';
import { encode } from '../src/link.ts';

const shell = '<html><head><title>Wishpuff</title>\n<!--og--><meta property="og:title" content="x" /><!--/og-->\n</head><body></body></html>';
const O = 'https://wishpuff.test';

function search(link: string): string {
  return new URL(link, O).search;
}

describe('cake link preview', () => {
  it('names the friend and never carries the message', () => {
    const link = encode({ name: 'Maya', age: 8, icing: 'lemon', candles: 'year', note: 'secret plans for Saturday' });
    const f = previewFields(search(link));
    expect(f).toEqual({ name: 'Maya', title: 'Maya', icing: 'lemon' });
    const html = injectMeta(shell, O, f);
    expect(html).not.toContain('secret');
    expect(html).toContain('<title>A birthday cake for Maya · Wishpuff</title>');
    expect(imageUrl(O, f)).toBe(`${O}/api/og?to=Maya&icing=lemon`);
  });

  it('escapes markup and inserts replacement patterns literally', () => {
    for (const name of ['<img src=x onerror=alert(1)>', '"><script>', "$' and $&", 'A & B']) {
      const html = injectMeta(shell, O, previewFields(`?to=${encodeURIComponent(name)}&age=8`));
      expect(html).not.toMatch(/<img|<script|"><|onerror="/);
      expect(html.match(/<title>/g)).toHaveLength(1);
      expect(html).toContain('</head><body></body></html>');
      if (name.startsWith('$')) expect(html).toContain("A birthday cake for $&#39; and $&amp; · Wishpuff");
    }
  });

  it('draws only names the Latin preview font covers; the text tags keep any script', () => {
    expect(drawable('Zoë Łukasz')).toBe(true);
    for (const name of ['نور', 'שירה', '王小明', 'Sam 🎉']) {
      expect(drawable(name)).toBe(false);
      const f = previewFields(`?to=${encodeURIComponent(name)}`);
      expect(f.name).toBeNull();
      expect(f.title).toBe(name);
      expect(imageUrl(O, f)).toBe(`${O}/api/og`);
    }
  });

  it('falls back to a generic preview for a missing or broken link', () => {
    for (const q of ['', '?to=', '?to=%20%E2%80%AE', '?icing=<x>&age=-4']) {
      const f = previewFields(q);
      expect(f.icing).toBe('vanilla');
      expect(injectMeta(shell, O, f)).toContain('content="A birthday cake for you"');
    }
    // A truncated escape is kept as typed, as URLSearchParams and the page both do.
    expect(previewFields('?to=%E0%A4%A').name).toBe('%A');
  });
});
