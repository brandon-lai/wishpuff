// Render a handful of test-split scenes to 16-bit WAVs for the real Chrome
// fake-microphone path (tools/chrome/browser-path.mjs).
//   node tools/chrome/render-scenes.ts <outdir> [split]
import { mkdirSync } from 'node:fs';
import { manifest, scenesFor, beds, render } from '../corpus/score.ts';
import { writeWav16 } from '../corpus/audio.ts';

const [outDir = '/tmp/wp/bp', split = 'test'] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const all = manifest();
const clips = all.filter((c) => c.split === split);
const pool = beds(all, split);
const want: [string, 'quiet' | 'loud', boolean, number][] = [
  ['blow_close', 'quiet', false, 0], ['blow_close', 'loud', false, 1], ['blow_far', 'quiet', false, 0],
  ['blow_close', 'quiet', true, 2], ['speech', 'quiet', false, 0], ['speech', 'loud', false, 1],
  ['singing', 'quiet', false, 0], ['tap', 'quiet', false, 0], ['music', 'loud', false, 0],
  ['whisper', 'quiet', false, 0], ['cough', 'quiet', false, 0], ['blow_close', 'quiet', false, 3],
];
const scenes = scenesFor(clips);
let i = 0;
for (const [cat, bed, chain, nth] of want) {
  const cands = scenes.filter((s) => s.clip.category === cat && s.bed === bed && s.chain === chain && s.level !== 0);
  const byClip = [...new Map(cands.map((s) => [s.clip.id, s])).values()];
  const sc = byClip[nth % Math.max(1, byClip.length)];
  if (!sc) { console.log(`no ${cat}`); continue; }
  const { x, ev } = render(sc, pool, i);
  const name = `${String(i).padStart(2, '0')}-${cat}-${bed}${chain ? '-chain' : ''}-${sc.clip.id}-${sc.level}.wav`;
  writeWav16(`${outDir}/${name}`, x);
  console.log(name, ev.map((v) => v.toFixed(2)).join('–'));
  i++;
}
