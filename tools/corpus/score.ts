/**
 * Score the shipping detector on one split of the private corpus.
 *
 *   node tools/corpus/score.ts --split tune [--params p.json] [--out results/x.json] [--only blow_close]
 *
 * Scenes, levels and pass rules are the ones pre-registered in
 * docs/preregistration.md. The corpus itself lives outside the repo
 * (WISHPUFF_CORPUS, default ../wishpuff-corpus).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { addAt, activeSpan, bedOf, decode, micNoise, phoneChain, scaleTo, trim, SR } from './audio.ts';
import { run } from './run.ts';
import type { DetectorParams } from '../../src/detector/detector.ts';

export const CORPUS = process.env.WISHPUFF_CORPUS ?? new URL('../../../wishpuff-corpus', import.meta.url).pathname;

export interface Clip {
  id: string;
  file: string;
  category: string;
  group: string;
  split: string;
  synthetic: string;
}

export function manifest(): Clip[] {
  const rows = parseCsv(readFileSync(`${CORPUS}/meta/manifest.csv`, 'utf8'));
  const head = rows[0];
  return rows.slice(1).filter((v) => v.length === head.length).map((v) => Object.fromEntries(head.map((h, i) => [h, v[i]])) as unknown as Clip);
}

/** RFC 4180 CSV (quoted fields may hold commas, quotes and newlines; CRLF rows). */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') (cur += '"'), i++;
      else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') row.push(cur), (cur = '');
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cur);
      rows.push(row);
      row = [];
      cur = '';
    } else cur += c;
  }
  if (cur || row.length) row.push(cur), rows.push(row);
  return rows;
}


/** Pre-registered levels, dBFS of the event's active RMS. */
export const LEVELS: Record<string, number[]> = {
  blow_close: [-16, -28, -40],
  blow_far: [-16, -28, -40],
  breath_deep: [-16, -28, -40],
  breath_shallow: [-16, -28, -40],
  speech: [-42, -30],
  vowel: [-42, -30],
  singing: [-42, -30],
  whisper: [-50, -38],
  shh: [-40, -28],
  cough: [-34, -22],
  laugh: [-36, -24],
  tap: [-30, -18],
  music: [-44, -32],
  wind: [-40, -28],
  fan: [-50, -38],
};
export const BEDS = { quiet: -70, loud: -46 } as const;
export const MIC_NOISE = -84;
export const PRE_S = 1.5;
export const TAIL_S = 1.5;
export const BLOWS = new Set(['blow_close', 'blow_far', 'breath_deep', 'breath_shallow']);
export const MUST_NOT = new Set(['speech', 'vowel', 'singing', 'whisper', 'cough', 'tap', 'music']);

export interface Scene {
  clip: Clip;
  level: number;
  bed: keyof typeof BEDS;
  chain: boolean;
}

export function scenesFor(clips: Clip[]): Scene[] {
  const out: Scene[] = [];
  for (const clip of clips) {
    const lv = LEVELS[clip.category];
    if (!lv) continue;
    for (const level of lv) for (const bed of ['quiet', 'loud'] as const) out.push({ clip, level, bed, chain: false });
    // A platform that ignores "processing off": strongest and middle levels.
    const hi = BLOWS.has(clip.category) ? lv.slice(0, 2) : lv.slice(-1);
    for (const level of hi) for (const bed of ['quiet', 'loud'] as const) out.push({ clip, level, bed, chain: true });
    // Coswara was recorded through a web page on each participant's own
    // device, so its native levels are real: breathing and counting at the
    // same person's gain. Level 0 means "as recorded".
    if (clip.group.startsWith('coswara:')) out.push({ clip, level: 0, bed: 'quiet', chain: false });
  }
  return out;
}

const cacheDir = `${CORPUS}/cache`;
const decoded = new Map<string, Float32Array>();
export function load(file: string): Float32Array {
  let x = decoded.get(file);
  if (!x) {
    x = trim(decode(`${CORPUS}/${file}`, cacheDir));
    decoded.set(file, x);
  }
  return x;
}

