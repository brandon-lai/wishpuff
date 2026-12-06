# Phase 0 gate: pre-registration

Committed together with the corpus split (`docs/corpus-manifest.csv`) and the scoring harness, **before any clip
was scored**. Nothing here changes after the first tuning run; if a rule turns out to be badly posed, the report
says so and keeps the original verdict next to any new one.

## What is being tested

The shipping detector, `src/detector/detector.ts`, fed by `src/detector/spectrum.ts` (an AnalyserNode in plain
TypeScript: Blackman window, |X|/N, `smoothingTimeConstant` 0, 20·log10, fftSize 2048, read 60 times a second).
`tools/corpus/score.ts` builds each scene; `tools/corpus/rules.ts` applies the rules below.

## The corpus and the split

Real recordings of real people, openly licensed (CC0, CC BY 3.0/4.0). Sources: Freesound (fetched without an
account), and the Coswara dataset (IISc LEAP Lab, CC BY 4.0), recorded by participants on their own devices
through a web page. macOS `say` adds ten synthetic talking clips; they are marked `synthetic=yes` in the manifest
and are never the only evidence for a rule.

The split is by **source group** (Freesound uploader, Coswara participant, `say` voice), never by clip, so near
duplicates from one person can't sit on both sides. The assignment is a SHA-256 of the group name with a fixed
salt, filled greedily towards 50% tuning, 30% test and 20% reserve per category. Room beds are split the same way,
so test scenes are mixed over rooms the tuning never heard.

- **Tuning**: the detector may be adjusted while looking at these results.
- **Test**: scored only with a frozen (committed) detector. A failure means fix, freeze again and rescore; every
  round is reported.
- **Reserve**: scored exactly once, at the end of the build, with the final detector.

Split sizes (clips; tuning / test / reserve): close blows 11/8/4, candle blown from a distance 4/3/2, Coswara
deep breathing 14/8/6 and shallow 14/8/6, talking 42/22/15, sustained vowels 28/16/12, singing 6/4/8, whispering
8/4/2, "shh" 8/5/3, coughs 19/11/7, laughter 5/3/2, taps and handling 8/4/3, music 4/3/2, outdoor wind 8/5/4, fan
and air conditioning 9/6/4, quiet rooms 7/4/5, loud rooms 7/4/3. 408 clips in all, from 202 source groups.

## Scenes

Each scene is 1.5 s of room, the event, then 1.5 s of room. The detector calibrates on the first second, as the
app does. Every scene also carries microphone self-noise at −84 dBFS.

Levels are the event's active RMS (10 ms blocks within 20 dB of its loudest block), chosen from rough sound
pressure levels at a phone mic with processing off (about −26 dBFS at 94 dB SPL):

| category | levels, dBFS | reasoning |
|---|---|---|
| blowing, breathing | −16, −28, −40 | a strong blow a few cm from the mic port often clips; −28 is softer or farther; −40 is a soft breath at arm's length |
| talking, sustained vowels, singing | −42, −30 | talking at 30 cm is about 70 dB SPL; −30 is loud singing or talking close |
| whispering | −50, −38 | |
| "shh" | −40, −28 | |
| coughs | −34, −22 | |
| laughter | −36, −24 | |
| taps and handling | −30, −18 | structure-borne, very loud at the mic |
| music in the room | −44, −32 | |
| outdoor wind, fan or air conditioning | −40, −28 / −50, −38 | |

Rooms: a quiet room at −70 dBFS and a loud room (restaurant, café) at −46 dBFS, each scene over both.
Phone-like chain (a stand-in for a platform that ignores "processing off"): 120 Hz high-pass, 4:1 compressor above
−24 dBFS, slow AGC towards −20 dBFS with up to +18 dB, soft clip. Applied to blows at −16 and −28 and to every
other category at its louder level, over both rooms.

Coswara clips are also scored **as recorded** (level 0 = native gain), because the same person's breathing and
counting on the same device keep their real relative level.

## Definitions

- **Detected**: a breath onset between 50 ms before the event's active start and 300 ms after its end.
- **Onset latency**: onset time minus the event's active start.
- **Puts out a candle**: the cake's own candle meter (`src/detector/meter.ts`, shared by the scene) for the
  easiest candle the cake can deal (resistance 0.25 wind-seconds, full reach) reaches its resistance. Wind below
  0.06 doesn't fill it and it drains at 0.35 per second.
- **Peak wind**: 95th percentile of the detector's wind over the event.

## Pass rules

