# Dandelion seed proxy on the real browser path

**What this tests.** Real test-split blow clips go into real Chrome's microphone through `--use-file-for-fake-audio-capture`, and the production build of `/dandelion` decides, started by a real tap through CDP. Every run checked that the track's label was Chrome's fake device ("Fake Default Audio Input"), and all 44 were.

- **Harness:** `tools/chrome/make-seed-scenes.ts` renders the scenes and `tools/chrome/dandelion-browser.mjs` plays them. `tools/chrome/seed-browser-summary.mjs` scores them.
- **Device:** GPU on, 390×844, an Android Chrome user agent so the page applies phone wind. The drawing tier was "high" (320 seeds) in every run.
- **Scenes:** each is a 3 s lead-in, one breath, and a 5 s tail. That's 3 s of silent calibration and settling before anything is played.
- **Clips:** the 8 sustained close blows in the test split, each at −16, −28 and −40 dBFS over the quiet room and at −16 over the loud room. Plus 6 Coswara people's deep and shallow breathing at their phone's native level.
- **Load average** during the run was 3.3 to 6.2 (other workers rendering on the same Mac). Two Chromes ran in parallel.

The targets are the ones pre-registered for the offline proxy (`docs/preregistration.md`, Phase 2 addendum, D1–D4). The detector and the seed rules were frozen before this run.

## Results

| Level dBFS | Room | Clips | Median released (of 320) | Median share | Lowest | Highest | Median peak wind |
|---|---|---|---|---|---|---|---|
| −16 (strong) | quiet | 8 | 310 | 97% | 51% | 98% | 0.93 |
| −28 (moderate) | quiet | 8 | 138 | 43% | 31% | 54% | 0.62 |
| −40 (soft) | quiet | 8 | 7.5 | 2% | 0% | 18% | 0.29 |
| −16 (strong) | loud | 8 | 272 | 85% | 68% | 98% | 0.91 |

| Target | Result | Verdict |
|---|---|---|
| D1. Strong: median ≥ 60%, and ≥ 50% in ≥ 80% of clips | median 97%; 8 of 8 clips ≥ 50% | **Pass** |
| D2. Soft: median ≤ 15%, and ≤ 25% in ≥ 80% of clips | median 2%; 8 of 8 clips ≤ 25% | **Pass** |
| D3. Same clip, strong minus soft ≥ 35 points in ≥ 80% of pairs | 8 of 8 pairs; differences 51 to 97 points | **Pass** |
| D4. Strong in the loud room: median ≥ 50% | 85% | **Pass** |

**Soft against strong, in plain terms.** A soft breath (−40 dBFS) loosens a few seeds: 0 to 58 of 320, a median of 7.5. A strong one (−16) clears nearly all of the head: a median of 310. The moderate level sits clearly between them at 31–54%. So the order is right at every level, for every clip.

**The browser against the offline proxy.** These are close to the offline proxy's numbers for the same clips (offline: −16 quiet 100%, −28 69%, −40 3%, −16 loud 100%). The browser releases a little less at −28 and in the loud room. The lowest strong clip, fs720066 at 51%, is a breathy blow with several short onsets rather than one sustained one.

## Breathing that isn't blowing

Coswara's deep breathing released nothing in all 6 people. The panting "shallow" task reached a wind of 0.06–0.08 in short onsets, below the weakest seed's attach strength, so it also released nothing. Breathing near the phone sways the head and keeps the seeds on it, which is what the PRD wants.

## What this doesn't prove

The fake microphone feeds Chrome a file. There's no acoustic path: no phone mic, no case, and no breath striking the capsule. How many seeds a real person's soft and strong breaths release on an iPhone needs a real phone. `/lab` shows the wind those breaths produce.
