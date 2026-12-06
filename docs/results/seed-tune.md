# Dandelion seed rules: tuning record (tuning split only)

Tool: `node tools/corpus/seed-proxy.ts --split tune --cache <winds.json>`.
320 seeds, phone wind, frozen v2 detector.

## Round 1: initial constants

ATTACH_MIN 0.16, ATTACH_SPREAD 0.62, ATTACH_SKEW 1.35, EXPOSED_BONUS 0.45,
TUG 0.035, TUG_DRAIN 0.4.

| target | measured | verdict |
|---|---|---|
| D1 strong, quiet | median 100%, 8 of 8 clips ≥ 50% | PASS |
| D2 soft, quiet | median 4%, 7 of 8 clips ≤ 25% | PASS |
| D3 strong − soft ≥ 35 pts | 8 of 8 pairs | PASS |
| D4 strong, loud | median 99% | PASS |

Moderate (−28, quiet): median 61% (192 seeds).

Must-not sounds that released any seed: cough 6/128, fan 17/54, laugh 7/30,
music 3/24, shh 4/48, singing 0/36, speech 2/280, tap 14/48, vowel 0/196,
whisper 6/48, outdoor wind 25/48.

## Round 2: a minimum dwell (rejected)

Taps releasing seeds goes against the PRD ("tapping and handling: rejected
by minimum duration"), so I tried requiring the pull to stay above a seed's
strength for 0.25 s before it can let go. Every count above was unchanged.

The reason is in the detector's output, not the seed rules: every must-not
scene that released a seed had a continuous run of wind above 0.02 lasting
at least 0.9 s (tap median 3.2 s, up to 12.6 s), while scenes that released
nothing had runs of at most 1.4 s. Those are the handling and rubbing clips
the detector already accepts as breath (test round 2 failed on tap, whisper,
music and singing, and is frozen). A longer dwell can't tell them apart from
a soft real blow, whose runs are 0.9–1.2 s, without breaking D2's "a soft
breath loosens a few".

Dwell removed; round 1's constants are frozen for the test split.