let bedsBySplit: Record<string, Record<string, Float32Array[]>> | null = null;
export function beds(all: Clip[], split: string): Record<string, Float32Array[]> {
  if (!bedsBySplit) bedsBySplit = {};
  if (!bedsBySplit[split]) {
    const pick = (cat: string) => all.filter((c) => c.category === cat && c.split === split).map((c) => decode(`${CORPUS}/${c.file}`, cacheDir));
    bedsBySplit[split] = { quiet: pick('room_quiet'), loud: pick('room_loud') };
  }
  return bedsBySplit[split];
}

/** Build one scene's mic signal; returns the signal and the event's active span in seconds. */
export function render(sc: Scene, bedPool: Record<string, Float32Array[]>, idx: number): { x: Float32Array; ev: [number, number] } {
  const ev = sc.level === 0 ? load(sc.clip.file) : scaleTo(load(sc.clip.file), sc.level);
  const len = Math.round((PRE_S + TAIL_S) * SR) + ev.length;
  const pool = bedPool[sc.bed];
  const b = pool.length ? pool[idx % pool.length] : new Float32Array(SR);
  const x = bedOf(b, len, BEDS[sc.bed], (idx * 7919) % b.length);
  const n = micNoise(len, MIC_NOISE, idx + 1);
  for (let i = 0; i < len; i++) x[i] += n[i];
  const at = Math.round(PRE_S * SR);
  addAt(x, ev, at);
  const [a, z] = activeSpan(ev, 20);
  const y = sc.chain ? phoneChain(x) : x;
  return { x: y, ev: [(at + a) / SR, (at + z) / SR] };
}

export interface SceneResult {
  id: string;
  category: string;
  group: string;
  level: number;
  bed: string;
  chain: boolean;
  evStart: number;
  evEnd: number;
  onsets: number[];
  detected: boolean;
  latencyMs: number | null;
  candleAt: number | null;
  peakWind: number;
  meterPeak: number;
  tooLoud: boolean;
}

export function scoreScene(sc: Scene, bedPool: Record<string, Float32Array[]>, idx: number, params: Partial<DetectorParams>): SceneResult {
  const { x, ev } = render(sc, bedPool, idx);
  const r = run(x, params);
  const inEv = (t: number) => t >= ev[0] - 0.05 && t <= ev[1] + 0.3;
  const evOnsets = r.onsets.filter(inEv);
  const winds = r.frames.filter((f) => f.t >= ev[0] && f.t <= ev[1] + 0.3).map((f) => f.wind).sort((a, b) => a - b);
  const peakWind = winds.length ? winds[Math.floor(winds.length * 0.95)] : 0;
  return {
    id: sc.clip.id,
    category: sc.clip.category,
    group: sc.clip.group,
    level: sc.level,
    bed: sc.bed,
    chain: sc.chain,
    evStart: +ev[0].toFixed(3),
    evEnd: +ev[1].toFixed(3),
    onsets: r.onsets.map((t) => +t.toFixed(3)),
    detected: evOnsets.length > 0,
    latencyMs: evOnsets.length ? Math.round((evOnsets[0] - ev[0]) * 1000) : null,
    candleAt: r.meterKillAt === null ? null : +r.meterKillAt.toFixed(3),
    peakWind: +peakWind.toFixed(3),
    meterPeak: +r.meterPeak.toFixed(3),
    tooLoud: r.tooLoud,
  };
}

function main(): void {
  const args = process.argv.slice(2);
  const arg = (k: string) => {
    const i = args.indexOf(k);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const split = arg('--split') ?? 'tune';
  const params = arg('--params') ? JSON.parse(readFileSync(arg('--params')!, 'utf8')) : {};
  const only = arg('--only')?.split(',');
  const all = manifest();
  const clips = all.filter((c) => c.split === split && LEVELS[c.category] && (!only || only.includes(c.category)));
  const pool = beds(all, split);
  const scenes = scenesFor(clips);
  const t0 = Date.now();
  const results = scenes.map((sc, i) => scoreScene(sc, pool, i, params));
  const out = arg('--out') ?? `${CORPUS}/results/${split}-${Date.now()}.json`;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify({ split, params, results }, null, 1));
  console.log(`scored ${results.length} scenes from ${clips.length} clips in ${((Date.now() - t0) / 1000).toFixed(1)} s -> ${out}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
