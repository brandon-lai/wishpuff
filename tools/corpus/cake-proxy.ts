// Phase 1 proxy for "10 testers each put out candles on their first try":
// chain real blow clips into attempts (blow, breathe in, blow again) over a
// quiet or loud room, run the shipping detector and the cake's own candle
// rules (src/cake/sim.ts), and time each cake to its last flame.
//   node tools/corpus/cake-proxy.ts --split tune|test [--md out.md] [--json out.json]
import { writeFileSync } from 'node:fs';
import { manifest, beds, load, BEDS, MIC_NOISE } from './score.ts';
import { activeSpan, SR, scaleTo, bedOf, micNoise, addAt, phoneChain } from './audio.ts';
import { run } from './run.ts';
import { CandleSim, layout } from '../../src/cake/sim.ts';

const args = process.argv.slice(2);
const arg = (k: string) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
const split = arg('--split') ?? 'tune';
const CASES: [number, 'year' | 'number'][] = [[1, 'year'], [8, 'year'], [30, 'year'], [80, 'number'], [80, 'year']];
const label = (c: [number, string]) => `${c[0]}${c[1] === 'number' ? ' (numbers)' : ''}`;
const AGES = CASES.map(label);
const LEVELS = [-16, -28, -40];
const ATTEMPT_S = 30;
const FIRST_TRY_S = 15;
const CAL_S = 1.5;
const INHALE_S = 1.1;

const all = manifest();
const blows = all.filter((c) => c.split === split && (c.category === 'blow_close' || c.category === 'blow_far'));
const pool = beds(all, split);

interface Row { clip: string; cat: string; sustained: boolean; level: number; bed: string; chain: boolean; age: string; doneAt: number | null; breaths: number; frontFirst: boolean }
const rows: Row[] = [];
let idx = 0;
for (const clip of blows) {
  const ev = load(clip.file);
  const [sa, sz] = activeSpan(ev, 20);
  const sustained = (sz - sa) / SR >= 1;
  for (const level of LEVELS) {
    const blow = scaleTo(ev, level);
    for (const bed of ['quiet', 'loud'] as const) {
      for (const chain of [false, true]) {
        if (chain && level !== -28) continue;
        idx++;
        const len = Math.round(ATTEMPT_S * SR);
        const b = pool[bed][idx % pool[bed].length];
        const x = bedOf(b, len, BEDS[bed], (idx * 7919) % b.length);
        const n = micNoise(len, MIC_NOISE, idx);
        for (let i = 0; i < len; i++) x[i] += n[i];
        for (let at = Math.round(CAL_S * SR); at + blow.length < len; at += blow.length + Math.round(INHALE_S * SR)) addAt(x, blow, at);
        const y = chain ? phoneChain(x) : x;
        const r = run(y);
        for (const cs of CASES) {
          const age = label(cs);
          const sim = new CandleSim(layout(cs[0], cs[1]), cs[0] * 31 + idx);
          let prev = r.frames[0]?.t ?? 0;
          let doneAt: number | null = null;
          let breaths = 0;
          for (const f of r.frames) {
            const dt = f.t - prev;
            prev = f.t;
            if (f.onset) breaths++;
            sim.step(f.wind, dt);
            if (sim.lit === 0) { doneAt = f.t - CAL_S; break; }
          }
          // Did candles go out front (bottom of the screen) first? Check that
          // no candle went out while a candle clearly nearer the front was lit.
          const order = sim.order.map((i) => sim.candles[i]);
          let frontFirst = true;
          for (let k = 1; k < order.length; k++) if (order[k].z > order[k - 1].z + 0.35 && order[k].outAt > order[k - 1].outAt + 0.05) frontFirst = false;
          rows.push({ clip: clip.id, cat: clip.category, sustained, level, bed, chain, age, doneAt, breaths, frontFirst });
        }
      }
    }
  }
}