| id | rule |
|---|---|
| B1a | Close blows at −16 dBFS over the quiet room: detected **and** puts out a candle in ≥ 90% of clips |
| B1b | The same over the loud room: ≥ 85% |
| B2 | Close blows at −28 dBFS over the quiet room: ≥ 75% |
| B3 | Onset latency at −16, quiet: median ≤ 250 ms and 90th percentile ≤ 500 ms |
| B4 | Phone-like chain, close blows at −16, both rooms: ≥ 80% |
| R1 | The same strong blow is detected over both the quiet and the loud room in ≥ 85% of clips |
| S1a | Peak wind is non-decreasing from −40 to −28 to −16 (0.02 slack) for ≥ 90% of blow clips detected at −16 |
| S1b | Soft and strong land in clearly different ranges: median peak wind ≥ 0.6 at −16 and ≤ 0.4 at −40, gap ≥ 0.3 |
| S2 | Real soft and strong pairs (Coswara shallow vs deep breathing, same person and device, native level): deep ≥ shallow in ≥ 70% of pairs where either triggers |
| F | Talking (including `say`), sustained vowels, singing (including "Happy Birthday"), whispering, coughs, taps and handling, music: **zero** scenes where a false breath puts out a candle, at every level, room and chain |

Reported, not gated: blowing out a real candle from a distance (`blow_far`), Coswara deep and shallow breathing at
every level, "shh", laughter, outdoor wind (accepted by design), fan and air conditioning, and every false onset
of any length on every non-blow clip, with its clip and time.

## Known limits, stated before scoring

- Most Freesound blowing clips were recorded on studio or field recorders, not phones. Three blowing clips name a phone
  (a Huawei, a Samsung and one described as a mobile phone) and one a MacBook. The phone chain stands in for phone capture, and Coswara adds real web
  captures of breathing, but **Brandon's test on `/lab` with real phones carries the real-device evidence**.
- Levels are estimates, not measurements of any one phone.
- No clip in the corpus was recorded with the app's own sound playing; the self-feedback test mixes the app's
  synthesised output into scenes separately (see the report).

## Addendum, Phase 1: the cake proxy (registered before scoring the test split)

Tool: `tools/corpus/cake-proxy.ts`. Each attempt chains one real blow clip
(blow, 1.1 s breath in, blow again) over a quiet or loud room for up to 30 s
after 1.5 s of silent calibration, runs the frozen v2 detector and the cake's
own candle rules (`src/cake/sim.ts`, `src/detector/meter.ts`), and records
the time to the last flame and the breaths used. Ages 1, 8, 30 and 80 (year
candles) and 80 (number candles).

Tuned on the tuning split only, and only `REACH_FALLOFF` (how fast wind fades
across the cake from the nearest lit candle). Swept 0.8, 1.2, 1.7 and 2.5;
chose 1.0: age 80 lands in a median of 2–3 breaths, close to the age-1
ceiling, while the front candles still clearly go first. The meter constants
stay as registered, because they define a false trigger.

Targets for the test split, sustained blow clips only (active span ≥ 1 s;
sub-second "puff" sound effects are reported separately because nobody blows
out a cake that way):

1. −16 dBFS (a strong blow, phone held normally), quiet room: ≥ 80% of
   attempts finish within 15 s at every age.
2. −28 dBFS (a moderate blow), quiet room: ≥ 60% within 15 s at every age.
3. Loud room (−46 dBFS bed) at −16 dBFS: ≥ 60% within 15 s.
4. Candles nearer the bottom of the screen go out first in ≥ 95% of attempts.
5. −40 dBFS in a loud room is expected to fail (6 dB SNR); the product's
   answer there is the "Get a little closer" hint and hold-to-blow. Reported,
   not scored.

## Addendum, Phase 2: the dandelion proxy (registered before scoring the test split)

Tool: `tools/corpus/seed-proxy.ts`. Each scene is one real clip over a quiet
or loud room after 1.5 s of silent calibration, run through the frozen v2
detector and the dandelion's own seed rules (`src/dandelion/sim.ts`, 320
seeds, phone wind). It counts the seeds released. Levels −16 dBFS (strong),
−28 (moderate) and −40 (soft), the same clip at each level.

Tuned on the tuning split only (`docs/results/seed-tune.md`). Frozen with
this addendum.

Targets for the test split, sustained close blows only (active span ≥ 1 s):

- D1. Strong (−16, quiet): median share released ≥ 60%, and ≥ 50% in ≥ 80% of clips.
- D2. Soft (−40, quiet): median share ≤ 15%, and ≤ 25% in ≥ 80% of clips.
- D3. Same clip: strong minus soft ≥ 35 percentage points in ≥ 80% of pairs.
- D4. Strong in the loud room (−16, loud): median share ≥ 50%.

Reported, not gated: −28, far blows, Coswara breathing, and every must-not
sound (any seed released is listed by category). A must-not sound can only
release seeds after the detector has already accepted it as breath, so those
results follow the detector's test round 2, which is frozen.
