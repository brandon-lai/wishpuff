/**
 * Apply the pre-registered pass rules (docs/preregistration.md) to a results
 * file from score.ts and print the verdict plus every false onset.
 *
 *   node tools/corpus/rules.ts <results.json> [--md out.md]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { BLOWS, MUST_NOT, type SceneResult } from './score.ts';

const pct = (a: number, b: number) => (b ? (100 * a) / b : NaN);
const med = (v: number[]) => {
  if (!v.length) return NaN;
  const s = [...v].sort((a, b) => a - b);
  return s[Math.floor((s.length - 1) / 2)];
};
const q = (v: number[], p: number) => {
  if (!v.length) return NaN;
  const s = [...v].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(p * s.length))];
};

export interface Rule {
  id: string;
  text: string;
  value: string;
  pass: boolean | null;
}

export function evaluate(R: SceneResult[]): { rules: Rule[]; table: string[]; falses: string[] } {
  const rules: Rule[] = [];
  const sel = (cat: string, level: number, bed: string, chain = false) =>
    R.filter((r) => r.category === cat && r.level === level && r.bed === bed && r.chain === chain);
  const det = (rs: SceneResult[]) => rs.filter((r) => r.detected && r.candleAt !== null).length;

  const b16q = sel('blow_close', -16, 'quiet');
  const b16l = sel('blow_close', -16, 'loud');
  const b28q = sel('blow_close', -28, 'quiet');
  rules.push({ id: 'B1a', text: 'Close blows, strong (-16 dBFS), quiet room: detected and candle-capable >= 90%', value: `${det(b16q)}/${b16q.length} = ${pct(det(b16q), b16q.length).toFixed(0)}%`, pass: pct(det(b16q), b16q.length) >= 90 });
  rules.push({ id: 'B1b', text: 'Close blows, strong, loud room (-46 dBFS restaurant): >= 85%', value: `${det(b16l)}/${b16l.length} = ${pct(det(b16l), b16l.length).toFixed(0)}%`, pass: pct(det(b16l), b16l.length) >= 85 });
  rules.push({ id: 'B2', text: 'Close blows, softer or farther (-28 dBFS), quiet room: >= 75%', value: `${det(b28q)}/${b28q.length} = ${pct(det(b28q), b28q.length).toFixed(0)}%`, pass: pct(det(b28q), b28q.length) >= 75 });
  const lat = b16q.filter((r) => r.latencyMs !== null).map((r) => r.latencyMs!);
  rules.push({ id: 'B3', text: 'Onset latency at -16 quiet: median <= 250 ms and p90 <= 500 ms', value: `median ${med(lat)} ms, p90 ${q(lat, 0.9)} ms`, pass: med(lat) <= 250 && q(lat, 0.9) <= 500 });
  const c16 = [...sel('blow_close', -16, 'quiet', true), ...sel('blow_close', -16, 'loud', true)];
  rules.push({ id: 'B4', text: 'Phone-like chain (HPF, compressor, AGC), strong blows, both rooms: >= 80%', value: `${det(c16)}/${c16.length} = ${pct(det(c16), c16.length).toFixed(0)}%`, pass: pct(det(c16), c16.length) >= 80 });
  const both = b16q.filter((r) => r.detected && b16l.find((l) => l.id === r.id && l.detected));
  rules.push({ id: 'R1', text: 'Same strong blow detected over both quiet and loud rooms: >= 85% of clips', value: `${both.length}/${b16q.length} = ${pct(both.length, b16q.length).toFixed(0)}%`, pass: pct(both.length, b16q.length) >= 85 });

  // Strength
  const ids = [...new Set(R.filter((r) => r.category === 'blow_close').map((r) => r.id))];
  let mono = 0;
  let monoN = 0;
  const p16: number[] = [];
  const p40: number[] = [];
  for (const id of ids) {
    const w = [-40, -28, -16].map((l) => R.find((r) => r.id === id && r.level === l && r.bed === 'quiet' && !r.chain)?.peakWind ?? 0);
    p16.push(w[2]);
    p40.push(w[0]);
    if (w[2] > 0) {
      monoN++;
      if (w[1] >= w[0] - 0.02 && w[2] >= w[1] - 0.02) mono++;
    }
  }
  rules.push({ id: 'S1a', text: 'Strength non-decreasing with gain (-40/-28/-16, 0.02 slack) for >= 90% of blow clips', value: `${mono}/${monoN} = ${pct(mono, monoN).toFixed(0)}%`, pass: pct(mono, monoN) >= 90 });
  rules.push({ id: 'S1b', text: 'Soft and strong land in different ranges: median peak wind at -16 >= 0.6, at -40 <= 0.4, gap >= 0.3', value: `-16: ${med(p16).toFixed(2)}, -40: ${med(p40).toFixed(2)}`, pass: med(p16) >= 0.6 && med(p40) <= 0.4 && med(p16) - med(p40) >= 0.3 });
  // Real pairs: Coswara shallow vs deep breathing, same person and device, at native level.
  const pairs = R.filter((r) => r.category === 'breath_deep' && r.level === 0);
  let up = 0;
  let pn = 0;
  for (const d of pairs) {
    const s = R.find((r) => r.category === 'breath_shallow' && r.group === d.group && r.level === 0 && r.bed === d.bed);
    if (!s || (d.peakWind === 0 && s.peakWind === 0)) continue;
    pn++;
    if (d.peakWind >= s.peakWind) up++;
  }
  rules.push({ id: 'S2', text: 'Real soft/strong pairs (Coswara shallow vs deep exhale, own device, native level): deep >= shallow in >= 70% of pairs where either triggers', value: pn ? `${up}/${pn} = ${pct(up, pn).toFixed(0)}%` : 'no pairs scored', pass: pn ? pct(up, pn) >= 70 : null });

  // False triggers
  const falses: string[] = [];
  const kill = R.filter((r) => MUST_NOT.has(r.category) && r.candleAt !== null);
  for (const r of R.filter((r) => !BLOWS.has(r.category))) {
    for (const t of r.onsets) falses.push(`${r.category}\t${r.id}\t${r.level} dBFS\t${r.bed}${r.chain ? '+chain' : ''}\tonset ${t.toFixed(2)} s${r.candleAt !== null ? `\tCANDLE OUT at ${r.candleAt.toFixed(2)} s` : ''}`);
  }
  for (const cat of ['speech', 'vowel', 'singing', 'whisper', 'cough', 'tap', 'music']) {
    const rs = R.filter((r) => r.category === cat);
    const k = rs.filter((r) => r.candleAt !== null).length;
    rules.push({ id: `F-${cat}`, text: `${cat}: zero false breaths that put out a candle`, value: `${k} of ${rs.length} scenes (${rs.filter((r) => r.onsets.length).length} with any onset)`, pass: rs.length ? k === 0 : null });
  }
  void kill;

  const table: string[] = [];
  const cats = [...new Set(R.map((r) => r.category))].sort();
  table.push('| category | level | bed | chain | scenes | any onset | candle out | median peak wind |');
  table.push('|---|---|---|---|---|---|---|---|');
  for (const c of cats) {
    const combos = [...new Set(R.filter((r) => r.category === c).map((r) => `${r.level}|${r.bed}|${r.chain}`))];
    for (const k of combos) {
      const [l, b, ch] = k.split('|');
      const rs = R.filter((r) => r.category === c && String(r.level) === l && r.bed === b && String(r.chain) === ch);
      table.push(`| ${c} | ${l} | ${b} | ${ch === 'true' ? 'phone' : ''} | ${rs.length} | ${rs.filter((r) => r.onsets.length).length} | ${rs.filter((r) => r.candleAt !== null).length} | ${med(rs.map((r) => r.peakWind)).toFixed(2)} |`);
    }
  }
  return { rules, table, falses };
}

function main(): void {
  const file = process.argv[2];
  const md = process.argv.indexOf('--md');
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const { rules, table, falses } = evaluate(data.results);
  const lines: string[] = [];
  lines.push(`Split: ${data.split}. Scenes: ${data.results.length}.`, '');
  lines.push('| rule | pre-registered | measured | verdict |', '|---|---|---|---|');
  for (const r of rules) lines.push(`| ${r.id} | ${r.text} | ${r.value} | ${r.pass === null ? 'n/a' : r.pass ? 'PASS' : 'FAIL'} |`);
  lines.push('', ...table, '', 'Every onset on a non-blow clip (category, clip, level, room, time):', '```', ...falses, '```');
  const text = lines.join('\n');
  if (md >= 0) writeFileSync(process.argv[md + 1], text);
  console.log(rules.map((r) => `${r.pass === null ? 'n/a ' : r.pass ? 'PASS' : 'FAIL'} ${r.id}: ${r.value}`).join('\n'));
  console.log(`non-blow onsets: ${falses.length}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