const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);
const med = (v: number[]) => (v.length ? [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)] : NaN);
const lines: string[] = [];
lines.push(`# Cake proxy (${split} split)`, '', `${blows.length} real blow clips; each attempt is the same person blowing, breathing in for ${INHALE_S} s and blowing again for up to ${ATTEMPT_S} s, after ${CAL_S} s of quiet calibration. Time is from the end of calibration. First try = every candle out within ${FIRST_TRY_S} s.`, '');
lines.push('| Level | Room | Chain | Age | Attempts | Done ≤ 15 s | Done ≤ 30 s | Median time (s) | Median breaths | Front first |', '|---|---|---|---|---|---|---|---|---|---|');
for (const level of LEVELS) for (const bed of ['quiet', 'loud']) for (const chain of [false, true]) for (const age of AGES) {
  const g = rows.filter((r) => r.level === level && r.bed === bed && r.chain === chain && r.age === age);
  if (!g.length) continue;
  const done = g.filter((r) => r.doneAt !== null);
  lines.push(`| ${level} | ${bed} | ${chain ? 'phone' : '-'} | ${age} | ${g.length} | ${pct(g.filter((r) => r.doneAt! <= FIRST_TRY_S && r.doneAt !== null).length, g.length)}% | ${pct(done.length, g.length)}% | ${med(done.map((r) => r.doneAt!)).toFixed(1)} | ${med(done.map((r) => r.breaths))} | ${pct(g.filter((r) => r.frontFirst).length, g.length)}% |`);
}
lines.push('', '## By age, every level and room', '', '| Age | Attempts | Done ≤ 15 s | Median time (s) | Median breaths |', '|---|---|---|---|---|');
for (const age of AGES) {
  const g = rows.filter((r) => r.age === age);
  const done = g.filter((r) => r.doneAt !== null);
  lines.push(`| ${age} | ${g.length} | ${pct(g.filter((r) => r.doneAt !== null && r.doneAt <= FIRST_TRY_S).length, g.length)}% | ${med(done.map((r) => r.doneAt!)).toFixed(1)} | ${med(done.map((r) => r.breaths))} |`);
}
lines.push('', '## Registered targets (sustained clips only)', '', '| Level | Room | Age | Attempts | Done ≤ 15 s | Front first |', '|---|---|---|---|---|---|');
for (const [level, bed] of [[-16, 'quiet'], [-28, 'quiet'], [-16, 'loud'], [-28, 'loud'], [-40, 'quiet'], [-40, 'loud']] as const) for (const age of AGES) {
  const g = rows.filter((r) => r.sustained && !r.chain && r.level === level && r.bed === bed && r.age === age);
  lines.push(`| ${level} | ${bed} | ${age} | ${g.length} | ${pct(g.filter((r) => r.doneAt !== null && r.doneAt <= FIRST_TRY_S).length, g.length)}% | ${pct(g.filter((r) => r.frontFirst).length, g.length)}% |`);
}
const puffs = rows.filter((r) => !r.sustained);
lines.push('', `Sub-second puff clips: ${new Set(puffs.map((r) => r.clip)).size} clips, ${pct(puffs.filter((r) => r.doneAt !== null && r.doneAt <= FIRST_TRY_S).length, puffs.length)}% of their attempts done within 15 s.`);
lines.push('', 'Misses (not out within 15 s):', '');
for (const r of rows.filter((r) => r.doneAt === null || r.doneAt > FIRST_TRY_S)) lines.push(`- ${r.clip} (${r.cat}) ${r.level} dBFS ${r.bed}${r.chain ? ' phone' : ''}, age ${r.age}: ${r.doneAt === null ? 'not out in 30 s' : r.doneAt.toFixed(1) + ' s'}, ${r.breaths} breaths`);
const md = lines.join('\n') + '\n';
if (arg('--md')) writeFileSync(arg('--md')!, md);
if (arg('--json')) writeFileSync(arg('--json')!, JSON.stringify(rows));
console.log(md.split('\n').slice(0, 60).join('\n'));
