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

## Test round 1 (test split, detector frozen at 92378ad)

| rule | measured | verdict |
|---|---|---|
| B1a | 8/8 = 100% | PASS |
| B1b | 8/8 = 100% | PASS |
| B2 | 8/8 = 100% | PASS |
| B3 | median 143 ms, p90 717 ms | FAIL |
| B4 | 16/16 = 100% | PASS |
| R1 | 8/8 = 100% | PASS |
| S1a | 8/8 = 100% | PASS |
| S1b | −16: 1.00, −40: 0.25 | PASS |
| S2 | 0/8 | FAIL (badly posed, as above) |
| F-speech | 0 of 148 | PASS |
| F-vowel | 0 of 112 | PASS |
| F-singing | 11 of 24 | FAIL |
| F-whisper | 1 of 24 | FAIL |
| F-cough | 0 of 74 | PASS |
| F-tap | 7 of 24 | FAIL |
| F-music | 1 of 18 | FAIL |

Every blow rule passed on unseen blows. Singing failed badly: three of the
test split's four singing clips are group "Happy Birthday" recordings
(children, a car full of people), which are breathy between notes; the
tuning split's singing was mostly solo. That's the PRD's own warning ("people
will sing first, then blow"), so it had to be fixed. Details in
[results/test-round1.md](results/test-round1.md).

## Fix after test round 1 (tuned on the tuning split only)

A **voice veto**: any loud frame with a clear harmonic peak (the mean of the
three strongest peaks between 120 Hz and 1.2 kHz stands at least 12 dB over
the median of their ±140 Hz neighbourhood) blocks breath frames for the next
150 ms. Swept on the tuning split (12/15/18/22 dB × 150/300/500 ms): 12 dB
and 150 ms removed the tuning split's singing false candles and cost no blow.
Blow frames' prominence sits at 4.5/6.5/8.8 dB (p10/p50/p90); sung frames at
7.7/15/34.

## Tuning round 3 (tuning split, with the veto)

Blow rules unchanged from round 2 (B1a 82%, B1b 73%, B2 73%, B4 64%, S1b
0.92 vs 0.20). F-singing 0 of 36, F-speech 0, F-vowel 0, F-cough 2,
F-whisper 8, F-tap 9, F-music 3. Frozen again in the commit that adds this
section, then the test split was rescored.

## Test round 2 (test split, detector frozen with the veto)

| rule | measured | verdict |
|---|---|---|
| B1a, B1b, B2, B4, R1 | 8/8, 8/8, 8/8, 16/16, 8/8 | PASS |
| B3 | median 153 ms, p90 917 ms | FAIL |
| S1a | 100% | PASS |
| S1b | −16: 1.00, −40: 0.25 | PASS |
| S2 | 0/8 | FAIL (badly posed) |
| F-speech, F-vowel, F-cough | 0 of 148, 0 of 112, 0 of 74 | PASS |
| F-singing | 6 of 24 (was 11) | FAIL |
| F-whisper | 1 of 24 | FAIL |
| F-tap | 6 of 24 | FAIL |
| F-music | 1 of 18 | FAIL |

**Verdict as pre-registered: FAIL.** What the failures are:

- **Singing, 5 of the 6:** the onsets land 0.15–0.25 s after the clip starts,
  before anyone sings. fs759392 ("3 people celebrating a birthday in a
  traffic jam") opens on car-interior rumble at about −55 dB in the low band,
  30 dB over the quiet room the detector calibrated on; fs574342 and fs853098
  open on outdoor ambience. The scene builder drops each recording, with its
  own background, into a room *after* the 1 s calibration, so the detector
  never had the chance to learn that background. In use, calibration runs in
  the same room as the singing. This is a weakness of the scene construction
  rather than of the detector, but it was not foreseen in the
  pre-registration, so the verdict stands.
- **Tap, 5 of 6 on the phone-like chain:** the chain's compressor and AGC lift
  handling noise between knocks into a sustained broadband bed.
- **B3:** fs720066's first onset comes 917 ms after its marked start; it
  still puts out the candle at 2.75 s.
- **S2:** as in tuning, Coswara's "shallow" (panting) reads as tiny onsets of
  wind 0.06–0.08 and "deep" as nothing.

Blowing is solid on unseen clips: every strong, soft, loud-room and
phone-chain blow put out the candle, at a median of 153 ms to onset.
Talking, sustained vowels and coughs never did. What's left are the cases a
blow detector built on loudness and noisiness can't fully rule out: rubbing
the phone and whispering right into it. The product answers those with the
candle meter (a blip doesn't put a candle out) and the hold-to-blow
fallback, and Brandon's phones on /lab are the next test.

No further rounds: further changes would be fitting the test split.

## Self-feedback (the app's own sounds)

Full table: [results/feedback.md](results/feedback.md). App sounds are synthesised in `src/audio/synth.ts` (the same functions the browser uses to fill its AudioBuffers), double high-passed at 2.4 kHz, so they sit above the detector's 80–1000 Hz band. None play during calibration, and the detector is told when one is playing (`setAppSound`, which raises the wind reference by up to 8 dB).

- **Scripted:** 108 runs mixing whoosh, room tone and chime into quiet and loud test-split rooms at −36, −24 and −12 dBFS (a strong corpus blow is −16), plain, through the phone chain and through a clipping "speaker". No onset at all, so no candle.
- **Loop:** 80 runs where a real test-split blow starts it and every onset (or wind > 0.1) fires another whoosh 80 ms later. No run had more late onsets than the same blow with the whoosh off. The first pass flagged one clip (fs720066) as looping at every level; the whoosh-off control showed those late onsets are the recording's own trailing breaths, so the control was added to the rule.

## Browser path and engines

Full write-up: [results/browser-path.md](results/browser-path.md).

- **Same numbers in the browser.** Twelve test-split scenes through Chrome's fake microphone into the real /lab match the Node harness within the stated tolerance (lowDb 1.5 dB median / 4 dB p90, flatness 0.06 / 0.16, peak wind ±0.03, same outcome per scene).
- **Harness fix found on the way.** On macOS the sandboxed audio service cannot read the fake-capture file and Chrome delivers digital silence with the correct "Fake" label; tools/chrome/cdp.mjs now runs the audio service in-process whenever a file is given. Any earlier "silent" fake-mic run would have been meaningless; none was used as evidence.
- **Chrome with its own processing on:** every blow survives; AGC inflates soft blows (0.33 → 0.83); voice categories stay clean; handling noise gets pumped (tap onsets 2 → 9).
- **Firefox** honours all three flags off. **WebKit** cannot be asked to turn off noise suppression or auto gain (no such constraints), which is why the iPhone is the platform to test first on /lab.
