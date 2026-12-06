# Reserve split: scored once, at the end, with the final detector

Detector v2 as frozen in 90dc739 (unchanged since: `git diff 90dc739 HEAD -- src/detector/` is empty). Scored once on 6 Dec 2026, after every other check was done. No change was made after reading it. Pass rules are the pre-registered ones in docs/preregistration.md.

**Verdict: FAIL.** The blow rules that passed on the test split fail here, and singing, whisper, tap and music fail as they did in test round 2. Talking, sustained vowels and coughs stay clean, and strength still scales with effort (S1a, S1b).

## Why the blow rules fail, clip by clip

The reserve holds only four close-blow sources and two far ones, so each clip is 25% (or 50%) of a rule.

| clip | what it is | result at -16 dBFS |
|---|---|---|
| fs825880 (bassimat, CC0) | a child blowing into a mic, 3.2 s | detected in 137 ms, candle out at 2.0 s, both rooms, both chains |
| fs177278 (retropttam, CC BY 3.0) | "breathe in, blow out", 7.3 s | candle out in every scene; latency is 593 ms because the labelled event includes the in-breath |
| fs671503 (Mikes-MultiMedia, CC0) | a short hard blow, 3.2 s | candle out in the quiet room; over the loud restaurant bed it reaches 0.46 and the meter doesn't fill |
| fs215850 (VKProduktion, CC0) | a 0.16 s "puff" sound effect | an onset at 220 ms but too short to fill any meter; the phone chain's compressor removes it |
| fs406648 (tlcolbe, CC0) | an airy candle blow, 0.2 s of event | never detected |
| fs863300 (alexarje, CC BY 4.0) | a candle blow, 0.4 s | candle out in the quiet room, not over the loud bed |

**What this means.** Real sustained blows (the two longest clips) work in both rooms. Short puffs under half a second don't put out a candle. That's partly by design: the PRD asks for a *sustained* breath, so a tap doesn't count. But a person's first blow at a phone may well be a short puff. And a moderate blow over a loud restaurant is marginal. Neither problem showed in the test split's eight close-blow clips, so the test score overstated how general the detector is.

**What carries Phase 0 now.** As the brief says, with this little real blowing audio, Brandon's real-phone test on /lab carries Phase 0. The things to watch there: a single short puff, and a moderate blow in a noisy room. If the mic fails, hold-to-blow still finishes the cake. If a puff is too short, the flames bend and recover, and a second, longer breath works. Proposed next tuning, not done here because the reserve is spent: lower the meter's fill threshold for strong short onsets, and give the restaurant floor a smaller penalty on the low band.

## Scored table

Split: reserve. Scenes: 594.

| rule | pre-registered | measured | verdict |
|---|---|---|---|
| B1a | Close blows, strong (-16 dBFS), quiet room: detected and candle-capable >= 90% | 3/4 = 75% | FAIL |
| B1b | Close blows, strong, loud room (-46 dBFS restaurant): >= 85% | 2/4 = 50% | FAIL |
| B2 | Close blows, softer or farther (-28 dBFS), quiet room: >= 75% | 2/4 = 50% | FAIL |
| B3 | Onset latency at -16 quiet: median <= 250 ms and p90 <= 500 ms | median 220 ms, p90 593 ms | FAIL |
| B4 | Phone-like chain (HPF, compressor, AGC), strong blows, both rooms: >= 80% | 5/8 = 63% | FAIL |
| R1 | Same strong blow detected over both quiet and loud rooms: >= 85% of clips | 4/4 = 100% | PASS |
| S1a | Strength non-decreasing with gain (-40/-28/-16, 0.02 slack) for >= 90% of blow clips | 4/4 = 100% | PASS |
| S1b | Soft and strong land in different ranges: median peak wind at -16 >= 0.6, at -40 <= 0.4, gap >= 0.3 | -16: 0.77, -40: 0.07 | PASS |
| S2 | Real soft/strong pairs (Coswara shallow vs deep exhale, own device, native level): deep >= shallow in >= 70% of pairs where either triggers | 0/6 = 0% | FAIL |
| F-speech | speech: zero false breaths that put out a candle | 0 of 102 scenes (4 with any onset) | PASS |
| F-vowel | vowel: zero false breaths that put out a candle | 0 of 84 scenes (0 with any onset) | PASS |
| F-singing | singing: zero false breaths that put out a candle | 5 of 48 scenes (7 with any onset) | FAIL |
| F-whisper | whisper: zero false breaths that put out a candle | 4 of 12 scenes (5 with any onset) | FAIL |
| F-cough | cough: zero false breaths that put out a candle | 0 of 48 scenes (0 with any onset) | PASS |
| F-tap | tap: zero false breaths that put out a candle | 5 of 18 scenes (10 with any onset) | FAIL |
| F-music | music: zero false breaths that put out a candle | 1 of 12 scenes (3 with any onset) | FAIL |

