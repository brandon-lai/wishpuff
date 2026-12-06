// Summarise the dandelion's real-browser seed run against D1–D4.
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync(process.argv[2] ?? '/tmp/wp/seeds/out.json', 'utf8'));
const list = Array.isArray(rows) ? rows : rows.results;
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? (s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : NaN; };
const pct = (x) => `${Math.round(x * 100)}%`;
const by = (f) => list.filter(f);
console.log('rows', list.length, 'keys', Object.keys(list[0]));
const groups = [['-16', 'quiet'], ['-28', 'quiet'], ['-40', 'quiet'], ['-16', 'loud']];
for (const [lv, room] of groups) {
  const g = by((r) => r.cat === 'blow_close' && String(r.level) === lv && r.bed === room);
  const sh = g.map((r) => r.share);
  console.log(`| ${lv} | ${room} | ${g.length} | ${med(g.map((r) => r.released))} | ${pct(med(sh))} | ${pct(Math.min(...sh))} | ${pct(Math.max(...sh))} | ${med(g.map((r) => r.peakWind)).toFixed(2)} |`);
}
const strong = by((r) => r.cat === 'blow_close' && String(r.level) === '-16' && r.bed === 'quiet');
const soft = by((r) => r.cat === 'blow_close' && String(r.level) === '-40' && r.bed === 'quiet');
const loud = by((r) => r.cat === 'blow_close' && String(r.level) === '-16' && r.bed === 'loud');
const d1 = [med(strong.map((r) => r.share)), strong.filter((r) => r.share >= 0.5).length / strong.length];
const d2 = [med(soft.map((r) => r.share)), soft.filter((r) => r.share <= 0.25).length / soft.length];
const pairs = strong.map((s) => { const w = soft.find((r) => r.clip === s.clip); return w ? s.share - w.share : null; }).filter((x) => x !== null);
const d3 = pairs.filter((d) => d >= 0.35).length / pairs.length;
const d4 = med(loud.map((r) => r.share));
console.log('D1 median', pct(d1[0]), '>=50% in', pct(d1[1]), d1[0] >= 0.6 && d1[1] >= 0.8 ? 'PASS' : 'FAIL');
console.log('D2 median', pct(d2[0]), '<=25% in', pct(d2[1]), d2[0] <= 0.15 && d2[1] >= 0.8 ? 'PASS' : 'FAIL');
console.log('D3 pairs >=35pp', pct(d3), pairs.map((p) => Math.round(p * 100)).join(','), d3 >= 0.8 ? 'PASS' : 'FAIL');
console.log('D4 median', pct(d4), d4 >= 0.5 ? 'PASS' : 'FAIL');
for (const r of by((r) => r.cat !== 'blow_close')) console.log(r.clip, r.cat, r.level, r.bed, `${r.released}/${r.total}`, r.peakWind, JSON.stringify(r.onsets));
const labels = new Set(list.map((r) => r.label)); const tiers = new Set(list.map((r) => r.tier));
console.log('labels', [...labels], 'tiers', [...tiers], 'errors', list.filter((r) => r.error).length);
