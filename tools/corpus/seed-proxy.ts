// Phase 2 proxy for "seeds respond visibly to soft vs. strong breaths":
// play one real breath (a blow clip at a strong, moderate or soft level, over
// a quiet or loud room) through the shipping detector into the dandelion's
// own seed rules (src/dandelion/sim.ts) and count the seeds it releases.
//   node tools/corpus/seed-proxy.ts --split tune|test|reserve [--md out.md] [--json out.json] [--cache winds.json]
// --cache keeps each scene's wind series (numbers only), so the seed rules can
// be re-scored without re-running the detector; it's rebuilt if missing.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { manifest, beds, render, scenesFor, MUST_NOT, type Clip } from './score.ts';
import { run } from './run.ts';
import { DandelionSim, SEEDS_HIGH } from '../../src/dandelion/sim.ts';

const args = process.argv.slice(2);
const arg = (k: string) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
const split = arg('--split') ?? 'tune';
const all = manifest();
const pool = beds(all, split);

const cachePath = arg('--cache');
const cache: Record<string, [number, number][]> = cachePath && existsSync(cachePath) ? JSON.parse(readFileSync(cachePath, 'utf8')) : {};
let cacheDirty = false;

function windsFor(key: string, make: () => Float32Array): [number, number][] {
  if (cache[key]) return cache[key];
  const r = run(make());
  const w: [number, number][] = r.frames.filter((f) => f.state !== 'calibrating').map((f) => [f.t, f.wind]);
  cache[key] = w;
  cacheDirty = true;
  return w;
}

function seedsFor(winds: [number, number][], seed: number): { released: number; peakWind: number } {
  const sim = new DandelionSim(SEEDS_HIGH, 'phone', undefined, seed);
  let prev = winds[0]?.[0] ?? 0;
  let peak = 0;
  for (const [t, w] of winds) {
    peak = Math.max(peak, w);
    sim.step(w, t - prev);
    prev = t;
  }
  return { released: sim.released, peakWind: peak };
}

interface Row { clip: string; cat: string; sustained: boolean; level: number; bed: string; chain: boolean; released: number; share: number; peakWind: number }
const rows: Row[] = [];
const blowCats = new Set(['blow_close', 'blow_far', 'breath_deep', 'breath_shallow']);
let idx = 0;
const blowClips = all.filter((c) => c.split === split && blowCats.has(c.category));
for (const sc of scenesFor(blowClips)) {
  idx++;
  const key = `${sc.clip.id}|${sc.level}|${sc.bed}|${sc.chain}|${idx}`;
  const ev = render({ ...sc, chain: false }, pool, idx).ev;
  const r = seedsFor(windsFor(key, () => render(sc, pool, idx).x), idx);
  rows.push({ clip: sc.clip.id, cat: sc.clip.category, sustained: ev[1] - ev[0] >= 1, level: sc.level, bed: sc.bed, chain: sc.chain, released: r.released, share: r.released / SEEDS_HIGH, peakWind: r.peakWind });
}
const mustNot: Clip[] = all.filter((c) => c.split === split && (MUST_NOT.has(c.category) || ['shh', 'laugh', 'wind', 'fan'].includes(c.category)));
const fRows: Row[] = [];
for (const sc of scenesFor(mustNot)) {
  idx++;
  const key = `${sc.clip.id}|${sc.level}|${sc.bed}|${sc.chain}|${idx}`;
  const r = seedsFor(windsFor(key, () => render(sc, pool, idx).x), idx);
  fRows.push({ clip: sc.clip.id, cat: sc.clip.category, sustained: true, level: sc.level, bed: sc.bed, chain: sc.chain, released: r.released, share: r.released / SEEDS_HIGH, peakWind: r.peakWind });
}

if (cachePath && cacheDirty) writeFileSync(cachePath, JSON.stringify(cache));

const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);
const med = (v: number[]) => (v.length ? [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)] : NaN);
const lines: string[] = [];
lines.push(`# Seed proxy (${split} split)`, '', `One real breath per scene, ${SEEDS_HIGH} seeds, phone wind. Share = seeds released / ${SEEDS_HIGH}.`, '');
lines.push('| Category | Level | Room | Chain | Scenes | Median released | Median share | p10 share | p90 share |', '|---|---|---|---|---|---|---|---|---|');
for (const cat of ['blow_close', 'blow_far', 'breath_deep', 'breath_shallow']) for (const level of [-16, -28, -40, 0]) for (const bed of ['quiet', 'loud']) for (const chain of [false, true]) {
  const g = rows.filter((r) => r.cat === cat && r.level === level && r.bed === bed && r.chain === chain && (cat !== 'blow_close' || r.sustained));
  if (!g.length) continue;
  const s = [...g.map((r) => r.share)].sort((a, b) => a - b);
  lines.push(`| ${cat} | ${level || 'native'} | ${bed} | ${chain ? 'phone' : '-'} | ${g.length} | ${med(g.map((r) => r.released))} | ${pct(med(s) * 100, 100)}% | ${Math.round(s[Math.floor(s.length * 0.1)] * 100)}% | ${Math.round(s[Math.min(s.length - 1, Math.floor(s.length * 0.9))] * 100)}% |`);
}