| category | level | bed | chain | scenes | any onset | candle out | median peak wind |
|---|---|---|---|---|---|---|---|
| blow_close | -16 | quiet |  | 4 | 4 | 3 | 0.77 |
| blow_close | -16 | loud |  | 4 | 4 | 2 | 0.46 |
| blow_close | -28 | quiet |  | 4 | 4 | 2 | 0.20 |
| blow_close | -28 | loud |  | 4 | 2 | 1 | 0.00 |
| blow_close | -40 | quiet |  | 4 | 3 | 2 | 0.07 |
| blow_close | -40 | loud |  | 4 | 0 | 0 | 0.00 |
| blow_close | -16 | quiet | phone | 4 | 3 | 3 | 0.95 |
| blow_close | -16 | loud | phone | 4 | 3 | 2 | 0.26 |
| blow_close | -28 | quiet | phone | 4 | 3 | 3 | 0.64 |
| blow_close | -28 | loud | phone | 4 | 2 | 1 | 0.00 |
| blow_far | -16 | quiet |  | 2 | 1 | 1 | 0.00 |
| blow_far | -16 | loud |  | 2 | 1 | 0 | 0.00 |
| blow_far | -28 | quiet |  | 2 | 1 | 0 | 0.00 |
| blow_far | -28 | loud |  | 2 | 0 | 0 | 0.00 |
| blow_far | -40 | quiet |  | 2 | 1 | 0 | 0.00 |
| blow_far | -40 | loud |  | 2 | 0 | 0 | 0.00 |
| blow_far | -16 | quiet | phone | 2 | 1 | 1 | 0.00 |
| blow_far | -16 | loud | phone | 2 | 0 | 0 | 0.00 |
| blow_far | -28 | quiet | phone | 2 | 1 | 0 | 0.00 |
| blow_far | -28 | loud | phone | 2 | 0 | 0 | 0.00 |
| breath_deep | -16 | quiet |  | 6 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud |  | 6 | 0 | 0 | 0.00 |
| breath_deep | -28 | quiet |  | 6 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud |  | 6 | 0 | 0 | 0.00 |
| breath_deep | -40 | quiet |  | 6 | 0 | 0 | 0.00 |
| breath_deep | -40 | loud |  | 6 | 0 | 0 | 0.00 |
| breath_deep | -16 | quiet | phone | 6 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud | phone | 6 | 0 | 0 | 0.00 |
| breath_deep | -28 | quiet | phone | 6 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud | phone | 6 | 0 | 0 | 0.00 |
| breath_deep | 0 | quiet |  | 6 | 0 | 0 | 0.00 |
| breath_shallow | -16 | quiet |  | 6 | 6 | 0 | 0.34 |
| breath_shallow | -16 | loud |  | 6 | 6 | 3 | 0.18 |
| breath_shallow | -28 | quiet |  | 6 | 6 | 0 | 0.19 |
| breath_shallow | -28 | loud |  | 6 | 2 | 0 | 0.00 |
| breath_shallow | -40 | quiet |  | 6 | 6 | 0 | 0.04 |
| breath_shallow | -40 | loud |  | 6 | 0 | 0 | 0.00 |
| breath_shallow | -16 | quiet | phone | 6 | 6 | 6 | 0.45 |
| breath_shallow | -16 | loud | phone | 6 | 6 | 3 | 0.20 |
| breath_shallow | -28 | quiet | phone | 6 | 6 | 6 | 0.45 |
| breath_shallow | -28 | loud | phone | 6 | 1 | 1 | 0.00 |
| breath_shallow | 0 | quiet |  | 6 | 6 | 0 | 0.04 |
| cough | -34 | quiet |  | 7 | 0 | 0 | 0.00 |
| cough | -34 | loud |  | 7 | 0 | 0 | 0.00 |
| cough | -22 | quiet |  | 7 | 0 | 0 | 0.00 |
| cough | -22 | loud |  | 7 | 0 | 0 | 0.00 |
| cough | -22 | quiet | phone | 7 | 0 | 0 | 0.00 |
| cough | -22 | loud | phone | 7 | 0 | 0 | 0.00 |
| cough | 0 | quiet |  | 6 | 0 | 0 | 0.00 |
| fan | -50 | quiet |  | 4 | 2 | 2 | 0.00 |
| fan | -50 | loud |  | 4 | 0 | 0 | 0.00 |
| fan | -38 | quiet |  | 4 | 4 | 2 | 0.08 |
| fan | -38 | loud |  | 4 | 0 | 0 | 0.00 |
| fan | -38 | quiet | phone | 4 | 4 | 2 | 0.22 |
| fan | -38 | loud | phone | 4 | 0 | 0 | 0.00 |
| laugh | -36 | quiet |  | 2 | 2 | 1 | 0.02 |
| laugh | -36 | loud |  | 2 | 0 | 0 | 0.00 |
| laugh | -24 | quiet |  | 2 | 2 | 1 | 0.09 |
| laugh | -24 | loud |  | 2 | 0 | 0 | 0.00 |
| laugh | -24 | quiet | phone | 2 | 2 | 2 | 0.27 |
| laugh | -24 | loud | phone | 2 | 0 | 0 | 0.00 |
| music | -44 | quiet |  | 2 | 0 | 0 | 0.00 |
| music | -44 | loud |  | 2 | 0 | 0 | 0.00 |
| music | -32 | quiet |  | 2 | 2 | 0 | 0.17 |
| music | -32 | loud |  | 2 | 0 | 0 | 0.00 |
| music | -32 | quiet | phone | 2 | 1 | 1 | 0.00 |
| music | -32 | loud | phone | 2 | 0 | 0 | 0.00 |
| shh | -40 | quiet |  | 3 | 0 | 0 | 0.00 |
| shh | -40 | loud |  | 3 | 0 | 0 | 0.00 |
| shh | -28 | quiet |  | 3 | 0 | 0 | 0.00 |
| shh | -28 | loud |  | 3 | 0 | 0 | 0.00 |
| shh | -28 | quiet | phone | 3 | 0 | 0 | 0.00 |
| shh | -28 | loud | phone | 3 | 0 | 0 | 0.00 |
| singing | -42 | quiet |  | 8 | 1 | 1 | 0.00 |
| singing | -42 | loud |  | 8 | 0 | 0 | 0.00 |
| singing | -30 | quiet |  | 8 | 2 | 1 | 0.00 |
| singing | -30 | loud |  | 8 | 1 | 1 | 0.00 |
| singing | -30 | quiet | phone | 8 | 2 | 1 | 0.00 |
| singing | -30 | loud | phone | 8 | 1 | 1 | 0.00 |
| speech | -42 | quiet |  | 15 | 1 | 0 | 0.00 |
| speech | -42 | loud |  | 15 | 0 | 0 | 0.00 |
| speech | -30 | quiet |  | 15 | 1 | 0 | 0.00 |
| speech | -30 | loud |  | 15 | 1 | 0 | 0.00 |
| speech | -30 | quiet | phone | 15 | 1 | 0 | 0.00 |
| speech | -30 | loud | phone | 15 | 0 | 0 | 0.00 |
| speech | 0 | quiet |  | 12 | 0 | 0 | 0.00 |
| tap | -30 | quiet |  | 3 | 3 | 1 | 0.06 |
| tap | -30 | loud |  | 3 | 0 | 0 | 0.00 |
| tap | -18 | quiet |  | 3 | 3 | 2 | 0.78 |
| tap | -18 | loud |  | 3 | 0 | 0 | 0.00 |
| tap | -18 | quiet | phone | 3 | 3 | 2 | 0.89 |
| tap | -18 | loud | phone | 3 | 1 | 0 | 0.00 |
| vowel | -42 | quiet |  | 12 | 0 | 0 | 0.00 |
| vowel | -42 | loud |  | 12 | 0 | 0 | 0.00 |
| vowel | -30 | quiet |  | 12 | 0 | 0 | 0.00 |
| vowel | -30 | loud |  | 12 | 0 | 0 | 0.00 |
| vowel | -30 | quiet | phone | 12 | 0 | 0 | 0.00 |
| vowel | -30 | loud | phone | 12 | 0 | 0 | 0.00 |
| vowel | 0 | quiet |  | 12 | 0 | 0 | 0.00 |
| whisper | -50 | quiet |  | 2 | 1 | 0 | 0.00 |
| whisper | -50 | loud |  | 2 | 0 | 0 | 0.00 |
| whisper | -38 | quiet |  | 2 | 2 | 2 | 0.34 |
| whisper | -38 | loud |  | 2 | 0 | 0 | 0.00 |
| whisper | -38 | quiet | phone | 2 | 2 | 2 | 0.71 |
| whisper | -38 | loud | phone | 2 | 0 | 0 | 0.00 |
| wind | -40 | quiet |  | 4 | 4 | 4 | 0.27 |
| wind | -40 | loud |  | 4 | 0 | 0 | 0.00 |
| wind | -28 | quiet |  | 4 | 4 | 4 | 0.67 |
| wind | -28 | loud |  | 4 | 4 | 4 | 0.63 |
| wind | -28 | quiet | phone | 4 | 4 | 4 | 0.97 |
| wind | -28 | loud | phone | 4 | 2 | 2 | 0.00 |

