# Phase 0 results: the detection spike

Every round is recorded here, including the failures. The pass rule was
pre-registered in [preregistration.md](preregistration.md) and committed (88d29a9)
before any clip was scored. Full per-round tables, including every false
onset with its clip, level, room and time, are in [results/](results/).

## Corpus, honestly weighted

408 clips in 202 groups (see [corpus-manifest.csv](corpus-manifest.csv)). The
weak spot is real blowing: 23 close blows and 9 far ones from Freesound
(different people, mics and rooms; three name a phone). The tuning split has
only 11 close blows, so every blow rule moves in steps of 9 points. Coswara
gives 28 people breathing, coughing and counting on their own phones, which is
the most realistic speech evidence here but contains no blowing. Brandon's
real-phone test on /lab therefore carries Phase 0's blow rules; the corpus
carries the false-trigger rules much more strongly than it carries the blow
rules.

## Tuning round 1 (tuning split, the PRD's starting thresholds)

Detector as first written from the PRD: low band 80–1000 Hz at least 14 dB
over the floor, sub-band flatness at least 0.3, low minus hiss band at least
6 dB, 100 ms onset, wind floor-relative over 24 dB.

| rule | measured | verdict |
|---|---|---|
| B1a strong blow, quiet room | 8/11 = 73% | FAIL |
| B1b strong blow, loud room | 10/11 = 91% | PASS |
| B2 softer blow | 10/11 = 91% | PASS |
| B3 latency | median 60 ms, p90 340 ms | PASS |
| B4 phone-like chain | 16/22 = 73% | FAIL |
| R1 both rooms | 8/11 = 73% | FAIL |
| S1a monotonic | 100% | PASS |
| S1b soft vs strong ranges | −16: 1.00, −40: 0.97 | FAIL |
| F (all must-not categories) | 356 scenes put out a candle | FAIL |

Talking put out a candle in 172 of 280 speech scenes, including all 28
Coswara people counting at their phone's native level. The PRD's three
features don't separate talking from blowing on real recordings: talking
close to a mic is loud, mostly below 1 kHz, and its sub-band flatness
overlaps a blow's. And because strength was measured only against the room's
floor, a quiet room saturated it: a blow at −40 dBFS already read 0.97.

## What changed (all measured on the tuning split only)

Tools: `tools/corpus/features.ts` (feature percentiles per category) and
`tools/corpus/sweep.ts` (replays the detector for many rules from cached band
powers; it reproduces the real harness exactly).

Tried and dropped: larger FFTs (flatness improves only slightly), cepstral
peak prominence (doesn't separate per frame), a spectral-tilt gate (cut false
triggers to 72 but lost a third of loud-room blows), steadiness gates (std-dev
of the low band over 200 ms; rejected blows before talking).

Kept:

1. **A shape score.** A logistic model over flatness and eight band levels
   relative to the low band (80 Hz to 3 kHz), fitted on tuning-split frames
   that were at least 14 dB over the floor: 13 blow clips' frames against
   every must-not category's, each scene weighted equally. It's smoothed over
   60 ms and must reach 0.6. Its weights say what it learned: flatness counts
   most, and energy at 400–600 Hz and 2–3 kHz relative to the low band (vowel
   formants, speech's upper harmonics) counts against breath.
2. **Absolute-anchored strength.** Wind is the low band's level above
   max(−72 dB, floor + 3 dB), over 30 dB. A strong blow at −16 dBFS reads
   about 0.94 and a soft one at −40 about 0.2, in either room.
3. The old low/hiss ratio is subsumed by the score and switched off
   (`minLowHighDb: −99`); /lab still shows it.

## Tuning round 2 (tuning split, the frozen detector)

| rule | measured | verdict |
|---|---|---|
| B1a | 9/11 = 82% | FAIL |
| B1b | 8/11 = 73% | FAIL |
| B2 | 8/11 = 73% | FAIL |
| B3 | median 120 ms, p90 2210 ms | FAIL |
| B4 | 14/22 = 64% | FAIL |
| R1 | 8/11 = 73% | FAIL |
| S1a | 9/9 = 100% | PASS |
| S1b | −16: 0.94, −40: 0.20 | PASS |
| S2 | 0/14 | FAIL (see below) |
| F-speech | 0 of 280 | PASS |
| F-vowel | 0 of 196 | PASS |
| F-singing | 2 of 36 | FAIL |
| F-whisper | 8 of 48 | FAIL |
| F-cough | 2 of 128 | FAIL |
| F-tap | 10 of 48 | FAIL |
| F-music | 3 of 24 | FAIL |

False candles fell from 356 to 25, talking from 172 to 0. The cost is about
two loud-room blows in eleven.

What is left, and why:

- **Two B1a misses are the pre-registered window, not the detector.**
  fs432170 and fs727945 fire at 1.60 s, on a quieter lead-in before the
  "active" window the scorer marks; the rule only counts onsets from 50 ms
  before it. Those two clips are also the B3 p90 outlier. The verdict stands
  as pre-registered; under a window that opens 500 ms earlier both pass.
- **fs831946 is a 300 ms puff** (a "Dji-Mic3" test); too short to put out a
  candle by design.
- **Handling the phone (F-tap)** is rubbing and knocking right on the mic:
  broadband, loud and low, which is what a blow looks like. Six "tap" clips
  are handling, not tapping; a pure finger tap rarely passes the 100 ms run.
- **Whispering (F-whisper)** is real turbulent airflow. It isn't in the PRD's
  false-trigger table; it can flicker and occasionally put out a candle.
- **S2 is badly posed.** Coswara's "shallow" task is fast, sharp panting and
  its "deep" task is slow breathing; neither is blowing. Shallow pants trigger
  tiny onsets (wind 0.06–0.08, far below what fills a candle) and deep breaths
  trigger nothing, so "deep ≥ shallow" fails although both read as
  near-zero wind. Kept as pre-registered and reported.

The detector was frozen in the commit that adds this file.