// The registered targets: sustained close blows, no phone chain.
const S = (level: number, bed: string) => rows.filter((r) => r.cat === 'blow_close' && r.sustained && !r.chain && r.level === level && r.bed === bed);
const strong = S(-16, 'quiet');
const soft = S(-40, 'quiet');
const loud = S(-16, 'loud');
const d1med = med(strong.map((r) => r.share));
const d1share = strong.filter((r) => r.share >= 0.5).length / (strong.length || 1);
const d2med = med(soft.map((r) => r.share));
const d2share = soft.filter((r) => r.share <= 0.25).length / (soft.length || 1);
const pairs = strong.map((s) => ({ s, w: soft.find((r) => r.clip === s.clip) })).filter((p) => p.w);
const d3share = pairs.filter((p) => p.s.share - p.w!.share >= 0.35).length / (pairs.length || 1);
const d4med = med(loud.map((r) => r.share));
const verdict = (ok: boolean) => (ok ? 'PASS' : 'FAIL');
lines.push('', '## Registered targets (sustained close blows)', '', '| id | rule | measured | verdict |', '|---|---|---|---|');
lines.push(`| D1 | strong (−16, quiet): median share ≥ 60% and ≥ 50% in ≥ 80% of clips | median ${Math.round(d1med * 100)}%, ${pct(d1share * 100, 100)}% of ${strong.length} clips ≥ 50% | ${verdict(d1med >= 0.6 && d1share >= 0.8)} |`);
lines.push(`| D2 | soft (−40, quiet): median share ≤ 15% and ≤ 25% in ≥ 80% of clips | median ${Math.round(d2med * 100)}%, ${pct(d2share * 100, 100)}% of ${soft.length} clips ≤ 25% | ${verdict(d2med <= 0.15 && d2share >= 0.8)} |`);
lines.push(`| D3 | same clip, strong minus soft ≥ 35 points in ≥ 80% of pairs | ${pct(d3share * 100, 100)}% of ${pairs.length} pairs | ${verdict(d3share >= 0.8)} |`);
lines.push(`| D4 | strong in the loud room (−16, loud): median share ≥ 50% | median ${Math.round(d4med * 100)}% | ${verdict(d4med >= 0.5)} |`);
const softSome = soft.filter((r) => r.released > 0).length;
lines.push('', `Soft breaths that released at least one seed: ${softSome} of ${soft.length}. Median seeds at −28 (moderate, quiet): ${med(S(-28, 'quiet').map((r) => r.released))}.`);

// Real soft-strong pairs from the same person and device: Coswara deep vs shallow at native level.
const cos = rows.filter((r) => r.level === 0);
const byPerson = new Map<string, { deep?: Row; shallow?: Row }>();
for (const r of cos) {
  const person = all.find((c) => c.id === r.clip)!.group;
  const e = byPerson.get(person) ?? {};
  if (r.cat === 'breath_deep') e.deep = r;
  if (r.cat === 'breath_shallow') e.shallow = r;
  byPerson.set(person, e);
}
const cp = [...byPerson.values()].filter((e) => e.deep && e.shallow);
lines.push('', `Coswara, same person and phone, native level (breathing, not blowing; reported): ${cp.length} people; deep released more than shallow in ${cp.filter((e) => e.deep!.released > e.shallow!.released).length}, equal in ${cp.filter((e) => e.deep!.released === e.shallow!.released).length} (${cp.filter((e) => e.deep!.released === 0 && e.shallow!.released === 0).length} released none either way).`);

lines.push('', '## Must-not sounds (reported)', '', '| Category | Scenes | Scenes releasing any seed | Max released |', '|---|---|---|---|');
for (const cat of [...new Set(fRows.map((r) => r.cat))]) {
  const g = fRows.filter((r) => r.cat === cat);
  lines.push(`| ${cat} | ${g.length} | ${g.filter((r) => r.released > 0).length} | ${Math.max(...g.map((r) => r.released))} |`);
}
lines.push('', 'Every must-not scene that released a seed:', '');
for (const r of fRows.filter((r) => r.released > 0)) lines.push(`- ${r.clip} (${r.cat}) ${r.level} dBFS ${r.bed}${r.chain ? ' phone' : ''}: ${r.released} seeds, peak wind ${r.peakWind.toFixed(2)}`);
const md = lines.join('\n') + '\n';
if (arg('--md')) writeFileSync(arg('--md')!, md);
if (arg('--json')) writeFileSync(arg('--json')!, JSON.stringify({ rows, fRows }));
console.log(md);