Every onset on a non-blow clip (category, clip, level, room, time):
```
fan	fs336387	-50 dBFS	quiet	onset 1.67 s	CANDLE OUT at 4.85 s
fan	fs336387	-38 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.67 s
fan	fs336387	-38 dBFS	quiet+chain	onset 1.75 s	CANDLE OUT at 2.37 s
fan	fs410290	-38 dBFS	quiet	onset 5.82 s
fan	fs410290	-38 dBFS	quiet+chain	onset 1.72 s
fan	fs410290	-38 dBFS	quiet+chain	onset 2.17 s
fan	fs410290	-38 dBFS	quiet+chain	onset 3.28 s
fan	fs410290	-38 dBFS	quiet+chain	onset 3.78 s
fan	fs410290	-38 dBFS	quiet+chain	onset 5.20 s
fan	fs410290	-38 dBFS	quiet+chain	onset 5.78 s
fan	fs410290	-38 dBFS	quiet+chain	onset 6.83 s
fan	fs410290	-38 dBFS	quiet+chain	onset 7.32 s
fan	fs410290	-38 dBFS	quiet+chain	onset 8.85 s
fan	fs625224	-50 dBFS	quiet	onset 1.68 s	CANDLE OUT at 7.68 s
fan	fs625224	-50 dBFS	quiet	onset 2.90 s	CANDLE OUT at 7.68 s
fan	fs625224	-50 dBFS	quiet	onset 4.45 s	CANDLE OUT at 7.68 s
fan	fs625224	-50 dBFS	quiet	onset 5.25 s	CANDLE OUT at 7.68 s
fan	fs625224	-50 dBFS	quiet	onset 10.85 s	CANDLE OUT at 7.68 s
fan	fs625224	-50 dBFS	quiet	onset 12.65 s	CANDLE OUT at 7.68 s
fan	fs625224	-38 dBFS	quiet	onset 1.68 s	CANDLE OUT at 2.45 s
fan	fs625224	-38 dBFS	quiet	onset 4.58 s	CANDLE OUT at 2.45 s
fan	fs625224	-38 dBFS	quiet	onset 5.25 s	CANDLE OUT at 2.45 s
fan	fs625224	-38 dBFS	quiet	onset 10.85 s	CANDLE OUT at 2.45 s
fan	fs625224	-38 dBFS	quiet	onset 12.65 s	CANDLE OUT at 2.45 s
fan	fs625224	-38 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 2.08 s
fan	fs625224	-38 dBFS	quiet+chain	onset 4.58 s	CANDLE OUT at 2.08 s
fan	fs625224	-38 dBFS	quiet+chain	onset 5.25 s	CANDLE OUT at 2.08 s
fan	fs625224	-38 dBFS	quiet+chain	onset 7.17 s	CANDLE OUT at 2.08 s
fan	fs625224	-38 dBFS	quiet+chain	onset 9.98 s	CANDLE OUT at 2.08 s
fan	fs625224	-38 dBFS	quiet+chain	onset 10.85 s	CANDLE OUT at 2.08 s
fan	fs625224	-38 dBFS	quiet+chain	onset 13.32 s	CANDLE OUT at 2.08 s
fan	fs776264	-38 dBFS	quiet	onset 1.77 s
fan	fs776264	-38 dBFS	quiet	onset 3.78 s
fan	fs776264	-38 dBFS	quiet	onset 5.03 s
fan	fs776264	-38 dBFS	quiet	onset 6.75 s
fan	fs776264	-38 dBFS	quiet	onset 7.62 s
fan	fs776264	-38 dBFS	quiet	onset 8.38 s
fan	fs776264	-38 dBFS	quiet	onset 8.65 s
fan	fs776264	-38 dBFS	quiet	onset 9.57 s
fan	fs776264	-38 dBFS	quiet	onset 10.22 s
fan	fs776264	-38 dBFS	quiet	onset 10.60 s
fan	fs776264	-38 dBFS	quiet	onset 11.15 s
fan	fs776264	-38 dBFS	quiet	onset 11.88 s
fan	fs776264	-38 dBFS	quiet	onset 12.32 s
fan	fs776264	-38 dBFS	quiet	onset 12.77 s
fan	fs776264	-38 dBFS	quiet	onset 13.15 s
fan	fs776264	-38 dBFS	quiet	onset 13.37 s
fan	fs776264	-38 dBFS	quiet+chain	onset 1.90 s
fan	fs776264	-38 dBFS	quiet+chain	onset 5.85 s
fan	fs776264	-38 dBFS	quiet+chain	onset 8.05 s
fan	fs776264	-38 dBFS	quiet+chain	onset 9.62 s
laugh	fs152997	-36 dBFS	quiet	onset 2.63 s	CANDLE OUT at 3.92 s
laugh	fs152997	-36 dBFS	quiet	onset 2.98 s	CANDLE OUT at 3.92 s
laugh	fs152997	-36 dBFS	quiet	onset 4.15 s	CANDLE OUT at 3.92 s
laugh	fs152997	-24 dBFS	quiet	onset 1.73 s	CANDLE OUT at 3.07 s
laugh	fs152997	-24 dBFS	quiet	onset 2.63 s	CANDLE OUT at 3.07 s
laugh	fs152997	-24 dBFS	quiet	onset 2.98 s	CANDLE OUT at 3.07 s
laugh	fs152997	-24 dBFS	quiet	onset 4.15 s	CANDLE OUT at 3.07 s
laugh	fs152997	-24 dBFS	quiet+chain	onset 2.63 s	CANDLE OUT at 3.07 s
laugh	fs152997	-24 dBFS	quiet+chain	onset 2.98 s	CANDLE OUT at 3.07 s
laugh	fs152997	-24 dBFS	quiet+chain	onset 4.17 s	CANDLE OUT at 3.07 s
laugh	fs244526	-36 dBFS	quiet	onset 1.72 s
laugh	fs244526	-24 dBFS	quiet	onset 1.72 s
laugh	fs244526	-24 dBFS	quiet	onset 3.17 s
laugh	fs244526	-24 dBFS	quiet+chain	onset 1.73 s	CANDLE OUT at 2.48 s
laugh	fs244526	-24 dBFS	quiet+chain	onset 3.17 s	CANDLE OUT at 2.48 s
laugh	fs244526	-24 dBFS	quiet+chain	onset 3.83 s	CANDLE OUT at 2.48 s
music	fs426916	-32 dBFS	quiet	onset 12.12 s
music	fs426916	-32 dBFS	quiet	onset 12.30 s
music	fs863199	-32 dBFS	quiet	onset 3.72 s
music	fs863199	-32 dBFS	quiet	onset 4.98 s
music	fs863199	-32 dBFS	quiet	onset 5.40 s
music	fs863199	-32 dBFS	quiet+chain	onset 3.27 s	CANDLE OUT at 4.38 s
music	fs863199	-32 dBFS	quiet+chain	onset 3.72 s	CANDLE OUT at 4.38 s
music	fs863199	-32 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 4.38 s
music	fs863199	-32 dBFS	quiet+chain	onset 5.05 s	CANDLE OUT at 4.38 s
music	fs863199	-32 dBFS	quiet+chain	onset 5.40 s	CANDLE OUT at 4.38 s
singing	fs245781	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 2.27 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 3.40 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 4.08 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 5.78 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 6.45 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 6.77 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 8.18 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 10.37 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 10.92 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 11.28 s	CANDLE OUT at 2.73 s
singing	fs245781	-42 dBFS	quiet	onset 12.48 s	CANDLE OUT at 2.73 s
singing	fs245781	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 3.40 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 5.75 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 6.43 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 7.52 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 8.17 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 10.33 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 10.92 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 11.28 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 12.73 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	quiet	onset 12.98 s	CANDLE OUT at 2.05 s
singing	fs245781	-30 dBFS	loud	onset 1.78 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 2.63 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 3.57 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 6.03 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 6.53 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 6.92 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 7.63 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 8.27 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 8.87 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 10.55 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 11.35 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	loud	onset 12.52 s	CANDLE OUT at 2.30 s
singing	fs245781	-30 dBFS	quiet+chain	onset 1.67 s	CANDLE OUT at 1.93 s
singing	fs245781	-30 dBFS	quiet+chain	onset 4.57 s	CANDLE OUT at 1.93 s
singing	fs245781	-30 dBFS	quiet+chain	onset 5.70 s	CANDLE OUT at 1.93 s
singing	fs245781	-30 dBFS	quiet+chain	onset 10.33 s	CANDLE OUT at 1.93 s
singing	fs245781	-30 dBFS	quiet+chain	onset 12.53 s	CANDLE OUT at 1.93 s
singing	fs245781	-30 dBFS	loud+chain	onset 1.77 s	CANDLE OUT at 2.25 s
singing	fs245781	-30 dBFS	loud+chain	onset 2.63 s	CANDLE OUT at 2.25 s
singing	fs245781	-30 dBFS	loud+chain	onset 3.68 s	CANDLE OUT at 2.25 s
singing	fs245781	-30 dBFS	loud+chain	onset 6.07 s	CANDLE OUT at 2.25 s
singing	fs245781	-30 dBFS	loud+chain	onset 10.57 s	CANDLE OUT at 2.25 s
singing	fs245781	-30 dBFS	loud+chain	onset 11.37 s	CANDLE OUT at 2.25 s
singing	fs245781	-30 dBFS	loud+chain	onset 12.88 s	CANDLE OUT at 2.25 s
singing	fs405560	-30 dBFS	quiet	onset 1.80 s
singing	fs405560	-30 dBFS	quiet	onset 5.82 s
singing	fs405560	-30 dBFS	quiet+chain	onset 1.80 s
speech	say-say5	-42 dBFS	quiet	onset 7.45 s
speech	say-say5	-42 dBFS	quiet	onset 9.42 s
speech	say-say5	-42 dBFS	quiet	onset 11.58 s
speech	say-say5	-30 dBFS	quiet	onset 7.45 s
speech	say-say5	-30 dBFS	quiet	onset 9.42 s
speech	say-say5	-30 dBFS	quiet	onset 10.35 s
speech	say-say5	-30 dBFS	quiet	onset 11.58 s
speech	say-say5	-30 dBFS	loud	onset 7.45 s
speech	say-say5	-30 dBFS	loud	onset 11.58 s
speech	say-say5	-30 dBFS	quiet+chain	onset 7.45 s
speech	say-say5	-30 dBFS	quiet+chain	onset 9.43 s
speech	say-say5	-30 dBFS	quiet+chain	onset 10.37 s
speech	say-say5	-30 dBFS	quiet+chain	onset 11.60 s
tap	fs171424	-30 dBFS	quiet	onset 12.50 s
tap	fs171424	-18 dBFS	quiet	onset 11.07 s
tap	fs171424	-18 dBFS	quiet	onset 12.57 s
tap	fs171424	-18 dBFS	quiet+chain	onset 2.03 s
tap	fs171424	-18 dBFS	quiet+chain	onset 4.65 s
tap	fs171424	-18 dBFS	quiet+chain	onset 5.23 s
tap	fs171424	-18 dBFS	quiet+chain	onset 11.13 s
tap	fs171424	-18 dBFS	quiet+chain	onset 12.48 s
tap	fs631822	-30 dBFS	quiet	onset 2.57 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 2.77 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 3.43 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 4.58 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 5.22 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 6.58 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 7.30 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 8.85 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 9.38 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 10.97 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 12.12 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 12.73 s	CANDLE OUT at 3.88 s
tap	fs631822	-30 dBFS	quiet	onset 13.22 s	CANDLE OUT at 3.88 s
tap	fs631822	-18 dBFS	quiet	onset 2.57 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 3.45 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 4.58 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 6.58 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 7.30 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 8.85 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 9.38 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 10.97 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 12.12 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 12.73 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet	onset 13.50 s	CANDLE OUT at 3.18 s
tap	fs631822	-18 dBFS	quiet+chain	onset 2.85 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 3.60 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 3.85 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 4.08 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 5.25 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 6.72 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 7.35 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 8.87 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 9.40 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 10.25 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 11.05 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	quiet+chain	onset 11.32 s	CANDLE OUT at 3.17 s
tap	fs631822	-18 dBFS	loud+chain	onset 3.05 s
tap	fs863267	-30 dBFS	quiet	onset 2.10 s
tap	fs863267	-30 dBFS	quiet	onset 2.87 s
tap	fs863267	-18 dBFS	quiet	onset 1.78 s	CANDLE OUT at 2.73 s
tap	fs863267	-18 dBFS	quiet	onset 2.87 s	CANDLE OUT at 2.73 s
tap	fs863267	-18 dBFS	quiet+chain	onset 1.90 s	CANDLE OUT at 2.57 s
tap	fs863267	-18 dBFS	quiet+chain	onset 2.87 s	CANDLE OUT at 2.57 s
tap	fs863267	-18 dBFS	quiet+chain	onset 3.75 s	CANDLE OUT at 2.57 s
whisper	fs541677	-50 dBFS	quiet	onset 3.12 s
whisper	fs541677	-50 dBFS	quiet	onset 3.60 s
whisper	fs541677	-38 dBFS	quiet	onset 2.58 s	CANDLE OUT at 3.77 s
whisper	fs541677	-38 dBFS	quiet	onset 3.10 s	CANDLE OUT at 3.77 s
whisper	fs541677	-38 dBFS	quiet	onset 3.45 s	CANDLE OUT at 3.77 s
whisper	fs541677	-38 dBFS	quiet+chain	onset 2.87 s	CANDLE OUT at 3.33 s
whisper	fs541677	-38 dBFS	quiet+chain	onset 3.10 s	CANDLE OUT at 3.33 s
whisper	fs541677	-38 dBFS	quiet+chain	onset 3.45 s	CANDLE OUT at 3.33 s
whisper	fs620041	-38 dBFS	quiet	onset 1.97 s	CANDLE OUT at 3.67 s
whisper	fs620041	-38 dBFS	quiet	onset 2.48 s	CANDLE OUT at 3.67 s
whisper	fs620041	-38 dBFS	quiet	onset 2.85 s	CANDLE OUT at 3.67 s
whisper	fs620041	-38 dBFS	quiet+chain	onset 1.97 s	CANDLE OUT at 2.53 s
whisper	fs620041	-38 dBFS	quiet+chain	onset 2.48 s	CANDLE OUT at 2.53 s
whisper	fs620041	-38 dBFS	quiet+chain	onset 2.87 s	CANDLE OUT at 2.53 s
wind	fs138294	-40 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 2.50 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 3.65 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 3.92 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 4.82 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 5.52 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 5.75 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 7.32 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 7.60 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 12.27 s	CANDLE OUT at 2.83 s
wind	fs138294	-40 dBFS	quiet	onset 13.28 s	CANDLE OUT at 2.83 s
wind	fs138294	-28 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 2.50 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 3.65 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 3.92 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 4.82 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 5.75 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 7.32 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 7.60 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 12.27 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	quiet	onset 13.28 s	CANDLE OUT at 2.15 s
wind	fs138294	-28 dBFS	loud	onset 1.78 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 2.50 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 3.02 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 3.65 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 3.92 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 4.55 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 5.73 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 7.32 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 7.55 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 8.03 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	loud	onset 13.28 s	CANDLE OUT at 2.20 s
wind	fs138294	-28 dBFS	quiet+chain	onset 3.40 s	CANDLE OUT at 3.92 s
wind	fs138294	-28 dBFS	quiet+chain	onset 7.37 s	CANDLE OUT at 3.92 s
wind	fs138294	-28 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 3.92 s
wind	fs138294	-28 dBFS	quiet+chain	onset 8.87 s	CANDLE OUT at 3.92 s
wind	fs138294	-28 dBFS	quiet+chain	onset 11.00 s	CANDLE OUT at 3.92 s
wind	fs138294	-28 dBFS	quiet+chain	onset 11.63 s	CANDLE OUT at 3.92 s
wind	fs138294	-28 dBFS	quiet+chain	onset 12.80 s	CANDLE OUT at 3.92 s
wind	fs215952	-40 dBFS	quiet	onset 1.68 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 2.98 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 4.18 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 6.05 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 6.57 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 7.18 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 7.88 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 9.88 s	CANDLE OUT at 3.47 s
wind	fs215952	-40 dBFS	quiet	onset 12.42 s	CANDLE OUT at 3.47 s
wind	fs215952	-28 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.17 s
wind	fs215952	-28 dBFS	quiet	onset 2.98 s	CANDLE OUT at 2.17 s
wind	fs215952	-28 dBFS	quiet	onset 4.18 s	CANDLE OUT at 2.17 s
wind	fs215952	-28 dBFS	quiet	onset 4.85 s	CANDLE OUT at 2.17 s
wind	fs215952	-28 dBFS	quiet	onset 5.75 s	CANDLE OUT at 2.17 s
wind	fs215952	-28 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.17 s
wind	fs215952	-28 dBFS	loud	onset 2.07 s	CANDLE OUT at 2.68 s
wind	fs215952	-28 dBFS	loud	onset 10.42 s	CANDLE OUT at 2.68 s
wind	fs215952	-28 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.00 s
wind	fs215952	-28 dBFS	quiet+chain	onset 3.20 s	CANDLE OUT at 2.00 s
wind	fs215952	-28 dBFS	quiet+chain	onset 4.18 s	CANDLE OUT at 2.00 s
wind	fs215952	-28 dBFS	quiet+chain	onset 4.78 s	CANDLE OUT at 2.00 s
wind	fs655510	-40 dBFS	quiet	onset 1.80 s	CANDLE OUT at 2.60 s
wind	fs655510	-28 dBFS	quiet	onset 1.80 s	CANDLE OUT at 2.17 s
wind	fs655510	-28 dBFS	loud	onset 1.80 s	CANDLE OUT at 2.18 s
wind	fs655510	-28 dBFS	quiet+chain	onset 1.82 s	CANDLE OUT at 2.08 s
wind	fs655510	-28 dBFS	quiet+chain	onset 7.62 s	CANDLE OUT at 2.08 s
wind	fs655510	-28 dBFS	loud+chain	onset 1.85 s	CANDLE OUT at 2.25 s
wind	fs655510	-28 dBFS	loud+chain	onset 6.27 s	CANDLE OUT at 2.25 s
wind	fs655510	-28 dBFS	loud+chain	onset 7.27 s	CANDLE OUT at 2.25 s
wind	fs655510	-28 dBFS	loud+chain	onset 7.72 s	CANDLE OUT at 2.25 s
wind	fs655510	-28 dBFS	loud+chain	onset 8.13 s	CANDLE OUT at 2.25 s
wind	fs664252	-40 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.92 s
wind	fs664252	-28 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.18 s
wind	fs664252	-28 dBFS	loud	onset 1.73 s	CANDLE OUT at 2.20 s
wind	fs664252	-28 dBFS	loud	onset 5.03 s	CANDLE OUT at 2.20 s
wind	fs664252	-28 dBFS	loud	onset 5.52 s	CANDLE OUT at 2.20 s
wind	fs664252	-28 dBFS	loud	onset 7.57 s	CANDLE OUT at 2.20 s
wind	fs664252	-28 dBFS	loud	onset 12.60 s	CANDLE OUT at 2.20 s
wind	fs664252	-28 dBFS	quiet+chain	onset 1.87 s	CANDLE OUT at 2.15 s
wind	fs664252	-28 dBFS	quiet+chain	onset 10.03 s	CANDLE OUT at 2.15 s
wind	fs664252	-28 dBFS	loud+chain	onset 1.92 s	CANDLE OUT at 2.38 s
wind	fs664252	-28 dBFS	loud+chain	onset 5.53 s	CANDLE OUT at 2.38 s
wind	fs664252	-28 dBFS	loud+chain	onset 6.17 s	CANDLE OUT at 2.38 s
wind	fs664252	-28 dBFS	loud+chain	onset 6.67 s	CANDLE OUT at 2.38 s
```