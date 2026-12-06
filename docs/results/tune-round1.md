Split: tune. Scenes: 1398.

| rule | pre-registered | measured | verdict |
|---|---|---|---|
| B1a | Close blows, strong (-16 dBFS), quiet room: detected and candle-capable >= 90% | 8/11 = 73% | FAIL |
| B1b | Close blows, strong, loud room (-46 dBFS restaurant): >= 85% | 10/11 = 91% | PASS |
| B2 | Close blows, softer or farther (-28 dBFS), quiet room: >= 75% | 10/11 = 91% | PASS |
| B3 | Onset latency at -16 quiet: median <= 250 ms and p90 <= 500 ms | median 60 ms, p90 340 ms | PASS |
| B4 | Phone-like chain (HPF, compressor, AGC), strong blows, both rooms: >= 80% | 16/22 = 73% | FAIL |
| R1 | Same strong blow detected over both quiet and loud rooms: >= 85% of clips | 8/11 = 73% | FAIL |
| S1a | Strength non-decreasing with gain (-40/-28/-16, 0.02 slack) for >= 90% of blow clips | 11/11 = 100% | PASS |
| S1b | Soft and strong land in different ranges: median peak wind at -16 >= 0.6, at -40 <= 0.4, gap >= 0.3 | -16: 1.00, -40: 0.97 | FAIL |
| S2 | Real soft/strong pairs (Coswara shallow vs deep exhale, own device, native level): deep >= shallow in >= 70% of pairs where either triggers | no pairs scored | n/a |
| F-speech | speech: zero false breaths that put out a candle | 172 of 280 scenes (238 with any onset) | FAIL |
| F-vowel | vowel: zero false breaths that put out a candle | 14 of 196 scenes (93 with any onset) | FAIL |
| F-singing | singing: zero false breaths that put out a candle | 18 of 36 scenes (25 with any onset) | FAIL |
| F-whisper | whisper: zero false breaths that put out a candle | 17 of 48 scenes (26 with any onset) | FAIL |
| F-cough | cough: zero false breaths that put out a candle | 94 of 128 scenes (115 with any onset) | FAIL |
| F-tap | tap: zero false breaths that put out a candle | 24 of 48 scenes (30 with any onset) | FAIL |
| F-music | music: zero false breaths that put out a candle | 17 of 24 scenes (18 with any onset) | FAIL |

| category | level | bed | chain | scenes | any onset | candle out | median peak wind |
|---|---|---|---|---|---|---|---|
| blow_close | -16 | quiet |  | 11 | 11 | 10 | 1.00 |
| blow_close | -16 | loud |  | 11 | 10 | 10 | 0.94 |
| blow_close | -28 | quiet |  | 11 | 11 | 10 | 1.00 |
| blow_close | -28 | loud |  | 11 | 10 | 5 | 0.50 |
| blow_close | -40 | quiet |  | 11 | 10 | 10 | 0.97 |
| blow_close | -40 | loud |  | 11 | 3 | 1 | 0.00 |
| blow_close | -16 | quiet | phone | 11 | 11 | 10 | 1.00 |
| blow_close | -16 | loud | phone | 11 | 10 | 8 | 0.55 |
| blow_close | -28 | quiet | phone | 11 | 11 | 10 | 1.00 |
| blow_close | -28 | loud | phone | 11 | 9 | 6 | 0.41 |
| blow_far | -16 | quiet |  | 4 | 4 | 4 | 0.98 |
| blow_far | -16 | loud |  | 4 | 4 | 1 | 0.40 |
| blow_far | -28 | quiet |  | 4 | 4 | 4 | 0.85 |
| blow_far | -28 | loud |  | 4 | 2 | 0 | 0.00 |
| blow_far | -40 | quiet |  | 4 | 4 | 2 | 0.67 |
| blow_far | -40 | loud |  | 4 | 1 | 0 | 0.00 |
| blow_far | -16 | quiet | phone | 4 | 4 | 4 | 0.98 |
| blow_far | -16 | loud | phone | 4 | 4 | 1 | 0.23 |
| blow_far | -28 | quiet | phone | 4 | 4 | 4 | 0.96 |
| blow_far | -28 | loud | phone | 4 | 4 | 1 | 0.10 |
| breath_deep | -16 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud |  | 14 | 2 | 0 | 0.00 |
| breath_deep | -28 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud |  | 14 | 2 | 1 | 0.00 |
| breath_deep | -40 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -40 | loud |  | 14 | 2 | 2 | 0.00 |
| breath_deep | -16 | quiet | phone | 14 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud | phone | 14 | 2 | 1 | 0.00 |
| breath_deep | -28 | quiet | phone | 14 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud | phone | 14 | 2 | 1 | 0.00 |
| breath_deep | 0 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_shallow | -16 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_shallow | -16 | loud |  | 14 | 1 | 1 | 0.00 |
| breath_shallow | -28 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_shallow | -28 | loud |  | 14 | 1 | 0 | 0.00 |
| breath_shallow | -40 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_shallow | -40 | loud |  | 14 | 1 | 0 | 0.00 |
| breath_shallow | -16 | quiet | phone | 14 | 0 | 0 | 0.00 |
| breath_shallow | -16 | loud | phone | 14 | 1 | 0 | 0.00 |
| breath_shallow | -28 | quiet | phone | 14 | 0 | 0 | 0.00 |
| breath_shallow | -28 | loud | phone | 14 | 1 | 1 | 0.00 |
| breath_shallow | 0 | quiet |  | 14 | 0 | 0 | 0.00 |
| cough | -34 | quiet |  | 19 | 19 | 18 | 0.98 |
| cough | -34 | loud |  | 19 | 8 | 2 | 0.00 |
| cough | -22 | quiet |  | 19 | 19 | 18 | 1.00 |
| cough | -22 | loud |  | 19 | 18 | 7 | 0.42 |
| cough | -22 | quiet | phone | 19 | 19 | 19 | 1.00 |
| cough | -22 | loud | phone | 19 | 18 | 16 | 0.52 |
| cough | 0 | quiet |  | 14 | 14 | 14 | 1.00 |
| fan | -50 | quiet |  | 9 | 9 | 8 | 0.71 |
| fan | -50 | loud |  | 9 | 1 | 1 | 0.00 |
| fan | -38 | quiet |  | 9 | 9 | 9 | 1.00 |
| fan | -38 | loud |  | 9 | 3 | 3 | 0.00 |
| fan | -38 | quiet | phone | 9 | 9 | 9 | 1.00 |
| fan | -38 | loud | phone | 9 | 6 | 4 | 0.17 |
| laugh | -36 | quiet |  | 5 | 4 | 3 | 0.81 |
| laugh | -36 | loud |  | 5 | 2 | 0 | 0.00 |
| laugh | -24 | quiet |  | 5 | 5 | 4 | 0.95 |
| laugh | -24 | loud |  | 5 | 2 | 2 | 0.00 |
| laugh | -24 | quiet | phone | 5 | 5 | 5 | 0.99 |
| laugh | -24 | loud | phone | 5 | 4 | 1 | 0.44 |
| music | -44 | quiet |  | 4 | 4 | 4 | 0.94 |
| music | -44 | loud |  | 4 | 0 | 0 | 0.00 |
| music | -32 | quiet |  | 4 | 4 | 3 | 1.00 |
| music | -32 | loud |  | 4 | 2 | 2 | 0.00 |
| music | -32 | quiet | phone | 4 | 4 | 4 | 1.00 |
| music | -32 | loud | phone | 4 | 4 | 4 | 0.54 |
| shh | -40 | quiet |  | 8 | 4 | 4 | 0.00 |
| shh | -40 | loud |  | 8 | 0 | 0 | 0.00 |
| shh | -28 | quiet |  | 8 | 4 | 4 | 0.00 |
| shh | -28 | loud |  | 8 | 3 | 3 | 0.00 |
| shh | -28 | quiet | phone | 8 | 4 | 4 | 0.00 |
| shh | -28 | loud | phone | 8 | 1 | 1 | 0.00 |
| singing | -42 | quiet |  | 6 | 5 | 4 | 0.16 |
| singing | -42 | loud |  | 6 | 2 | 1 | 0.00 |
| singing | -30 | quiet |  | 6 | 5 | 4 | 0.66 |
| singing | -30 | loud |  | 6 | 3 | 1 | 0.00 |
| singing | -30 | quiet | phone | 6 | 5 | 5 | 0.58 |
| singing | -30 | loud | phone | 6 | 5 | 3 | 0.17 |
| speech | -42 | quiet |  | 42 | 41 | 40 | 0.84 |
| speech | -42 | loud |  | 42 | 6 | 2 | 0.00 |
| speech | -30 | quiet |  | 42 | 41 | 40 | 0.92 |
| speech | -30 | loud |  | 42 | 41 | 10 | 0.15 |
| speech | -30 | quiet | phone | 42 | 41 | 40 | 0.99 |
| speech | -30 | loud | phone | 42 | 40 | 12 | 0.18 |
| speech | 0 | quiet |  | 28 | 28 | 28 | 0.91 |
| tap | -30 | quiet |  | 8 | 7 | 7 | 0.77 |
| tap | -30 | loud |  | 8 | 0 | 0 | 0.00 |
| tap | -18 | quiet |  | 8 | 8 | 7 | 0.95 |
| tap | -18 | loud |  | 8 | 5 | 1 | 0.00 |
| tap | -18 | quiet | phone | 8 | 8 | 7 | 0.99 |
| tap | -18 | loud | phone | 8 | 2 | 2 | 0.00 |
| vowel | -42 | quiet |  | 28 | 3 | 0 | 0.00 |
| vowel | -42 | loud |  | 28 | 13 | 0 | 0.00 |
| vowel | -30 | quiet |  | 28 | 14 | 0 | 0.00 |
| vowel | -30 | loud |  | 28 | 6 | 0 | 0.00 |
| vowel | -30 | quiet | phone | 28 | 26 | 0 | 0.36 |
| vowel | -30 | loud | phone | 28 | 12 | 0 | 0.00 |
| vowel | 0 | quiet |  | 28 | 19 | 14 | 0.09 |
| whisper | -50 | quiet |  | 8 | 6 | 4 | 0.18 |
| whisper | -50 | loud |  | 8 | 0 | 0 | 0.00 |
| whisper | -38 | quiet |  | 8 | 7 | 6 | 0.72 |
| whisper | -38 | loud |  | 8 | 2 | 0 | 0.00 |
| whisper | -38 | quiet | phone | 8 | 8 | 7 | 0.77 |
| whisper | -38 | loud | phone | 8 | 3 | 0 | 0.00 |
| wind | -40 | quiet |  | 8 | 8 | 8 | 0.99 |
| wind | -40 | loud |  | 8 | 2 | 1 | 0.00 |
| wind | -28 | quiet |  | 8 | 8 | 8 | 1.00 |
| wind | -28 | loud |  | 8 | 8 | 6 | 0.51 |
| wind | -28 | quiet | phone | 8 | 8 | 8 | 1.00 |
| wind | -28 | loud | phone | 8 | 7 | 7 | 0.49 |

Every onset on a non-blow clip (category, clip, level, room, time):
```
cough	cw2n0fnS-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.25 s
cough	cw2n0fnS-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.25 s
cough	cw2n0fnS-cough-heavy	-34 dBFS	loud	onset 3.17 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	loud	onset 3.15 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	loud	onset 3.67 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.72 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.72 s
cough	cw2n0fnS-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.72 s
cough	cw2n0fnS-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cw2n0fnS-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cw4e9u1T-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.35 s
cough	cw4e9u1T-cough-heavy	-34 dBFS	quiet	onset 3.17 s	CANDLE OUT at 3.35 s
cough	cw4e9u1T-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.35 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	loud	onset 3.15 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	loud	onset 3.67 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.47 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.47 s
cough	cw4e9u1T-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.47 s
cough	cw4e9u1T-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cw4e9u1T-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwC5eIss-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.25 s
cough	cwC5eIss-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.25 s
cough	cwC5eIss-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwC5eIss-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwC5eIss-cough-heavy	-22 dBFS	loud	onset 2.78 s	CANDLE OUT at 3.70 s
cough	cwC5eIss-cough-heavy	-22 dBFS	loud	onset 3.17 s	CANDLE OUT at 3.70 s
cough	cwC5eIss-cough-heavy	-22 dBFS	loud	onset 3.67 s	CANDLE OUT at 3.70 s
cough	cwC5eIss-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwC5eIss-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwC5eIss-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.53 s
cough	cwC5eIss-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.53 s
cough	cwC5eIss-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.53 s
cough	cwC5eIss-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwC5eIss-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwLYJToD-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.35 s
cough	cwLYJToD-cough-heavy	-34 dBFS	quiet	onset 3.15 s	CANDLE OUT at 3.35 s
cough	cwLYJToD-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.35 s
cough	cwLYJToD-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwLYJToD-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwLYJToD-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cwLYJToD-cough-heavy	-22 dBFS	loud	onset 3.15 s
cough	cwLYJToD-cough-heavy	-22 dBFS	loud	onset 3.67 s
cough	cwLYJToD-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwLYJToD-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwLYJToD-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.33 s
cough	cwLYJToD-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.33 s
cough	cwLYJToD-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwLYJToD-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwNy6G59-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.37 s
cough	cwNy6G59-cough-heavy	-34 dBFS	quiet	onset 3.17 s	CANDLE OUT at 3.37 s
cough	cwNy6G59-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.37 s
cough	cwNy6G59-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwNy6G59-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwNy6G59-cough-heavy	-22 dBFS	loud	onset 2.85 s	CANDLE OUT at 3.60 s
cough	cwNy6G59-cough-heavy	-22 dBFS	loud	onset 3.12 s	CANDLE OUT at 3.60 s
cough	cwNy6G59-cough-heavy	-22 dBFS	loud	onset 3.67 s	CANDLE OUT at 3.60 s
cough	cwNy6G59-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwNy6G59-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwNy6G59-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.70 s
cough	cwNy6G59-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.70 s
cough	cwNy6G59-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.70 s
cough	cwNy6G59-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwNy6G59-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwOTSzQ3-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.35 s
cough	cwOTSzQ3-cough-heavy	-34 dBFS	quiet	onset 3.15 s	CANDLE OUT at 3.35 s
cough	cwOTSzQ3-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.35 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	loud	onset 3.17 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	loud+chain	onset 2.92 s	CANDLE OUT at 3.53 s
cough	cwOTSzQ3-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.53 s
cough	cwOTSzQ3-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwOTSzQ3-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwQ2rqPf-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.25 s
cough	cwQ2rqPf-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.25 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	loud	onset 3.15 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	loud	onset 3.68 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 4.05 s
cough	cwQ2rqPf-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 4.05 s
cough	cwQ2rqPf-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwQ2rqPf-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwRUG3ss-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.23 s
cough	cwRUG3ss-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.23 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	loud	onset 2.85 s	CANDLE OUT at 3.75 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	loud	onset 3.12 s	CANDLE OUT at 3.75 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	loud	onset 3.67 s	CANDLE OUT at 3.75 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	loud+chain	onset 2.85 s	CANDLE OUT at 3.63 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.63 s
cough	cwRUG3ss-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.63 s
cough	cwRUG3ss-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwRUG3ss-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwYjbEAE-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.23 s
cough	cwYjbEAE-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.23 s
cough	cwYjbEAE-cough-heavy	-34 dBFS	loud	onset 3.15 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	loud	onset 2.85 s	CANDLE OUT at 3.42 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	loud	onset 3.12 s	CANDLE OUT at 3.42 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	loud	onset 3.67 s	CANDLE OUT at 3.42 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.63 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.63 s
cough	cwYjbEAE-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.63 s
cough	cwYjbEAE-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwYjbEAE-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwlF4uHV-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.23 s
cough	cwlF4uHV-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.23 s
cough	cwlF4uHV-cough-heavy	-34 dBFS	loud	onset 3.12 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	loud	onset 2.85 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	loud	onset 3.18 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.68 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.68 s
cough	cwlF4uHV-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.68 s
cough	cwlF4uHV-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwlF4uHV-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwnE9m0J-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.23 s
cough	cwnE9m0J-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.23 s
cough	cwnE9m0J-cough-heavy	-34 dBFS	loud	onset 3.13 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	loud	onset 3.12 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	loud+chain	onset 2.85 s	CANDLE OUT at 3.70 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.70 s
cough	cwnE9m0J-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.70 s
cough	cwnE9m0J-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwnE9m0J-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwqhYsqv-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.23 s
cough	cwqhYsqv-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.23 s
cough	cwqhYsqv-cough-heavy	-34 dBFS	loud	onset 2.68 s
cough	cwqhYsqv-cough-heavy	-34 dBFS	loud	onset 3.12 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	loud	onset 2.85 s	CANDLE OUT at 3.88 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	loud	onset 3.12 s	CANDLE OUT at 3.88 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	loud	onset 3.68 s	CANDLE OUT at 3.88 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	loud+chain	onset 2.92 s	CANDLE OUT at 3.73 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.73 s
cough	cwqhYsqv-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.73 s
cough	cwqhYsqv-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwqhYsqv-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwrB5oGt-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.35 s
cough	cwrB5oGt-cough-heavy	-34 dBFS	quiet	onset 3.17 s	CANDLE OUT at 3.35 s
cough	cwrB5oGt-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.35 s
cough	cwrB5oGt-cough-heavy	-34 dBFS	loud	onset 3.17 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	loud	onset 3.15 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	loud	onset 3.67 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.47 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.47 s
cough	cwrB5oGt-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.47 s
cough	cwrB5oGt-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwrB5oGt-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwzga52a-cough-heavy	-34 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.23 s
cough	cwzga52a-cough-heavy	-34 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.23 s
cough	cwzga52a-cough-heavy	-22 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.20 s
cough	cwzga52a-cough-heavy	-22 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.20 s
cough	cwzga52a-cough-heavy	-22 dBFS	loud	onset 2.90 s
cough	cwzga52a-cough-heavy	-22 dBFS	loud	onset 3.18 s
cough	cwzga52a-cough-heavy	-22 dBFS	loud	onset 3.67 s
cough	cwzga52a-cough-heavy	-22 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwzga52a-cough-heavy	-22 dBFS	quiet+chain	onset 3.67 s	CANDLE OUT at 3.18 s
cough	cwzga52a-cough-heavy	-22 dBFS	loud+chain	onset 2.92 s	CANDLE OUT at 3.45 s
cough	cwzga52a-cough-heavy	-22 dBFS	loud+chain	onset 3.15 s	CANDLE OUT at 3.45 s
cough	cwzga52a-cough-heavy	-22 dBFS	loud+chain	onset 3.67 s	CANDLE OUT at 3.45 s
cough	cwzga52a-cough-heavy	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.18 s
cough	cwzga52a-cough-heavy	0 dBFS	quiet	onset 3.67 s	CANDLE OUT at 3.18 s
cough	fs19124	-34 dBFS	quiet	onset 1.62 s	CANDLE OUT at 2.30 s
cough	fs19124	-22 dBFS	quiet	onset 1.62 s	CANDLE OUT at 1.90 s
cough	fs19124	-22 dBFS	quiet	onset 2.05 s	CANDLE OUT at 1.90 s
cough	fs19124	-22 dBFS	loud	onset 1.62 s
cough	fs19124	-22 dBFS	quiet+chain	onset 1.68 s	CANDLE OUT at 1.97 s
cough	fs19124	-22 dBFS	quiet+chain	onset 2.05 s	CANDLE OUT at 1.97 s
cough	fs19124	-22 dBFS	loud+chain	onset 1.68 s
cough	fs210010	-34 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.97 s
cough	fs210010	-34 dBFS	quiet	onset 3.45 s	CANDLE OUT at 1.97 s
cough	fs210010	-34 dBFS	loud	onset 2.52 s	CANDLE OUT at 2.97 s
cough	fs210010	-22 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.88 s
cough	fs210010	-22 dBFS	loud	onset 2.52 s	CANDLE OUT at 3.05 s
cough	fs210010	-22 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
cough	fs210010	-22 dBFS	loud+chain	onset 2.52 s	CANDLE OUT at 2.93 s
cough	fs266019	-34 dBFS	quiet	onset 2.25 s
cough	fs266019	-22 dBFS	quiet	onset 1.62 s
cough	fs266019	-22 dBFS	quiet	onset 2.25 s
cough	fs266019	-22 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 2.23 s
cough	fs266019	-22 dBFS	quiet+chain	onset 2.25 s	CANDLE OUT at 2.23 s
cough	fs650914	-34 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.97 s
cough	fs650914	-34 dBFS	quiet	onset 2.92 s	CANDLE OUT at 1.97 s
cough	fs650914	-34 dBFS	quiet	onset 4.70 s	CANDLE OUT at 1.97 s
cough	fs650914	-34 dBFS	quiet	onset 5.40 s	CANDLE OUT at 1.97 s
cough	fs650914	-34 dBFS	quiet	onset 5.80 s	CANDLE OUT at 1.97 s
cough	fs650914	-34 dBFS	quiet	onset 9.88 s	CANDLE OUT at 1.97 s
cough	fs650914	-34 dBFS	quiet	onset 11.58 s	CANDLE OUT at 1.97 s
cough	fs650914	-34 dBFS	loud	onset 1.73 s	CANDLE OUT at 2.55 s
cough	fs650914	-34 dBFS	loud	onset 6.07 s	CANDLE OUT at 2.55 s
cough	fs650914	-34 dBFS	loud	onset 9.88 s	CANDLE OUT at 2.55 s
cough	fs650914	-34 dBFS	loud	onset 11.58 s	CANDLE OUT at 2.55 s
cough	fs650914	-22 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 2.75 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 4.35 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 4.70 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 5.40 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 5.80 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 9.88 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 10.20 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet	onset 11.58 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	loud	onset 1.65 s	CANDLE OUT at 1.98 s
cough	fs650914	-22 dBFS	loud	onset 2.92 s	CANDLE OUT at 1.98 s
cough	fs650914	-22 dBFS	loud	onset 4.70 s	CANDLE OUT at 1.98 s
cough	fs650914	-22 dBFS	loud	onset 5.40 s	CANDLE OUT at 1.98 s
cough	fs650914	-22 dBFS	loud	onset 5.80 s	CANDLE OUT at 1.98 s
cough	fs650914	-22 dBFS	loud	onset 9.88 s	CANDLE OUT at 1.98 s
cough	fs650914	-22 dBFS	loud	onset 11.58 s	CANDLE OUT at 1.98 s
cough	fs650914	-22 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet+chain	onset 2.75 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet+chain	onset 4.35 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet+chain	onset 4.87 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet+chain	onset 5.40 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet+chain	onset 5.80 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet+chain	onset 9.88 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	quiet+chain	onset 11.58 s	CANDLE OUT at 1.92 s
cough	fs650914	-22 dBFS	loud+chain	onset 1.73 s	CANDLE OUT at 2.43 s
cough	fs650914	-22 dBFS	loud+chain	onset 2.92 s	CANDLE OUT at 2.43 s
cough	fs650914	-22 dBFS	loud+chain	onset 6.07 s	CANDLE OUT at 2.43 s
cough	fs743360	-34 dBFS	quiet	onset 1.62 s	CANDLE OUT at 2.25 s
cough	fs743360	-34 dBFS	quiet	onset 2.30 s	CANDLE OUT at 2.25 s
cough	fs743360	-22 dBFS	quiet	onset 1.63 s	CANDLE OUT at 2.35 s
cough	fs743360	-22 dBFS	quiet	onset 2.30 s	CANDLE OUT at 2.35 s
cough	fs743360	-22 dBFS	loud	onset 1.65 s
cough	fs743360	-22 dBFS	quiet+chain	onset 1.63 s	CANDLE OUT at 2.10 s
cough	fs743360	-22 dBFS	quiet+chain	onset 2.02 s	CANDLE OUT at 2.10 s
cough	fs743360	-22 dBFS	quiet+chain	onset 2.30 s	CANDLE OUT at 2.10 s
cough	fs743360	-22 dBFS	loud+chain	onset 1.65 s
fan	fs170870	-50 dBFS	quiet	onset 1.60 s	CANDLE OUT at 2.18 s
fan	fs170870	-38 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.92 s
fan	fs170870	-38 dBFS	loud	onset 1.87 s	CANDLE OUT at 2.65 s
fan	fs170870	-38 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
fan	fs170870	-38 dBFS	loud+chain	onset 1.60 s	CANDLE OUT at 2.18 s
fan	fs170870	-38 dBFS	loud+chain	onset 13.73 s	CANDLE OUT at 2.18 s
fan	fs198436	-50 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.00 s
fan	fs198436	-50 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.00 s
fan	fs198436	-50 dBFS	quiet	onset 3.78 s	CANDLE OUT at 2.00 s
fan	fs198436	-50 dBFS	quiet	onset 4.30 s	CANDLE OUT at 2.00 s
fan	fs198436	-50 dBFS	quiet	onset 5.22 s	CANDLE OUT at 2.00 s
fan	fs198436	-38 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 2.80 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 3.65 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 4.28 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 5.85 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 7.38 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 8.25 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 9.10 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 10.43 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 11.22 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet	onset 12.02 s	CANDLE OUT at 1.93 s
fan	fs198436	-38 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 2.80 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 3.78 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 4.28 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 5.85 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 7.17 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 8.25 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 9.00 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 10.97 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	quiet+chain	onset 11.82 s	CANDLE OUT at 1.92 s
fan	fs198436	-38 dBFS	loud+chain	onset 1.77 s
fan	fs198436	-38 dBFS	loud+chain	onset 1.93 s
fan	fs34389	-50 dBFS	quiet	onset 1.85 s
fan	fs34389	-38 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.97 s
fan	fs34389	-38 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.90 s
fan	fs34389	-38 dBFS	loud+chain	onset 1.82 s	CANDLE OUT at 3.05 s
fan	fs34389	-38 dBFS	loud+chain	onset 2.38 s	CANDLE OUT at 3.05 s
fan	fs34389	-38 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.05 s
fan	fs437343	-50 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.17 s
fan	fs437343	-50 dBFS	loud	onset 2.02 s	CANDLE OUT at 3.48 s
fan	fs437343	-50 dBFS	loud	onset 14.52 s	CANDLE OUT at 3.48 s
fan	fs437343	-50 dBFS	loud	onset 14.77 s	CANDLE OUT at 3.48 s
fan	fs437343	-38 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.97 s
fan	fs437343	-38 dBFS	quiet+chain	onset 1.63 s	CANDLE OUT at 1.90 s
fan	fs483573	-50 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.88 s
fan	fs483573	-38 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.92 s
fan	fs483573	-38 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
fan	fs483573	-38 dBFS	loud+chain	onset 2.70 s
fan	fs572941	-50 dBFS	quiet	onset 1.62 s	CANDLE OUT at 1.98 s
fan	fs572941	-38 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
fan	fs572941	-38 dBFS	loud	onset 1.62 s	CANDLE OUT at 2.05 s
fan	fs572941	-38 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
fan	fs608940	-50 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.25 s
fan	fs608940	-38 dBFS	quiet	onset 1.67 s	CANDLE OUT at 1.95 s
fan	fs608940	-38 dBFS	quiet+chain	onset 1.68 s	CANDLE OUT at 2.07 s
fan	fs651209	-50 dBFS	quiet	onset 3.30 s	CANDLE OUT at 5.03 s
fan	fs651209	-50 dBFS	quiet	onset 4.22 s	CANDLE OUT at 5.03 s
fan	fs651209	-38 dBFS	quiet	onset 3.30 s	CANDLE OUT at 3.73 s
fan	fs651209	-38 dBFS	loud	onset 4.80 s	CANDLE OUT at 5.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 2.42 s	CANDLE OUT at 3.37 s
fan	fs651209	-38 dBFS	quiet+chain	onset 3.33 s	CANDLE OUT at 3.37 s
fan	fs651209	-38 dBFS	loud+chain	onset 1.32 s	CANDLE OUT at 2.72 s
fan	fs651209	-38 dBFS	loud+chain	onset 2.13 s	CANDLE OUT at 2.72 s
fan	fs651209	-38 dBFS	loud+chain	onset 2.50 s	CANDLE OUT at 2.72 s
fan	fs651209	-38 dBFS	loud+chain	onset 3.33 s	CANDLE OUT at 2.72 s
fan	fs861015	-50 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.18 s
fan	fs861015	-38 dBFS	quiet	onset 1.63 s	CANDLE OUT at 1.90 s
fan	fs861015	-38 dBFS	quiet+chain	onset 1.80 s	CANDLE OUT at 2.07 s
fan	fs861015	-38 dBFS	loud+chain	onset 1.83 s	CANDLE OUT at 2.95 s
laugh	fs241505	-24 dBFS	quiet	onset 2.27 s
laugh	fs241505	-24 dBFS	quiet+chain	onset 2.07 s	CANDLE OUT at 2.42 s
laugh	fs241505	-24 dBFS	quiet+chain	onset 2.27 s	CANDLE OUT at 2.42 s
laugh	fs241505	-24 dBFS	loud+chain	onset 2.07 s
laugh	fs433921	-36 dBFS	quiet	onset 2.72 s	CANDLE OUT at 3.07 s
laugh	fs433921	-24 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.07 s
laugh	fs433921	-24 dBFS	quiet	onset 2.20 s	CANDLE OUT at 2.07 s
laugh	fs433921	-24 dBFS	quiet	onset 2.72 s	CANDLE OUT at 2.07 s
laugh	fs433921	-24 dBFS	quiet+chain	onset 2.20 s	CANDLE OUT at 2.57 s
laugh	fs433921	-24 dBFS	quiet+chain	onset 3.30 s	CANDLE OUT at 2.57 s
laugh	fs433921	-24 dBFS	loud+chain	onset 2.73 s
laugh	fs50917	-36 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
laugh	fs50917	-36 dBFS	loud	onset 1.72 s
laugh	fs50917	-24 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
laugh	fs50917	-24 dBFS	loud	onset 1.60 s	CANDLE OUT at 1.98 s
laugh	fs50917	-24 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
laugh	fs50917	-24 dBFS	loud+chain	onset 1.60 s	CANDLE OUT at 2.02 s
laugh	fs650912	-36 dBFS	quiet	onset 5.40 s
laugh	fs650912	-24 dBFS	quiet	onset 3.53 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 3.80 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 4.10 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 4.45 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 5.40 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 5.98 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 6.37 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 6.72 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 7.03 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 7.32 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 7.55 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 7.83 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 8.52 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 9.38 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 10.07 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 10.37 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 10.92 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 11.57 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet	onset 12.38 s	CANDLE OUT at 3.93 s
laugh	fs650912	-24 dBFS	quiet+chain	onset 3.53 s	CANDLE OUT at 3.97 s
laugh	fs650912	-24 dBFS	quiet+chain	onset 3.80 s	CANDLE OUT at 3.97 s
laugh	fs650912	-24 dBFS	quiet+chain	onset 4.45 s	CANDLE OUT at 3.97 s
laugh	fs650912	-24 dBFS	quiet+chain	onset 5.40 s	CANDLE OUT at 3.97 s
laugh	fs857085	-36 dBFS	quiet	onset 1.62 s	CANDLE OUT at 1.88 s
laugh	fs857085	-36 dBFS	loud	onset 1.65 s
laugh	fs857085	-24 dBFS	quiet	onset 1.62 s	CANDLE OUT at 1.88 s
laugh	fs857085	-24 dBFS	loud	onset 1.63 s	CANDLE OUT at 2.28 s
laugh	fs857085	-24 dBFS	quiet+chain	onset 1.62 s	CANDLE OUT at 1.88 s
laugh	fs857085	-24 dBFS	loud+chain	onset 1.63 s
music	fs423446	-44 dBFS	quiet	onset 1.60 s	CANDLE OUT at 2.12 s
music	fs423446	-44 dBFS	quiet	onset 6.67 s	CANDLE OUT at 2.12 s
music	fs423446	-44 dBFS	quiet	onset 6.98 s	CANDLE OUT at 2.12 s
music	fs423446	-44 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.12 s
music	fs423446	-44 dBFS	quiet	onset 10.80 s	CANDLE OUT at 2.12 s
music	fs423446	-32 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet	onset 6.33 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet	onset 6.98 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet	onset 8.83 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet	onset 10.80 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	loud	onset 1.60 s	CANDLE OUT at 2.20 s
music	fs423446	-32 dBFS	loud	onset 6.53 s	CANDLE OUT at 2.20 s
music	fs423446	-32 dBFS	loud	onset 6.97 s	CANDLE OUT at 2.20 s
music	fs423446	-32 dBFS	loud	onset 8.82 s	CANDLE OUT at 2.20 s
music	fs423446	-32 dBFS	loud	onset 10.62 s	CANDLE OUT at 2.20 s
music	fs423446	-32 dBFS	loud	onset 14.73 s	CANDLE OUT at 2.20 s
music	fs423446	-32 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet+chain	onset 6.33 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet+chain	onset 6.98 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	quiet+chain	onset 10.80 s	CANDLE OUT at 1.87 s
music	fs423446	-32 dBFS	loud+chain	onset 1.62 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 7.90 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 9.07 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 9.50 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 10.67 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 11.43 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 12.07 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 12.90 s	CANDLE OUT at 2.30 s
music	fs423446	-32 dBFS	loud+chain	onset 13.47 s	CANDLE OUT at 2.30 s
music	fs528026	-44 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.02 s
music	fs528026	-44 dBFS	quiet	onset 2.37 s	CANDLE OUT at 2.02 s
music	fs528026	-32 dBFS	quiet	onset 4.12 s
music	fs528026	-32 dBFS	quiet	onset 4.40 s
music	fs528026	-32 dBFS	loud	onset 1.63 s	CANDLE OUT at 2.58 s
music	fs528026	-32 dBFS	quiet+chain	onset 1.62 s	CANDLE OUT at 2.10 s
music	fs528026	-32 dBFS	quiet+chain	onset 3.27 s	CANDLE OUT at 2.10 s
music	fs528026	-32 dBFS	quiet+chain	onset 3.95 s	CANDLE OUT at 2.10 s
music	fs528026	-32 dBFS	loud+chain	onset 1.62 s	CANDLE OUT at 2.17 s
music	fs528026	-32 dBFS	loud+chain	onset 2.28 s	CANDLE OUT at 2.17 s
music	fs671542	-44 dBFS	quiet	onset 2.02 s	CANDLE OUT at 2.93 s
music	fs671542	-44 dBFS	quiet	onset 2.20 s	CANDLE OUT at 2.93 s
music	fs671542	-32 dBFS	quiet	onset 1.68 s	CANDLE OUT at 2.07 s
music	fs671542	-32 dBFS	quiet	onset 1.97 s	CANDLE OUT at 2.07 s
music	fs671542	-32 dBFS	quiet+chain	onset 1.62 s	CANDLE OUT at 1.92 s
music	fs671542	-32 dBFS	quiet+chain	onset 1.97 s	CANDLE OUT at 1.92 s
music	fs671542	-32 dBFS	loud+chain	onset 2.17 s	CANDLE OUT at 2.78 s
music	fs671542	-32 dBFS	loud+chain	onset 13.72 s	CANDLE OUT at 2.78 s
music	fs671542	-32 dBFS	loud+chain	onset 14.63 s	CANDLE OUT at 2.78 s
music	fs74504	-44 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.88 s
music	fs74504	-44 dBFS	quiet	onset 5.10 s	CANDLE OUT at 1.88 s
music	fs74504	-44 dBFS	quiet	onset 6.12 s	CANDLE OUT at 1.88 s
music	fs74504	-44 dBFS	quiet	onset 6.42 s	CANDLE OUT at 1.88 s
music	fs74504	-44 dBFS	quiet	onset 8.97 s	CANDLE OUT at 1.88 s
music	fs74504	-32 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
music	fs74504	-32 dBFS	quiet	onset 5.10 s	CANDLE OUT at 1.87 s
music	fs74504	-32 dBFS	quiet	onset 6.12 s	CANDLE OUT at 1.87 s
music	fs74504	-32 dBFS	quiet	onset 6.42 s	CANDLE OUT at 1.87 s
music	fs74504	-32 dBFS	quiet	onset 8.97 s	CANDLE OUT at 1.87 s
music	fs74504	-32 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
music	fs74504	-32 dBFS	quiet+chain	onset 11.65 s	CANDLE OUT at 1.87 s
music	fs74504	-32 dBFS	loud+chain	onset 1.62 s	CANDLE OUT at 2.62 s
music	fs74504	-32 dBFS	loud+chain	onset 3.98 s	CANDLE OUT at 2.62 s
shh	fs412673	-40 dBFS	quiet	onset 1.98 s	CANDLE OUT at 2.58 s
shh	fs412673	-40 dBFS	quiet	onset 2.38 s	CANDLE OUT at 2.58 s
shh	fs412673	-40 dBFS	quiet	onset 2.78 s	CANDLE OUT at 2.58 s
shh	fs412673	-40 dBFS	quiet	onset 3.27 s	CANDLE OUT at 2.58 s
shh	fs412673	-28 dBFS	quiet	onset 2.00 s	CANDLE OUT at 2.28 s
shh	fs412673	-28 dBFS	quiet	onset 2.38 s	CANDLE OUT at 2.28 s
shh	fs412673	-28 dBFS	quiet	onset 2.78 s	CANDLE OUT at 2.28 s
shh	fs412673	-28 dBFS	quiet	onset 3.27 s	CANDLE OUT at 2.28 s
shh	fs412673	-28 dBFS	loud	onset 2.00 s	CANDLE OUT at 2.88 s
shh	fs412673	-28 dBFS	loud	onset 2.38 s	CANDLE OUT at 2.88 s
shh	fs412673	-28 dBFS	loud	onset 2.78 s	CANDLE OUT at 2.88 s
shh	fs412673	-28 dBFS	loud	onset 3.27 s	CANDLE OUT at 2.88 s
shh	fs412673	-28 dBFS	quiet+chain	onset 2.00 s	CANDLE OUT at 2.32 s
shh	fs412673	-28 dBFS	quiet+chain	onset 2.42 s	CANDLE OUT at 2.32 s
shh	fs412673	-28 dBFS	quiet+chain	onset 2.80 s	CANDLE OUT at 2.32 s
shh	fs412673	-28 dBFS	quiet+chain	onset 3.27 s	CANDLE OUT at 2.32 s
shh	fs432599	-40 dBFS	quiet	onset 1.80 s	CANDLE OUT at 2.12 s
shh	fs432599	-28 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
shh	fs432599	-28 dBFS	quiet	onset 3.95 s	CANDLE OUT at 1.87 s
shh	fs432599	-28 dBFS	loud	onset 1.78 s	CANDLE OUT at 2.38 s
shh	fs432599	-28 dBFS	loud	onset 2.08 s	CANDLE OUT at 2.38 s
shh	fs432599	-28 dBFS	quiet+chain	onset 2.45 s	CANDLE OUT at 2.72 s
shh	fs432599	-28 dBFS	quiet+chain	onset 3.77 s	CANDLE OUT at 2.72 s
shh	fs432599	-28 dBFS	loud+chain	onset 1.85 s	CANDLE OUT at 2.13 s
shh	fs432599	-28 dBFS	loud+chain	onset 2.63 s	CANDLE OUT at 2.13 s
shh	fs432599	-28 dBFS	loud+chain	onset 3.70 s	CANDLE OUT at 2.13 s
shh	fs790619	-40 dBFS	quiet	onset 2.15 s	CANDLE OUT at 2.95 s
shh	fs790619	-40 dBFS	quiet	onset 3.83 s	CANDLE OUT at 2.95 s
shh	fs790619	-28 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.35 s
shh	fs790619	-28 dBFS	quiet	onset 6.47 s	CANDLE OUT at 2.35 s
shh	fs790619	-28 dBFS	quiet	onset 6.82 s	CANDLE OUT at 2.35 s
shh	fs790619	-28 dBFS	quiet	onset 7.62 s	CANDLE OUT at 2.35 s
shh	fs790619	-28 dBFS	quiet	onset 12.55 s	CANDLE OUT at 2.35 s
shh	fs790619	-28 dBFS	quiet+chain	onset 1.93 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 6.47 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 6.83 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 7.67 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 8.15 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 8.57 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 9.45 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 10.97 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 11.42 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 11.82 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 12.47 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 13.02 s	CANDLE OUT at 2.27 s
shh	fs790619	-28 dBFS	quiet+chain	onset 13.43 s	CANDLE OUT at 2.27 s
shh	fs854462	-40 dBFS	quiet	onset 3.85 s	CANDLE OUT at 4.12 s
shh	fs854462	-28 dBFS	quiet	onset 3.85 s	CANDLE OUT at 4.12 s
shh	fs854462	-28 dBFS	loud	onset 3.95 s	CANDLE OUT at 5.22 s
shh	fs854462	-28 dBFS	quiet+chain	onset 3.85 s	CANDLE OUT at 4.12 s
singing	fs256994	-42 dBFS	quiet	onset 6.30 s	CANDLE OUT at 7.05 s
singing	fs256994	-42 dBFS	quiet	onset 7.75 s	CANDLE OUT at 7.05 s
singing	fs256994	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 7.05 s
singing	fs256994	-42 dBFS	quiet	onset 11.73 s	CANDLE OUT at 7.05 s
singing	fs256994	-30 dBFS	quiet	onset 6.30 s	CANDLE OUT at 6.57 s
singing	fs256994	-30 dBFS	quiet	onset 7.77 s	CANDLE OUT at 6.57 s
singing	fs256994	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 6.57 s
singing	fs256994	-30 dBFS	loud	onset 6.30 s
singing	fs256994	-30 dBFS	loud	onset 7.77 s
singing	fs256994	-30 dBFS	loud	onset 11.23 s
singing	fs256994	-30 dBFS	quiet+chain	onset 6.30 s	CANDLE OUT at 6.63 s
singing	fs256994	-30 dBFS	quiet+chain	onset 7.77 s	CANDLE OUT at 6.63 s
singing	fs256994	-30 dBFS	quiet+chain	onset 11.23 s	CANDLE OUT at 6.63 s
singing	fs256994	-30 dBFS	loud+chain	onset 11.08 s
singing	fs256994	-30 dBFS	loud+chain	onset 11.68 s
singing	fs500145	-42 dBFS	quiet	onset 2.57 s	CANDLE OUT at 3.47 s
singing	fs500145	-42 dBFS	quiet	onset 9.88 s	CANDLE OUT at 3.47 s
singing	fs500145	-42 dBFS	quiet	onset 11.45 s	CANDLE OUT at 3.47 s
singing	fs500145	-30 dBFS	quiet	onset 1.87 s	CANDLE OUT at 2.28 s
singing	fs500145	-30 dBFS	quiet	onset 9.88 s	CANDLE OUT at 2.28 s
singing	fs500145	-30 dBFS	quiet	onset 10.93 s	CANDLE OUT at 2.28 s
singing	fs500145	-30 dBFS	quiet	onset 11.45 s	CANDLE OUT at 2.28 s
singing	fs500145	-30 dBFS	quiet+chain	onset 1.68 s	CANDLE OUT at 2.02 s
singing	fs500145	-30 dBFS	quiet+chain	onset 9.88 s	CANDLE OUT at 2.02 s
singing	fs500145	-30 dBFS	quiet+chain	onset 11.45 s	CANDLE OUT at 2.02 s
singing	fs500145	-30 dBFS	quiet+chain	onset 11.67 s	CANDLE OUT at 2.02 s
singing	fs500145	-30 dBFS	loud+chain	onset 2.52 s	CANDLE OUT at 3.23 s
singing	fs500145	-30 dBFS	loud+chain	onset 9.88 s	CANDLE OUT at 3.23 s
singing	fs500145	-30 dBFS	loud+chain	onset 11.67 s	CANDLE OUT at 3.23 s
singing	fs521217	-42 dBFS	quiet	onset 3.32 s	CANDLE OUT at 8.67 s
singing	fs521217	-42 dBFS	quiet	onset 7.38 s	CANDLE OUT at 8.67 s
singing	fs521217	-42 dBFS	quiet	onset 8.03 s	CANDLE OUT at 8.67 s
singing	fs521217	-42 dBFS	loud	onset 12.45 s
singing	fs521217	-30 dBFS	quiet	onset 5.88 s
singing	fs521217	-30 dBFS	quiet	onset 6.32 s
singing	fs521217	-30 dBFS	quiet+chain	onset 1.90 s	CANDLE OUT at 2.72 s
singing	fs521217	-30 dBFS	quiet+chain	onset 2.75 s	CANDLE OUT at 2.72 s
singing	fs521217	-30 dBFS	quiet+chain	onset 3.38 s	CANDLE OUT at 2.72 s
singing	fs521217	-30 dBFS	quiet+chain	onset 5.88 s	CANDLE OUT at 2.72 s
singing	fs521217	-30 dBFS	loud+chain	onset 8.02 s
singing	fs625246	-42 dBFS	quiet	onset 5.03 s
singing	fs625246	-42 dBFS	quiet	onset 9.02 s
singing	fs625246	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 5.20 s
singing	fs625246	-30 dBFS	quiet	onset 4.82 s	CANDLE OUT at 5.20 s
singing	fs625246	-30 dBFS	quiet	onset 5.07 s	CANDLE OUT at 5.20 s
singing	fs625246	-30 dBFS	quiet	onset 8.00 s	CANDLE OUT at 5.20 s
singing	fs625246	-30 dBFS	quiet	onset 12.17 s	CANDLE OUT at 5.20 s
singing	fs625246	-30 dBFS	loud	onset 10.00 s
singing	fs625246	-30 dBFS	quiet+chain	onset 2.80 s	CANDLE OUT at 3.33 s
singing	fs625246	-30 dBFS	quiet+chain	onset 3.38 s	CANDLE OUT at 3.33 s
singing	fs625246	-30 dBFS	quiet+chain	onset 4.82 s	CANDLE OUT at 3.33 s
singing	fs625246	-30 dBFS	quiet+chain	onset 5.07 s	CANDLE OUT at 3.33 s
singing	fs625246	-30 dBFS	quiet+chain	onset 5.37 s	CANDLE OUT at 3.33 s
singing	fs625246	-30 dBFS	quiet+chain	onset 8.00 s	CANDLE OUT at 3.33 s
singing	fs625246	-30 dBFS	loud+chain	onset 2.90 s	CANDLE OUT at 3.43 s
singing	fs625246	-30 dBFS	loud+chain	onset 6.17 s	CANDLE OUT at 3.43 s
singing	fs625246	-30 dBFS	loud+chain	onset 6.67 s	CANDLE OUT at 3.43 s
singing	fs625246	-30 dBFS	loud+chain	onset 9.35 s	CANDLE OUT at 3.43 s
singing	fs625246	-30 dBFS	loud+chain	onset 9.93 s	CANDLE OUT at 3.43 s
singing	fs816120	-42 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
singing	fs816120	-42 dBFS	loud	onset 1.62 s	CANDLE OUT at 2.47 s
singing	fs816120	-30 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
singing	fs816120	-30 dBFS	loud	onset 1.63 s	CANDLE OUT at 2.60 s
singing	fs816120	-30 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
singing	fs816120	-30 dBFS	loud+chain	onset 1.62 s	CANDLE OUT at 2.37 s
singing	fs816120	-30 dBFS	loud+chain	onset 10.18 s	CANDLE OUT at 2.37 s
singing	fs816120	-30 dBFS	loud+chain	onset 11.48 s	CANDLE OUT at 2.37 s
singing	fs816120	-30 dBFS	loud+chain	onset 12.25 s	CANDLE OUT at 2.37 s
singing	fs816120	-30 dBFS	loud+chain	onset 12.77 s	CANDLE OUT at 2.37 s
speech	cw2n0fnS-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet	onset 7.85 s	CANDLE OUT at 2.20 s
speech	cw2n0fnS-counting-fast	-30 dBFS	loud	onset 1.73 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet+chain	onset 2.43 s	CANDLE OUT at 2.22 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 2.22 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cw2n0fnS-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cw2n0fnS-counting-fast	-30 dBFS	loud+chain	onset 1.70 s
speech	cw2n0fnS-counting-fast	-30 dBFS	loud+chain	onset 6.28 s
speech	cw2n0fnS-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.17 s
speech	cw2n0fnS-counting-fast	0 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.17 s
speech	cw2n0fnS-counting-fast	0 dBFS	quiet	onset 2.67 s	CANDLE OUT at 2.17 s
speech	cw2n0fnS-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.17 s
speech	cw2n0fnS-counting-fast	0 dBFS	quiet	onset 4.23 s	CANDLE OUT at 2.17 s
speech	cw2n0fnS-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.17 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 10.43 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 11.17 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 9.15 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 5.65 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.32 s
speech	cw2n0fnS-counting-normal	-30 dBFS	loud	onset 8.90 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 5.62 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 7.35 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 10.40 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.02 s
speech	cw2n0fnS-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cw2n0fnS-counting-normal	-30 dBFS	loud+chain	onset 9.58 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 1.98 s
speech	cw2n0fnS-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 1.98 s
speech	cw4e9u1T-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cw4e9u1T-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cw4e9u1T-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cw4e9u1T-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cw4e9u1T-counting-fast	-42 dBFS	quiet	onset 7.08 s	CANDLE OUT at 2.20 s
speech	cw4e9u1T-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.28 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.28 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.28 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.28 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.28 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.28 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.28 s
speech	cw4e9u1T-counting-fast	-30 dBFS	loud	onset 1.73 s
speech	cw4e9u1T-counting-fast	-30 dBFS	loud	onset 7.47 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet+chain	onset 3.13 s	CANDLE OUT at 2.22 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 2.22 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cw4e9u1T-counting-fast	-30 dBFS	quiet+chain	onset 7.17 s	CANDLE OUT at 2.22 s
speech	cw4e9u1T-counting-fast	-30 dBFS	loud+chain	onset 2.03 s
speech	cw4e9u1T-counting-fast	-30 dBFS	loud+chain	onset 7.12 s
speech	cw4e9u1T-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cw4e9u1T-counting-fast	0 dBFS	quiet	onset 2.67 s	CANDLE OUT at 2.18 s
speech	cw4e9u1T-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cw4e9u1T-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cw4e9u1T-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cw4e9u1T-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.38 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 6.48 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 9.17 s
speech	cw4e9u1T-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cw4e9u1T-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 2.22 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 3.30 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 6.48 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.03 s
speech	cw4e9u1T-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 7.35 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 10.40 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.02 s
speech	cw4e9u1T-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.02 s
speech	cwC5eIss-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwC5eIss-counting-fast	-42 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.20 s
speech	cwC5eIss-counting-fast	-42 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.20 s
speech	cwC5eIss-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwC5eIss-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwC5eIss-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.33 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.33 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.33 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.33 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.33 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet	onset 7.85 s	CANDLE OUT at 2.33 s
speech	cwC5eIss-counting-fast	-30 dBFS	loud	onset 4.22 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 2.22 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet+chain	onset 6.97 s	CANDLE OUT at 2.22 s
speech	cwC5eIss-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwC5eIss-counting-fast	-30 dBFS	loud+chain	onset 1.73 s	CANDLE OUT at 2.73 s
speech	cwC5eIss-counting-fast	-30 dBFS	loud+chain	onset 2.03 s	CANDLE OUT at 2.73 s
speech	cwC5eIss-counting-fast	-30 dBFS	loud+chain	onset 2.33 s	CANDLE OUT at 2.73 s
speech	cwC5eIss-counting-fast	-30 dBFS	loud+chain	onset 7.45 s	CANDLE OUT at 2.73 s
speech	cwC5eIss-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwC5eIss-counting-fast	0 dBFS	quiet	onset 2.67 s	CANDLE OUT at 2.18 s
speech	cwC5eIss-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwC5eIss-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwC5eIss-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwC5eIss-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.42 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.53 s
speech	cwC5eIss-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwC5eIss-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.03 s
speech	cwC5eIss-counting-normal	-30 dBFS	loud+chain	onset 8.87 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.00 s
speech	cwC5eIss-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.00 s
speech	cwLYJToD-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwLYJToD-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwLYJToD-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwLYJToD-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwLYJToD-counting-fast	-42 dBFS	quiet	onset 6.67 s	CANDLE OUT at 2.20 s
speech	cwLYJToD-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwLYJToD-counting-fast	-42 dBFS	quiet	onset 7.92 s	CANDLE OUT at 2.20 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud	onset 1.72 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud	onset 4.23 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud	onset 5.57 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud	onset 7.13 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud	onset 7.35 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 2.73 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 3.13 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 6.97 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud+chain	onset 2.03 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud+chain	onset 4.22 s
speech	cwLYJToD-counting-fast	-30 dBFS	loud+chain	onset 4.60 s
speech	cwLYJToD-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwLYJToD-counting-fast	0 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwLYJToD-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwLYJToD-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwLYJToD-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwLYJToD-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 2.25 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 9.00 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 2.78 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 6.48 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 3.43 s
speech	cwLYJToD-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwLYJToD-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 2.92 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 12.02 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.05 s
speech	cwLYJToD-counting-normal	-30 dBFS	loud+chain	onset 1.70 s
speech	cwLYJToD-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.02 s
speech	cwLYJToD-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.02 s
speech	cwNy6G59-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.22 s
speech	cwNy6G59-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.22 s
speech	cwNy6G59-counting-fast	-42 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.22 s
speech	cwNy6G59-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.22 s
speech	cwNy6G59-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.22 s
speech	cwNy6G59-counting-fast	-42 dBFS	loud	onset 1.78 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.28 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.28 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.28 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.28 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.28 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud	onset 1.67 s	CANDLE OUT at 2.38 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud	onset 2.33 s	CANDLE OUT at 2.38 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud	onset 7.35 s	CANDLE OUT at 2.38 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 2.50 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 2.67 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 3.13 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 7.15 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.23 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud+chain	onset 1.67 s	CANDLE OUT at 2.35 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud+chain	onset 2.03 s	CANDLE OUT at 2.35 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud+chain	onset 2.32 s	CANDLE OUT at 2.35 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud+chain	onset 4.22 s	CANDLE OUT at 2.35 s
speech	cwNy6G59-counting-fast	-30 dBFS	loud+chain	onset 7.37 s	CANDLE OUT at 2.35 s
speech	cwNy6G59-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwNy6G59-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwNy6G59-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwNy6G59-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwNy6G59-counting-fast	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.18 s
speech	cwNy6G59-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 8.13 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.45 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.40 s
speech	cwNy6G59-counting-normal	-30 dBFS	loud	onset 8.90 s
speech	cwNy6G59-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.05 s
speech	cwNy6G59-counting-normal	-30 dBFS	loud+chain	onset 8.92 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 7.35 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.00 s
speech	cwNy6G59-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.00 s
speech	cwOTSzQ3-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-42 dBFS	loud	onset 1.78 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	loud	onset 1.73 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	loud	onset 5.58 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet+chain	onset 2.43 s	CANDLE OUT at 2.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	loud+chain	onset 1.67 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	loud+chain	onset 2.03 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	loud+chain	onset 4.22 s
speech	cwOTSzQ3-counting-fast	-30 dBFS	loud+chain	onset 7.35 s
speech	cwOTSzQ3-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwOTSzQ3-counting-fast	0 dBFS	quiet	onset 2.50 s	CANDLE OUT at 2.18 s
speech	cwOTSzQ3-counting-fast	0 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwOTSzQ3-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwOTSzQ3-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwOTSzQ3-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwOTSzQ3-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 11.17 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.53 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.33 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 7.23 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.03 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	loud+chain	onset 1.70 s
speech	cwOTSzQ3-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.02 s
speech	cwOTSzQ3-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.02 s
speech	cwQ2rqPf-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwQ2rqPf-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwQ2rqPf-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwQ2rqPf-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwQ2rqPf-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwQ2rqPf-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwQ2rqPf-counting-fast	-42 dBFS	loud	onset 1.78 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	loud	onset 1.85 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	loud	onset 3.05 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet+chain	onset 2.73 s	CANDLE OUT at 2.22 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.22 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	quiet+chain	onset 7.17 s	CANDLE OUT at 2.22 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	loud+chain	onset 1.67 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	loud+chain	onset 4.22 s
speech	cwQ2rqPf-counting-fast	-30 dBFS	loud+chain	onset 5.57 s
speech	cwQ2rqPf-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	0 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.52 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.40 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	loud	onset 8.90 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 2.22 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 2.92 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 6.48 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 12.02 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.03 s
speech	cwQ2rqPf-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 7.35 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.00 s
speech	cwQ2rqPf-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.00 s
speech	cwRUG3ss-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwRUG3ss-counting-fast	-30 dBFS	loud	onset 1.72 s
speech	cwRUG3ss-counting-fast	-30 dBFS	loud	onset 3.05 s
speech	cwRUG3ss-counting-fast	-30 dBFS	loud	onset 4.23 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet+chain	onset 2.43 s	CANDLE OUT at 2.22 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.22 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet+chain	onset 6.97 s	CANDLE OUT at 2.22 s
speech	cwRUG3ss-counting-fast	-30 dBFS	quiet+chain	onset 7.18 s	CANDLE OUT at 2.22 s
speech	cwRUG3ss-counting-fast	-30 dBFS	loud+chain	onset 2.03 s
speech	cwRUG3ss-counting-fast	-30 dBFS	loud+chain	onset 4.23 s
speech	cwRUG3ss-counting-fast	-30 dBFS	loud+chain	onset 7.12 s
speech	cwRUG3ss-counting-fast	-30 dBFS	loud+chain	onset 7.35 s
speech	cwRUG3ss-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwRUG3ss-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwRUG3ss-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwRUG3ss-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwRUG3ss-counting-fast	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.18 s
speech	cwRUG3ss-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 7.23 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 11.17 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 9.13 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 11.93 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.32 s
speech	cwRUG3ss-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 10.40 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.05 s
speech	cwRUG3ss-counting-normal	-30 dBFS	loud+chain	onset 1.68 s	CANDLE OUT at 2.88 s
speech	cwRUG3ss-counting-normal	-30 dBFS	loud+chain	onset 2.02 s	CANDLE OUT at 2.88 s
speech	cwRUG3ss-counting-normal	-30 dBFS	loud+chain	onset 2.75 s	CANDLE OUT at 2.88 s
speech	cwRUG3ss-counting-normal	-30 dBFS	loud+chain	onset 4.17 s	CANDLE OUT at 2.88 s
speech	cwRUG3ss-counting-normal	-30 dBFS	loud+chain	onset 8.85 s	CANDLE OUT at 2.88 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 7.35 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.02 s
speech	cwRUG3ss-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-42 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-42 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-42 dBFS	quiet	onset 7.85 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.22 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet+chain	onset 7.00 s	CANDLE OUT at 2.22 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwYjbEAE-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cwYjbEAE-counting-fast	-30 dBFS	loud+chain	onset 5.60 s
speech	cwYjbEAE-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwYjbEAE-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwYjbEAE-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwYjbEAE-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwYjbEAE-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 12.00 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.40 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.33 s
speech	cwYjbEAE-counting-normal	-30 dBFS	loud	onset 8.90 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 6.48 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 10.40 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.02 s
speech	cwYjbEAE-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.00 s
speech	cwYjbEAE-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-42 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-42 dBFS	quiet	onset 3.12 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-42 dBFS	loud	onset 1.78 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwlF4uHV-counting-fast	-30 dBFS	loud	onset 1.85 s
speech	cwlF4uHV-counting-fast	-30 dBFS	loud	onset 7.13 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet+chain	onset 2.67 s	CANDLE OUT at 2.22 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.22 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet+chain	onset 7.00 s	CANDLE OUT at 2.22 s
speech	cwlF4uHV-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwlF4uHV-counting-fast	-30 dBFS	loud+chain	onset 1.70 s	CANDLE OUT at 2.68 s
speech	cwlF4uHV-counting-fast	-30 dBFS	loud+chain	onset 2.33 s	CANDLE OUT at 2.68 s
speech	cwlF4uHV-counting-fast	-30 dBFS	loud+chain	onset 7.37 s	CANDLE OUT at 2.68 s
speech	cwlF4uHV-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.17 s
speech	cwlF4uHV-counting-fast	0 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.17 s
speech	cwlF4uHV-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.17 s
speech	cwlF4uHV-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.17 s
speech	cwlF4uHV-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.17 s
speech	cwlF4uHV-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.17 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 2.78 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.92 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.28 s
speech	cwlF4uHV-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwlF4uHV-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 10.40 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 12.02 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.03 s
speech	cwlF4uHV-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwlF4uHV-counting-normal	-30 dBFS	loud+chain	onset 9.58 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 5.62 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.00 s
speech	cwlF4uHV-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-42 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-42 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-42 dBFS	quiet	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	-30 dBFS	loud	onset 1.67 s
speech	cwnE9m0J-counting-fast	-30 dBFS	loud	onset 4.23 s
speech	cwnE9m0J-counting-fast	-30 dBFS	loud	onset 7.35 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet+chain	onset 2.67 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	quiet+chain	onset 7.17 s	CANDLE OUT at 2.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	loud+chain	onset 1.70 s
speech	cwnE9m0J-counting-fast	-30 dBFS	loud+chain	onset 2.03 s
speech	cwnE9m0J-counting-fast	-30 dBFS	loud+chain	onset 4.22 s
speech	cwnE9m0J-counting-fast	-30 dBFS	loud+chain	onset 4.97 s
speech	cwnE9m0J-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	0 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	0 dBFS	quiet	onset 4.15 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.37 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.27 s
speech	cwnE9m0J-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwnE9m0J-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.05 s
speech	cwnE9m0J-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 2.00 s
speech	cwnE9m0J-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.00 s
speech	cwqhYsqv-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwqhYsqv-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwqhYsqv-counting-fast	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwqhYsqv-counting-fast	-42 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.20 s
speech	cwqhYsqv-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwqhYsqv-counting-fast	-42 dBFS	quiet	onset 4.23 s	CANDLE OUT at 2.20 s
speech	cwqhYsqv-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.18 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud	onset 1.73 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud	onset 7.35 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 2.43 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 3.13 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 6.97 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud+chain	onset 2.03 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud+chain	onset 4.22 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud+chain	onset 4.50 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud+chain	onset 5.93 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud+chain	onset 7.13 s
speech	cwqhYsqv-counting-fast	-30 dBFS	loud+chain	onset 7.32 s
speech	cwqhYsqv-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.17 s
speech	cwqhYsqv-counting-fast	0 dBFS	quiet	onset 2.50 s	CANDLE OUT at 2.17 s
speech	cwqhYsqv-counting-fast	0 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.17 s
speech	cwqhYsqv-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.17 s
speech	cwqhYsqv-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.17 s
speech	cwqhYsqv-counting-fast	0 dBFS	quiet	onset 4.15 s	CANDLE OUT at 2.17 s
speech	cwqhYsqv-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.17 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 2.25 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 11.17 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.50 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 2.90 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 3.37 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 11.17 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.30 s
speech	cwqhYsqv-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwqhYsqv-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 12.02 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.03 s
speech	cwqhYsqv-counting-normal	-30 dBFS	loud+chain	onset 1.70 s
speech	cwqhYsqv-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwqhYsqv-counting-normal	-30 dBFS	loud+chain	onset 9.58 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 1.98 s
speech	cwqhYsqv-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwrB5oGt-counting-fast	-42 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.20 s
speech	cwrB5oGt-counting-fast	-42 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.20 s
speech	cwrB5oGt-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwrB5oGt-counting-fast	-42 dBFS	quiet	onset 4.23 s	CANDLE OUT at 2.20 s
speech	cwrB5oGt-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	-30 dBFS	loud	onset 1.73 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet+chain	onset 2.73 s	CANDLE OUT at 2.22 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.22 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwrB5oGt-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cwrB5oGt-counting-fast	-30 dBFS	loud+chain	onset 1.67 s	CANDLE OUT at 2.57 s
speech	cwrB5oGt-counting-fast	-30 dBFS	loud+chain	onset 2.33 s	CANDLE OUT at 2.57 s
speech	cwrB5oGt-counting-fast	-30 dBFS	loud+chain	onset 4.22 s	CANDLE OUT at 2.57 s
speech	cwrB5oGt-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	0 dBFS	quiet	onset 2.50 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	0 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	0 dBFS	quiet	onset 4.23 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.18 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.43 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 6.48 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.32 s
speech	cwrB5oGt-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwrB5oGt-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.07 s
speech	cwrB5oGt-counting-normal	-30 dBFS	loud+chain	onset 1.70 s
speech	cwrB5oGt-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 7.20 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 1.98 s
speech	cwrB5oGt-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-fast	-42 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-42 dBFS	quiet	onset 2.73 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-42 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-42 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-42 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet	onset 3.63 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.20 s
speech	cwzga52a-counting-fast	-30 dBFS	loud	onset 1.67 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.22 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet+chain	onset 2.50 s	CANDLE OUT at 2.22 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.22 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.22 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.22 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 2.22 s
speech	cwzga52a-counting-fast	-30 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.22 s
speech	cwzga52a-counting-fast	-30 dBFS	loud+chain	onset 1.67 s
speech	cwzga52a-counting-fast	-30 dBFS	loud+chain	onset 4.22 s
speech	cwzga52a-counting-fast	0 dBFS	quiet	onset 1.85 s	CANDLE OUT at 2.17 s
speech	cwzga52a-counting-fast	0 dBFS	quiet	onset 2.50 s	CANDLE OUT at 2.17 s
speech	cwzga52a-counting-fast	0 dBFS	quiet	onset 3.13 s	CANDLE OUT at 2.17 s
speech	cwzga52a-counting-fast	0 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.17 s
speech	cwzga52a-counting-fast	0 dBFS	quiet	onset 4.17 s	CANDLE OUT at 2.17 s
speech	cwzga52a-counting-fast	0 dBFS	quiet	onset 7.57 s	CANDLE OUT at 2.17 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 2.22 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 3.38 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 5.63 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 7.22 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 8.07 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 8.83 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 9.57 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 11.23 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-42 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.38 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 3.38 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 5.63 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 6.48 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 7.22 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 8.07 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 8.83 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 9.57 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 10.42 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 11.17 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 9.03 s
speech	cwzga52a-counting-normal	-30 dBFS	loud	onset 8.85 s
speech	cwzga52a-counting-normal	-30 dBFS	loud	onset 9.58 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 2.90 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 5.63 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 6.48 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 8.07 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 9.57 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 11.10 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.03 s
speech	cwzga52a-counting-normal	-30 dBFS	loud+chain	onset 1.70 s
speech	cwzga52a-counting-normal	-30 dBFS	loud+chain	onset 8.85 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 2.90 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 3.37 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 4.12 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 5.63 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 7.35 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 8.07 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 8.83 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 9.55 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 10.27 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 11.10 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 11.98 s	CANDLE OUT at 1.98 s
speech	cwzga52a-counting-normal	0 dBFS	quiet	onset 13.37 s	CANDLE OUT at 1.98 s
speech	fs341507	-42 dBFS	quiet	onset 1.87 s	CANDLE OUT at 2.42 s
speech	fs341507	-42 dBFS	quiet	onset 2.35 s	CANDLE OUT at 2.42 s
speech	fs341507	-42 dBFS	quiet	onset 2.75 s	CANDLE OUT at 2.42 s
speech	fs341507	-42 dBFS	quiet	onset 3.30 s	CANDLE OUT at 2.42 s
speech	fs341507	-30 dBFS	quiet	onset 1.87 s	CANDLE OUT at 2.28 s
speech	fs341507	-30 dBFS	quiet	onset 2.35 s	CANDLE OUT at 2.28 s
speech	fs341507	-30 dBFS	quiet	onset 2.75 s	CANDLE OUT at 2.28 s
speech	fs341507	-30 dBFS	quiet	onset 3.30 s	CANDLE OUT at 2.28 s
speech	fs341507	-30 dBFS	loud	onset 2.82 s
speech	fs341507	-30 dBFS	quiet+chain	onset 2.03 s	CANDLE OUT at 2.65 s
speech	fs341507	-30 dBFS	quiet+chain	onset 2.35 s	CANDLE OUT at 2.65 s
speech	fs341507	-30 dBFS	quiet+chain	onset 2.65 s	CANDLE OUT at 2.65 s
speech	fs341507	-30 dBFS	quiet+chain	onset 3.30 s	CANDLE OUT at 2.65 s
speech	fs341507	-30 dBFS	loud+chain	onset 2.77 s
speech	fs341507	-30 dBFS	loud+chain	onset 3.22 s
speech	fs411542	-42 dBFS	quiet	onset 1.60 s	CANDLE OUT at 2.18 s
speech	fs411542	-42 dBFS	quiet	onset 2.87 s	CANDLE OUT at 2.18 s
speech	fs411542	-42 dBFS	quiet	onset 4.10 s	CANDLE OUT at 2.18 s
speech	fs411542	-42 dBFS	quiet	onset 5.20 s	CANDLE OUT at 2.18 s
speech	fs411542	-42 dBFS	quiet	onset 5.78 s	CANDLE OUT at 2.18 s
speech	fs411542	-42 dBFS	quiet	onset 6.52 s	CANDLE OUT at 2.18 s
speech	fs411542	-42 dBFS	quiet	onset 9.05 s	CANDLE OUT at 2.18 s
speech	fs411542	-30 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet	onset 3.93 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet	onset 4.98 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet	onset 5.78 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet	onset 6.52 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet	onset 7.03 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet	onset 9.05 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	loud	onset 1.62 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	loud	onset 2.05 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	loud	onset 4.22 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	loud	onset 4.98 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	loud	onset 5.20 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	loud	onset 5.47 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	loud	onset 6.52 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	loud	onset 6.72 s	CANDLE OUT at 2.52 s
speech	fs411542	-30 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet+chain	onset 3.93 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet+chain	onset 4.75 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet+chain	onset 5.78 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet+chain	onset 6.52 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	quiet+chain	onset 7.03 s	CANDLE OUT at 1.90 s
speech	fs411542	-30 dBFS	loud+chain	onset 2.08 s
speech	fs411542	-30 dBFS	loud+chain	onset 3.23 s
speech	fs411542	-30 dBFS	loud+chain	onset 4.95 s
speech	fs411542	-30 dBFS	loud+chain	onset 5.50 s
speech	fs434596	-42 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.88 s
speech	fs434596	-42 dBFS	quiet	onset 2.43 s	CANDLE OUT at 1.88 s
speech	fs434596	-42 dBFS	quiet	onset 3.97 s	CANDLE OUT at 1.88 s
speech	fs434596	-42 dBFS	quiet	onset 5.18 s	CANDLE OUT at 1.88 s
speech	fs434596	-30 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet	onset 2.43 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet	onset 3.97 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet	onset 5.18 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	loud	onset 1.62 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 2.38 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 3.97 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 6.18 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 7.50 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 8.15 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 9.35 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 9.85 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 10.77 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 12.68 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	loud	onset 13.30 s	CANDLE OUT at 2.62 s
speech	fs434596	-30 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet+chain	onset 2.43 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet+chain	onset 3.98 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet+chain	onset 4.37 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet+chain	onset 5.47 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet+chain	onset 6.87 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	quiet+chain	onset 7.77 s	CANDLE OUT at 1.87 s
speech	fs434596	-30 dBFS	loud+chain	onset 1.62 s	CANDLE OUT at 3.03 s
speech	fs434596	-30 dBFS	loud+chain	onset 2.43 s	CANDLE OUT at 3.03 s
speech	fs434596	-30 dBFS	loud+chain	onset 2.75 s	CANDLE OUT at 3.03 s
speech	fs434596	-30 dBFS	loud+chain	onset 3.97 s	CANDLE OUT at 3.03 s
speech	fs434596	-30 dBFS	loud+chain	onset 4.37 s	CANDLE OUT at 3.03 s
speech	fs778245	-42 dBFS	quiet	onset 1.80 s	CANDLE OUT at 2.20 s
speech	fs778245	-42 dBFS	quiet	onset 1.98 s	CANDLE OUT at 2.20 s
speech	fs778245	-42 dBFS	quiet	onset 2.40 s	CANDLE OUT at 2.20 s
speech	fs778245	-42 dBFS	quiet	onset 2.92 s	CANDLE OUT at 2.20 s
speech	fs778245	-42 dBFS	quiet	onset 3.18 s	CANDLE OUT at 2.20 s
speech	fs778245	-30 dBFS	quiet	onset 1.80 s	CANDLE OUT at 2.13 s
speech	fs778245	-30 dBFS	quiet	onset 1.98 s	CANDLE OUT at 2.13 s
speech	fs778245	-30 dBFS	quiet	onset 2.40 s	CANDLE OUT at 2.13 s
speech	fs778245	-30 dBFS	quiet	onset 2.80 s	CANDLE OUT at 2.13 s
speech	fs778245	-30 dBFS	quiet	onset 3.18 s	CANDLE OUT at 2.13 s
speech	fs778245	-30 dBFS	loud	onset 1.68 s
speech	fs778245	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 1.93 s
speech	fs778245	-30 dBFS	quiet+chain	onset 1.98 s	CANDLE OUT at 1.93 s
speech	fs778245	-30 dBFS	quiet+chain	onset 2.40 s	CANDLE OUT at 1.93 s
speech	fs778245	-30 dBFS	quiet+chain	onset 3.18 s	CANDLE OUT at 1.93 s
speech	fs778245	-30 dBFS	loud+chain	onset 1.67 s	CANDLE OUT at 1.93 s
speech	fs778245	-30 dBFS	loud+chain	onset 2.40 s	CANDLE OUT at 1.93 s
speech	fs778245	-30 dBFS	loud+chain	onset 2.80 s	CANDLE OUT at 1.93 s
speech	fs778245	-30 dBFS	loud+chain	onset 3.18 s	CANDLE OUT at 1.93 s
speech	fs778247	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.15 s
speech	fs778247	-42 dBFS	quiet	onset 1.93 s	CANDLE OUT at 2.15 s
speech	fs778247	-42 dBFS	quiet	onset 2.33 s	CANDLE OUT at 2.15 s
speech	fs778247	-42 dBFS	quiet	onset 3.45 s	CANDLE OUT at 2.15 s
speech	fs778247	-30 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.95 s
speech	fs778247	-30 dBFS	quiet	onset 3.45 s	CANDLE OUT at 1.95 s
speech	fs778247	-30 dBFS	loud	onset 1.93 s	CANDLE OUT at 2.57 s
speech	fs778247	-30 dBFS	loud	onset 2.35 s	CANDLE OUT at 2.57 s
speech	fs778247	-30 dBFS	loud	onset 3.47 s	CANDLE OUT at 2.57 s
speech	fs778247	-30 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 1.93 s
speech	fs778247	-30 dBFS	quiet+chain	onset 3.18 s	CANDLE OUT at 1.93 s
speech	fs778247	-30 dBFS	quiet+chain	onset 3.45 s	CANDLE OUT at 1.93 s
speech	fs778247	-30 dBFS	loud+chain	onset 1.67 s	CANDLE OUT at 2.42 s
speech	fs778247	-30 dBFS	loud+chain	onset 1.93 s	CANDLE OUT at 2.42 s
speech	fs778247	-30 dBFS	loud+chain	onset 2.33 s	CANDLE OUT at 2.42 s
speech	fs778247	-30 dBFS	loud+chain	onset 3.47 s	CANDLE OUT at 2.42 s
speech	fs778251	-42 dBFS	quiet	onset 2.45 s	CANDLE OUT at 2.82 s
speech	fs778251	-42 dBFS	quiet	onset 3.05 s	CANDLE OUT at 2.82 s
speech	fs778251	-42 dBFS	quiet	onset 3.65 s	CANDLE OUT at 2.82 s
speech	fs778251	-42 dBFS	quiet	onset 4.23 s	CANDLE OUT at 2.82 s
speech	fs778251	-30 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.72 s
speech	fs778251	-30 dBFS	quiet	onset 3.03 s	CANDLE OUT at 2.72 s
speech	fs778251	-30 dBFS	quiet	onset 3.25 s	CANDLE OUT at 2.72 s
speech	fs778251	-30 dBFS	quiet	onset 3.60 s	CANDLE OUT at 2.72 s
speech	fs778251	-30 dBFS	quiet	onset 4.20 s	CANDLE OUT at 2.72 s
speech	fs778251	-30 dBFS	loud	onset 2.45 s	CANDLE OUT at 3.15 s
speech	fs778251	-30 dBFS	loud	onset 3.05 s	CANDLE OUT at 3.15 s
speech	fs778251	-30 dBFS	loud	onset 3.65 s	CANDLE OUT at 3.15 s
speech	fs778251	-30 dBFS	loud	onset 4.23 s	CANDLE OUT at 3.15 s
speech	fs778251	-30 dBFS	quiet+chain	onset 2.42 s	CANDLE OUT at 2.68 s
speech	fs778251	-30 dBFS	quiet+chain	onset 3.03 s	CANDLE OUT at 2.68 s
speech	fs778251	-30 dBFS	quiet+chain	onset 3.25 s	CANDLE OUT at 2.68 s
speech	fs778251	-30 dBFS	quiet+chain	onset 3.62 s	CANDLE OUT at 2.68 s
speech	fs778251	-30 dBFS	quiet+chain	onset 4.20 s	CANDLE OUT at 2.68 s
speech	fs778251	-30 dBFS	loud+chain	onset 2.53 s
speech	fs778251	-30 dBFS	loud+chain	onset 2.77 s
speech	fs778277	-42 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.53 s
speech	fs778277	-42 dBFS	quiet	onset 2.35 s	CANDLE OUT at 2.53 s
speech	fs778277	-42 dBFS	quiet	onset 3.12 s	CANDLE OUT at 2.53 s
speech	fs778277	-42 dBFS	quiet	onset 3.50 s	CANDLE OUT at 2.53 s
speech	fs778277	-42 dBFS	loud	onset 2.13 s	CANDLE OUT at 2.82 s
speech	fs778277	-42 dBFS	loud	onset 3.13 s	CANDLE OUT at 2.82 s
speech	fs778277	-42 dBFS	loud	onset 3.55 s	CANDLE OUT at 2.82 s
speech	fs778277	-30 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.43 s
speech	fs778277	-30 dBFS	quiet	onset 2.35 s	CANDLE OUT at 2.43 s
speech	fs778277	-30 dBFS	quiet	onset 3.12 s	CANDLE OUT at 2.43 s
speech	fs778277	-30 dBFS	quiet	onset 3.45 s	CANDLE OUT at 2.43 s
speech	fs778277	-30 dBFS	loud	onset 2.40 s
speech	fs778277	-30 dBFS	quiet+chain	onset 1.73 s	CANDLE OUT at 2.05 s
speech	fs778277	-30 dBFS	quiet+chain	onset 2.35 s	CANDLE OUT at 2.05 s
speech	fs778277	-30 dBFS	quiet+chain	onset 3.08 s	CANDLE OUT at 2.05 s
speech	fs778277	-30 dBFS	loud+chain	onset 1.68 s
speech	fs778277	-30 dBFS	loud+chain	onset 2.32 s
speech	fs778277	-30 dBFS	loud+chain	onset 3.55 s
speech	fs778279	-42 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.07 s
speech	fs778279	-42 dBFS	quiet	onset 1.97 s	CANDLE OUT at 2.07 s
speech	fs778279	-42 dBFS	quiet	onset 3.53 s	CANDLE OUT at 2.07 s
speech	fs778279	-42 dBFS	quiet	onset 3.72 s	CANDLE OUT at 2.07 s
speech	fs778279	-30 dBFS	quiet	onset 1.97 s	CANDLE OUT at 2.33 s
speech	fs778279	-30 dBFS	quiet	onset 2.52 s	CANDLE OUT at 2.33 s
speech	fs778279	-30 dBFS	quiet	onset 3.53 s	CANDLE OUT at 2.33 s
speech	fs778279	-30 dBFS	quiet	onset 3.72 s	CANDLE OUT at 2.33 s
speech	fs778279	-30 dBFS	loud	onset 2.17 s	CANDLE OUT at 2.90 s
speech	fs778279	-30 dBFS	loud	onset 2.67 s	CANDLE OUT at 2.90 s
speech	fs778279	-30 dBFS	quiet+chain	onset 2.52 s	CANDLE OUT at 2.80 s
speech	fs778279	-30 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.80 s
speech	fs778279	-30 dBFS	quiet+chain	onset 3.80 s	CANDLE OUT at 2.80 s
speech	fs778279	-30 dBFS	loud+chain	onset 1.97 s	CANDLE OUT at 2.57 s
speech	fs778279	-30 dBFS	loud+chain	onset 2.75 s	CANDLE OUT at 2.57 s
speech	fs852810	-42 dBFS	quiet	onset 1.93 s	CANDLE OUT at 6.68 s
speech	fs852810	-42 dBFS	quiet	onset 2.87 s	CANDLE OUT at 6.68 s
speech	fs852810	-42 dBFS	quiet	onset 6.40 s	CANDLE OUT at 6.68 s
speech	fs852810	-42 dBFS	quiet	onset 7.07 s	CANDLE OUT at 6.68 s
speech	fs852810	-42 dBFS	quiet	onset 7.50 s	CANDLE OUT at 6.68 s
speech	fs852810	-42 dBFS	quiet	onset 7.70 s	CANDLE OUT at 6.68 s
speech	fs852810	-30 dBFS	quiet	onset 1.93 s	CANDLE OUT at 3.08 s
speech	fs852810	-30 dBFS	quiet	onset 2.87 s	CANDLE OUT at 3.08 s
speech	fs852810	-30 dBFS	quiet	onset 5.55 s	CANDLE OUT at 3.08 s
speech	fs852810	-30 dBFS	quiet	onset 6.40 s	CANDLE OUT at 3.08 s
speech	fs852810	-30 dBFS	quiet	onset 7.48 s	CANDLE OUT at 3.08 s
speech	fs852810	-30 dBFS	quiet	onset 7.70 s	CANDLE OUT at 3.08 s
speech	fs852810	-30 dBFS	loud	onset 1.92 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 2.58 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 2.87 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 3.92 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 4.50 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 5.53 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 6.40 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 7.17 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	loud	onset 7.65 s	CANDLE OUT at 4.42 s
speech	fs852810	-30 dBFS	quiet+chain	onset 1.93 s	CANDLE OUT at 3.12 s
speech	fs852810	-30 dBFS	quiet+chain	onset 2.87 s	CANDLE OUT at 3.12 s
speech	fs852810	-30 dBFS	quiet+chain	onset 5.55 s	CANDLE OUT at 3.12 s
speech	fs852810	-30 dBFS	quiet+chain	onset 6.40 s	CANDLE OUT at 3.12 s
speech	fs852810	-30 dBFS	quiet+chain	onset 7.48 s	CANDLE OUT at 3.12 s
speech	fs852810	-30 dBFS	quiet+chain	onset 7.70 s	CANDLE OUT at 3.12 s
speech	fs852810	-30 dBFS	loud+chain	onset 6.15 s
speech	fs863803	-42 dBFS	quiet	onset 1.87 s	CANDLE OUT at 2.15 s
speech	fs863803	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.15 s
speech	fs863803	-42 dBFS	quiet	onset 3.27 s	CANDLE OUT at 2.15 s
speech	fs863803	-42 dBFS	quiet	onset 4.15 s	CANDLE OUT at 2.15 s
speech	fs863803	-42 dBFS	quiet	onset 5.05 s	CANDLE OUT at 2.15 s
speech	fs863803	-42 dBFS	quiet	onset 6.18 s	CANDLE OUT at 2.15 s
speech	fs863803	-42 dBFS	quiet	onset 6.77 s	CANDLE OUT at 2.15 s
speech	fs863803	-30 dBFS	quiet	onset 1.97 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	quiet	onset 2.70 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	quiet	onset 3.27 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	quiet	onset 3.80 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	quiet	onset 4.15 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	quiet	onset 5.05 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	quiet	onset 6.15 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	quiet	onset 6.77 s	CANDLE OUT at 2.25 s
speech	fs863803	-30 dBFS	loud	onset 1.78 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 2.10 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 2.53 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 2.77 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 3.17 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 3.50 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 3.98 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 4.30 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 4.97 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 5.43 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 6.25 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 6.77 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	loud	onset 7.08 s	CANDLE OUT at 2.90 s
speech	fs863803	-30 dBFS	quiet+chain	onset 1.77 s	CANDLE OUT at 2.05 s
speech	fs863803	-30 dBFS	quiet+chain	onset 2.68 s	CANDLE OUT at 2.05 s
speech	fs863803	-30 dBFS	quiet+chain	onset 3.42 s	CANDLE OUT at 2.05 s
speech	fs863803	-30 dBFS	quiet+chain	onset 4.15 s	CANDLE OUT at 2.05 s
speech	fs863803	-30 dBFS	quiet+chain	onset 5.05 s	CANDLE OUT at 2.05 s
speech	fs863803	-30 dBFS	quiet+chain	onset 6.17 s	CANDLE OUT at 2.05 s
speech	fs863803	-30 dBFS	quiet+chain	onset 6.77 s	CANDLE OUT at 2.05 s
speech	fs863803	-30 dBFS	loud+chain	onset 1.78 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 2.10 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 2.53 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 3.13 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 3.50 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 4.00 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 4.30 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 4.98 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 5.28 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 6.25 s	CANDLE OUT at 2.87 s
speech	fs863803	-30 dBFS	loud+chain	onset 6.77 s	CANDLE OUT at 2.87 s
speech	say-say3	-42 dBFS	quiet	onset 3.08 s	CANDLE OUT at 3.45 s
speech	say-say3	-42 dBFS	quiet	onset 4.08 s	CANDLE OUT at 3.45 s
speech	say-say3	-42 dBFS	quiet	onset 4.28 s	CANDLE OUT at 3.45 s
speech	say-say3	-42 dBFS	quiet	onset 5.70 s	CANDLE OUT at 3.45 s
speech	say-say3	-42 dBFS	quiet	onset 6.30 s	CANDLE OUT at 3.45 s
speech	say-say3	-42 dBFS	quiet	onset 6.95 s	CANDLE OUT at 3.45 s
speech	say-say3	-42 dBFS	quiet	onset 7.60 s	CANDLE OUT at 3.45 s
speech	say-say3	-42 dBFS	quiet	onset 9.98 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	quiet	onset 1.93 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 3.08 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 4.28 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 5.70 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 5.92 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 6.30 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 6.93 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 7.60 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 8.32 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	quiet	onset 9.98 s	CANDLE OUT at 2.25 s
speech	say-say3	-30 dBFS	loud	onset 4.70 s	CANDLE OUT at 7.57 s
speech	say-say3	-30 dBFS	loud	onset 6.02 s	CANDLE OUT at 7.57 s
speech	say-say3	-30 dBFS	loud	onset 6.32 s	CANDLE OUT at 7.57 s
speech	say-say3	-30 dBFS	loud	onset 6.90 s	CANDLE OUT at 7.57 s
speech	say-say3	-30 dBFS	quiet+chain	onset 1.93 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 2.22 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 3.07 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 4.28 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 4.80 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 5.70 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 6.30 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 7.02 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 7.65 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 8.32 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	quiet+chain	onset 9.98 s	CANDLE OUT at 2.23 s
speech	say-say3	-30 dBFS	loud+chain	onset 3.08 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 4.07 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 4.28 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 4.52 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 5.47 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 5.70 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 6.93 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 7.60 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 8.18 s	CANDLE OUT at 3.45 s
speech	say-say3	-30 dBFS	loud+chain	onset 9.98 s	CANDLE OUT at 3.45 s
speech	say-say4	-42 dBFS	quiet	onset 10.30 s
speech	say-say4	-30 dBFS	quiet	onset 4.67 s
speech	say-say4	-30 dBFS	quiet	onset 6.17 s
speech	say-say4	-30 dBFS	loud	onset 10.27 s
speech	say-say4	-30 dBFS	quiet+chain	onset 4.67 s
speech	say-say4	-30 dBFS	quiet+chain	onset 6.17 s
speech	say-say6	-42 dBFS	quiet	onset 2.02 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 2.77 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 3.57 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 5.10 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 5.28 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 7.18 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 9.22 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 10.20 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 11.15 s	CANDLE OUT at 3.83 s
speech	say-say6	-42 dBFS	quiet	onset 11.42 s	CANDLE OUT at 3.83 s
speech	say-say6	-30 dBFS	quiet	onset 2.02 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 2.60 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 3.57 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 5.10 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 7.20 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 9.27 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 10.20 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 11.13 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	quiet	onset 11.42 s	CANDLE OUT at 2.70 s
speech	say-say6	-30 dBFS	loud	onset 2.00 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 2.30 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 2.62 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 3.48 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 4.57 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 5.03 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 5.28 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 6.05 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 6.53 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 7.20 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 7.98 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 9.13 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 9.35 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 10.10 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	loud	onset 11.10 s	CANDLE OUT at 2.82 s
speech	say-say6	-30 dBFS	quiet+chain	onset 2.02 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 2.77 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 3.57 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 4.62 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 5.10 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 5.47 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 6.17 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 6.68 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 7.20 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 9.28 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 9.78 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 10.20 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 11.15 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	quiet+chain	onset 11.42 s	CANDLE OUT at 2.90 s
speech	say-say6	-30 dBFS	loud+chain	onset 2.02 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 2.62 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 3.68 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 4.57 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 5.10 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 5.28 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 6.58 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 6.78 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 7.18 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 7.98 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 9.33 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 10.20 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 11.07 s	CANDLE OUT at 3.32 s
speech	say-say6	-30 dBFS	loud+chain	onset 11.42 s	CANDLE OUT at 3.32 s
speech	say-say8	-42 dBFS	loud	onset 2.17 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 2.62 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 3.20 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 3.58 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 3.93 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 4.33 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 5.27 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 6.95 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 8.05 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 8.52 s	CANDLE OUT at 4.02 s
speech	say-say8	-42 dBFS	loud	onset 10.30 s	CANDLE OUT at 4.02 s
speech	say-say8	-30 dBFS	loud	onset 9.20 s
tap	fs222510	-30 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 2.28 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 3.12 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 4.12 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 5.75 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 6.88 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 8.92 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 9.58 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 10.33 s	CANDLE OUT at 2.03 s
tap	fs222510	-30 dBFS	quiet	onset 13.37 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 2.28 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 3.12 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 4.02 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 5.43 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 6.88 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 8.92 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 9.58 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 10.33 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	quiet	onset 13.33 s	CANDLE OUT at 2.03 s
tap	fs222510	-18 dBFS	loud	onset 11.73 s
tap	fs222510	-18 dBFS	quiet+chain	onset 1.62 s	CANDLE OUT at 1.90 s
tap	fs222510	-18 dBFS	quiet+chain	onset 3.97 s	CANDLE OUT at 1.90 s
tap	fs222510	-18 dBFS	quiet+chain	onset 5.43 s	CANDLE OUT at 1.90 s
tap	fs222510	-18 dBFS	quiet+chain	onset 6.88 s	CANDLE OUT at 1.90 s
tap	fs222510	-18 dBFS	quiet+chain	onset 8.65 s	CANDLE OUT at 1.90 s
tap	fs326728	-30 dBFS	quiet	onset 1.90 s	CANDLE OUT at 2.52 s
tap	fs326728	-30 dBFS	quiet	onset 2.33 s	CANDLE OUT at 2.52 s
tap	fs326728	-30 dBFS	quiet	onset 3.92 s	CANDLE OUT at 2.52 s
tap	fs326728	-30 dBFS	quiet	onset 5.03 s	CANDLE OUT at 2.52 s
tap	fs326728	-30 dBFS	quiet	onset 7.43 s	CANDLE OUT at 2.52 s
tap	fs326728	-30 dBFS	quiet	onset 11.30 s	CANDLE OUT at 2.52 s
tap	fs326728	-30 dBFS	quiet	onset 11.68 s	CANDLE OUT at 2.52 s
tap	fs326728	-30 dBFS	quiet	onset 12.80 s	CANDLE OUT at 2.52 s
tap	fs326728	-18 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.95 s
tap	fs326728	-18 dBFS	loud	onset 5.35 s
tap	fs326728	-18 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.98 s
tap	fs469297	-30 dBFS	quiet	onset 1.62 s	CANDLE OUT at 2.18 s
tap	fs469297	-18 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.88 s
tap	fs469297	-18 dBFS	loud	onset 6.35 s
tap	fs469297	-18 dBFS	loud	onset 8.18 s
tap	fs469297	-18 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.95 s
tap	fs486110	-30 dBFS	quiet	onset 3.12 s	CANDLE OUT at 4.27 s
tap	fs486110	-30 dBFS	quiet	onset 3.95 s	CANDLE OUT at 4.27 s
tap	fs486110	-30 dBFS	quiet	onset 5.48 s	CANDLE OUT at 4.27 s
tap	fs486110	-30 dBFS	quiet	onset 7.45 s	CANDLE OUT at 4.27 s
tap	fs486110	-30 dBFS	quiet	onset 8.70 s	CANDLE OUT at 4.27 s
tap	fs486110	-30 dBFS	quiet	onset 9.93 s	CANDLE OUT at 4.27 s
tap	fs486110	-30 dBFS	quiet	onset 11.98 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 3.08 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 3.92 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 5.48 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 6.38 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 6.77 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 7.37 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 8.68 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 9.80 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 11.92 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 12.35 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	quiet	onset 13.47 s	CANDLE OUT at 2.32 s
tap	fs486110	-18 dBFS	loud	onset 4.18 s	CANDLE OUT at 4.83 s
tap	fs486110	-18 dBFS	loud	onset 5.62 s	CANDLE OUT at 4.83 s
tap	fs486110	-18 dBFS	quiet+chain	onset 1.73 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 3.07 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 3.92 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 5.47 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 6.38 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 6.77 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 7.33 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 8.37 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 8.67 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 9.47 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 11.90 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 12.35 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 13.47 s	CANDLE OUT at 2.27 s
tap	fs486110	-18 dBFS	loud+chain	onset 3.98 s	CANDLE OUT at 4.47 s
tap	fs486110	-18 dBFS	loud+chain	onset 5.62 s	CANDLE OUT at 4.47 s
tap	fs486110	-18 dBFS	loud+chain	onset 13.50 s	CANDLE OUT at 4.47 s
tap	fs544371	-18 dBFS	quiet	onset 4.62 s
tap	fs544371	-18 dBFS	quiet+chain	onset 4.73 s
tap	fs687140	-30 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 3.22 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 4.87 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 5.45 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 5.93 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 7.77 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 9.02 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 9.90 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 11.20 s	CANDLE OUT at 2.02 s
tap	fs687140	-30 dBFS	quiet	onset 13.00 s	CANDLE OUT at 2.02 s
tap	fs687140	-18 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet	onset 3.22 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet	onset 5.93 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet	onset 7.33 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet	onset 7.78 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet	onset 12.82 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	loud	onset 2.00 s
tap	fs687140	-18 dBFS	loud	onset 3.28 s
tap	fs687140	-18 dBFS	loud	onset 9.02 s
tap	fs687140	-18 dBFS	loud	onset 11.20 s
tap	fs687140	-18 dBFS	loud	onset 13.00 s
tap	fs687140	-18 dBFS	quiet+chain	onset 1.63 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet+chain	onset 3.22 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet+chain	onset 5.93 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet+chain	onset 7.93 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet+chain	onset 9.63 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet+chain	onset 10.10 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	quiet+chain	onset 13.00 s	CANDLE OUT at 1.90 s
tap	fs687140	-18 dBFS	loud+chain	onset 1.72 s	CANDLE OUT at 2.17 s
tap	fs687140	-18 dBFS	loud+chain	onset 3.25 s	CANDLE OUT at 2.17 s
tap	fs687140	-18 dBFS	loud+chain	onset 5.45 s	CANDLE OUT at 2.17 s
tap	fs687140	-18 dBFS	loud+chain	onset 5.93 s	CANDLE OUT at 2.17 s
tap	fs687140	-18 dBFS	loud+chain	onset 9.02 s	CANDLE OUT at 2.17 s
tap	fs687140	-18 dBFS	loud+chain	onset 11.20 s	CANDLE OUT at 2.17 s
tap	fs687140	-18 dBFS	loud+chain	onset 13.00 s	CANDLE OUT at 2.17 s
tap	fs704862	-30 dBFS	quiet	onset 1.62 s	CANDLE OUT at 2.35 s
tap	fs704862	-30 dBFS	quiet	onset 6.08 s	CANDLE OUT at 2.35 s
tap	fs704862	-30 dBFS	quiet	onset 8.50 s	CANDLE OUT at 2.35 s
tap	fs704862	-30 dBFS	quiet	onset 9.35 s	CANDLE OUT at 2.35 s
tap	fs704862	-30 dBFS	quiet	onset 11.12 s	CANDLE OUT at 2.35 s
tap	fs704862	-30 dBFS	quiet	onset 12.00 s	CANDLE OUT at 2.35 s
tap	fs704862	-18 dBFS	quiet	onset 1.60 s	CANDLE OUT at 2.18 s
tap	fs704862	-18 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.95 s
tap	fs741035	-30 dBFS	quiet	onset 1.90 s	CANDLE OUT at 2.28 s
tap	fs741035	-18 dBFS	quiet	onset 1.90 s	CANDLE OUT at 2.28 s
tap	fs741035	-18 dBFS	quiet+chain	onset 1.72 s	CANDLE OUT at 2.03 s
vowel	cw2n0fnS-vowel-a	-42 dBFS	loud	onset 1.73 s
vowel	cw2n0fnS-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cw2n0fnS-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cw2n0fnS-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cw2n0fnS-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cw2n0fnS-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.37 s
vowel	cw4e9u1T-vowel-a	-42 dBFS	loud	onset 1.73 s
vowel	cw4e9u1T-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cw4e9u1T-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cw4e9u1T-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cw4e9u1T-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cw4e9u1T-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.37 s
vowel	cwC5eIss-vowel-a	-42 dBFS	loud	onset 1.73 s
vowel	cwC5eIss-vowel-a	-30 dBFS	loud	onset 1.73 s
vowel	cwC5eIss-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwC5eIss-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwC5eIss-vowel-a	-30 dBFS	loud+chain	onset 2.13 s
vowel	cwC5eIss-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwC5eIss-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwC5eIss-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.38 s
vowel	cwLYJToD-vowel-a	-30 dBFS	loud	onset 1.83 s
vowel	cwLYJToD-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwLYJToD-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwLYJToD-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwLYJToD-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.38 s
vowel	cwNy6G59-vowel-a	-42 dBFS	loud	onset 1.73 s
vowel	cwNy6G59-vowel-o	-42 dBFS	loud	onset 1.70 s
vowel	cwNy6G59-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwNy6G59-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwNy6G59-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.42 s
vowel	cwOTSzQ3-vowel-a	-42 dBFS	loud	onset 1.73 s
vowel	cwOTSzQ3-vowel-a	-30 dBFS	quiet+chain	onset 1.90 s
vowel	cwOTSzQ3-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwOTSzQ3-vowel-a	0 dBFS	quiet	onset 1.92 s
vowel	cwOTSzQ3-vowel-o	-42 dBFS	loud	onset 1.72 s
vowel	cwOTSzQ3-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwOTSzQ3-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwOTSzQ3-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.37 s
vowel	cwQ2rqPf-vowel-a	-30 dBFS	quiet+chain	onset 1.90 s
vowel	cwQ2rqPf-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwQ2rqPf-vowel-a	0 dBFS	quiet	onset 1.92 s
vowel	cwQ2rqPf-vowel-o	-42 dBFS	loud	onset 1.78 s
vowel	cwQ2rqPf-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwQ2rqPf-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwQ2rqPf-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.37 s
vowel	cwRUG3ss-vowel-a	-30 dBFS	loud	onset 1.77 s
vowel	cwRUG3ss-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwRUG3ss-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwRUG3ss-vowel-o	-42 dBFS	loud	onset 1.70 s
vowel	cwRUG3ss-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwRUG3ss-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwRUG3ss-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.35 s
vowel	cwYjbEAE-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwYjbEAE-vowel-a	-30 dBFS	loud+chain	onset 1.75 s
vowel	cwYjbEAE-vowel-o	-42 dBFS	loud	onset 1.75 s
vowel	cwYjbEAE-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwYjbEAE-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwYjbEAE-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.33 s
vowel	cwlF4uHV-vowel-a	-42 dBFS	quiet	onset 1.83 s
vowel	cwlF4uHV-vowel-a	-30 dBFS	loud	onset 1.83 s
vowel	cwlF4uHV-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwlF4uHV-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwlF4uHV-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwlF4uHV-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwlF4uHV-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.37 s
vowel	cwnE9m0J-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwnE9m0J-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwnE9m0J-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwnE9m0J-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.33 s
vowel	cwqhYsqv-vowel-a	-42 dBFS	quiet	onset 1.83 s
vowel	cwqhYsqv-vowel-a	-30 dBFS	loud	onset 1.82 s
vowel	cwqhYsqv-vowel-a	-30 dBFS	loud	onset 2.82 s
vowel	cwqhYsqv-vowel-a	-30 dBFS	loud	onset 3.17 s
vowel	cwqhYsqv-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwqhYsqv-vowel-a	0 dBFS	quiet	onset 1.92 s
vowel	cwqhYsqv-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwqhYsqv-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwqhYsqv-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.33 s
vowel	cwrB5oGt-vowel-a	-42 dBFS	quiet	onset 1.83 s
vowel	cwrB5oGt-vowel-a	-42 dBFS	loud	onset 1.73 s
vowel	cwrB5oGt-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwrB5oGt-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwrB5oGt-vowel-a	0 dBFS	quiet	onset 1.92 s
vowel	cwrB5oGt-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwrB5oGt-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwrB5oGt-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.37 s
vowel	cwzga52a-vowel-a	-42 dBFS	loud	onset 1.72 s
vowel	cwzga52a-vowel-a	-30 dBFS	loud	onset 1.73 s
vowel	cwzga52a-vowel-a	-30 dBFS	quiet+chain	onset 1.80 s
vowel	cwzga52a-vowel-a	-30 dBFS	loud+chain	onset 1.72 s
vowel	cwzga52a-vowel-a	0 dBFS	quiet	onset 1.92 s
vowel	cwzga52a-vowel-o	-42 dBFS	loud	onset 1.72 s
vowel	cwzga52a-vowel-o	-30 dBFS	quiet	onset 1.83 s
vowel	cwzga52a-vowel-o	-30 dBFS	quiet+chain	onset 1.83 s
vowel	cwzga52a-vowel-o	-30 dBFS	loud+chain	onset 1.83 s
vowel	cwzga52a-vowel-o	0 dBFS	quiet	onset 1.83 s	CANDLE OUT at 2.40 s
whisper	fs193812	-50 dBFS	quiet	onset 4.73 s
whisper	fs193812	-38 dBFS	quiet	onset 2.28 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 4.12 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 4.55 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 5.23 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 6.18 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 6.77 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 7.22 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 7.78 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 8.30 s	CANDLE OUT at 4.55 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 2.28 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 4.12 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 4.55 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 5.23 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 6.18 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 6.77 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 7.22 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 7.78 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 8.30 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 9.23 s	CANDLE OUT at 4.50 s
whisper	fs193812	-38 dBFS	loud+chain	onset 1.62 s
whisper	fs446580	-50 dBFS	quiet	onset 2.47 s	CANDLE OUT at 3.52 s
whisper	fs446580	-50 dBFS	quiet	onset 2.97 s	CANDLE OUT at 3.52 s
whisper	fs446580	-50 dBFS	quiet	onset 3.38 s	CANDLE OUT at 3.52 s
whisper	fs446580	-38 dBFS	quiet	onset 1.60 s	CANDLE OUT at 2.25 s
whisper	fs446580	-38 dBFS	quiet	onset 2.97 s	CANDLE OUT at 2.25 s
whisper	fs446580	-38 dBFS	quiet+chain	onset 1.62 s	CANDLE OUT at 2.33 s
whisper	fs446580	-38 dBFS	quiet+chain	onset 2.98 s	CANDLE OUT at 2.33 s
whisper	fs446580	-38 dBFS	loud+chain	onset 2.72 s
whisper	fs446580	-38 dBFS	loud+chain	onset 4.12 s
whisper	fs53240	-50 dBFS	quiet	onset 2.52 s
whisper	fs53240	-50 dBFS	quiet	onset 5.37 s
whisper	fs53240	-50 dBFS	quiet	onset 9.27 s
whisper	fs53240	-38 dBFS	quiet	onset 1.62 s	CANDLE OUT at 2.50 s
whisper	fs53240	-38 dBFS	quiet	onset 2.27 s	CANDLE OUT at 2.50 s
whisper	fs53240	-38 dBFS	quiet	onset 2.58 s	CANDLE OUT at 2.50 s
whisper	fs53240	-38 dBFS	quiet	onset 6.75 s	CANDLE OUT at 2.50 s
whisper	fs53240	-38 dBFS	loud	onset 5.37 s
whisper	fs53240	-38 dBFS	loud	onset 9.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 2.03 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 2.27 s	CANDLE OUT at 2.03 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 2.58 s	CANDLE OUT at 2.03 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 6.75 s	CANDLE OUT at 2.03 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 10.80 s	CANDLE OUT at 2.03 s
whisper	fs53240	-38 dBFS	loud+chain	onset 5.37 s
whisper	fs53240	-38 dBFS	loud+chain	onset 9.25 s
whisper	fs811272	-50 dBFS	quiet	onset 1.62 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 1.98 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 2.50 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 4.40 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 8.37 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 9.47 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 10.40 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 11.37 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 11.75 s	CANDLE OUT at 2.48 s
whisper	fs811272	-50 dBFS	quiet	onset 12.03 s	CANDLE OUT at 2.48 s
whisper	fs811272	-38 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 1.98 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 4.40 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 7.90 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 8.23 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 9.40 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 10.25 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 10.77 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 13.00 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet	onset 13.50 s	CANDLE OUT at 1.97 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 1.98 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 4.40 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 6.20 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 7.90 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 8.23 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 9.40 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 10.27 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 10.77 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 13.00 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 13.30 s	CANDLE OUT at 1.93 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 13.50 s	CANDLE OUT at 1.93 s
whisper	fs832742	-38 dBFS	quiet+chain	onset 2.23 s
whisper	fs832743	-38 dBFS	quiet	onset 1.87 s
whisper	fs832743	-38 dBFS	quiet+chain	onset 1.68 s	CANDLE OUT at 2.35 s
whisper	fs832743	-38 dBFS	quiet+chain	onset 1.93 s	CANDLE OUT at 2.35 s
whisper	fs838061	-50 dBFS	quiet	onset 7.25 s	CANDLE OUT at 7.70 s
whisper	fs838061	-38 dBFS	quiet	onset 2.43 s	CANDLE OUT at 7.75 s
whisper	fs838061	-38 dBFS	quiet	onset 7.25 s	CANDLE OUT at 7.75 s
whisper	fs838061	-38 dBFS	quiet+chain	onset 2.12 s	CANDLE OUT at 2.52 s
whisper	fs838061	-38 dBFS	quiet+chain	onset 2.35 s	CANDLE OUT at 2.52 s
whisper	fs838061	-38 dBFS	quiet+chain	onset 3.90 s	CANDLE OUT at 2.52 s
whisper	fs838061	-38 dBFS	quiet+chain	onset 7.23 s	CANDLE OUT at 2.52 s
whisper	fs93937	-50 dBFS	quiet	onset 1.77 s	CANDLE OUT at 2.60 s
whisper	fs93937	-50 dBFS	quiet	onset 3.45 s	CANDLE OUT at 2.60 s
whisper	fs93937	-38 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.93 s
whisper	fs93937	-38 dBFS	loud	onset 1.78 s
whisper	fs93937	-38 dBFS	loud	onset 3.45 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 1.95 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 2.60 s	CANDLE OUT at 1.95 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 3.00 s	CANDLE OUT at 1.95 s
wind	fs152980	-40 dBFS	quiet	onset 1.77 s	CANDLE OUT at 2.15 s
wind	fs152980	-40 dBFS	quiet	onset 2.32 s	CANDLE OUT at 2.15 s
wind	fs152980	-40 dBFS	quiet	onset 6.27 s	CANDLE OUT at 2.15 s
wind	fs152980	-28 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.00 s
wind	fs152980	-28 dBFS	loud	onset 3.65 s
wind	fs152980	-28 dBFS	quiet+chain	onset 1.77 s	CANDLE OUT at 2.10 s
wind	fs152980	-28 dBFS	quiet+chain	onset 7.35 s	CANDLE OUT at 2.10 s
wind	fs152980	-28 dBFS	quiet+chain	onset 8.08 s	CANDLE OUT at 2.10 s
wind	fs170439	-40 dBFS	quiet	onset 1.63 s	CANDLE OUT at 1.97 s
wind	fs170439	-28 dBFS	quiet	onset 1.63 s	CANDLE OUT at 1.90 s
wind	fs170439	-28 dBFS	loud	onset 1.63 s	CANDLE OUT at 1.98 s
wind	fs170439	-28 dBFS	quiet+chain	onset 1.63 s	CANDLE OUT at 1.90 s
wind	fs170439	-28 dBFS	loud+chain	onset 1.63 s	CANDLE OUT at 1.95 s
wind	fs17339	-40 dBFS	quiet	onset 1.67 s	CANDLE OUT at 1.98 s
wind	fs17339	-28 dBFS	quiet	onset 1.63 s	CANDLE OUT at 1.90 s
wind	fs17339	-28 dBFS	loud	onset 1.73 s	CANDLE OUT at 2.18 s
wind	fs17339	-28 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 1.97 s
wind	fs17339	-28 dBFS	loud+chain	onset 1.72 s	CANDLE OUT at 2.23 s
wind	fs259648	-40 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.88 s
wind	fs259648	-28 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
wind	fs259648	-28 dBFS	loud	onset 1.60 s	CANDLE OUT at 2.00 s
wind	fs259648	-28 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
wind	fs259648	-28 dBFS	loud+chain	onset 1.60 s	CANDLE OUT at 1.90 s
wind	fs382591	-40 dBFS	quiet	onset 1.62 s	CANDLE OUT at 1.90 s
wind	fs382591	-40 dBFS	loud	onset 1.77 s
wind	fs382591	-40 dBFS	loud	onset 2.07 s
wind	fs382591	-28 dBFS	quiet	onset 1.62 s	CANDLE OUT at 1.90 s
wind	fs382591	-28 dBFS	loud	onset 1.80 s
wind	fs382591	-28 dBFS	loud	onset 2.72 s
wind	fs382591	-28 dBFS	loud	onset 3.17 s
wind	fs382591	-28 dBFS	loud	onset 3.70 s
wind	fs382591	-28 dBFS	quiet+chain	onset 1.62 s	CANDLE OUT at 1.88 s
wind	fs382591	-28 dBFS	loud+chain	onset 1.70 s	CANDLE OUT at 2.25 s
wind	fs554273	-40 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
wind	fs554273	-28 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
wind	fs554273	-28 dBFS	loud	onset 1.70 s	CANDLE OUT at 2.35 s
wind	fs554273	-28 dBFS	loud	onset 2.52 s	CANDLE OUT at 2.35 s
wind	fs554273	-28 dBFS	loud	onset 3.88 s	CANDLE OUT at 2.35 s
wind	fs554273	-28 dBFS	loud	onset 5.05 s	CANDLE OUT at 2.35 s
wind	fs554273	-28 dBFS	quiet+chain	onset 1.62 s	CANDLE OUT at 1.88 s
wind	fs554273	-28 dBFS	quiet+chain	onset 2.52 s	CANDLE OUT at 1.88 s
wind	fs554273	-28 dBFS	loud+chain	onset 1.62 s	CANDLE OUT at 2.12 s
wind	fs554273	-28 dBFS	loud+chain	onset 2.52 s	CANDLE OUT at 2.12 s
wind	fs554273	-28 dBFS	loud+chain	onset 3.88 s	CANDLE OUT at 2.12 s
wind	fs554273	-28 dBFS	loud+chain	onset 5.05 s	CANDLE OUT at 2.12 s
wind	fs718030	-40 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.88 s
wind	fs718030	-40 dBFS	loud	onset 1.62 s	CANDLE OUT at 2.25 s
wind	fs718030	-28 dBFS	quiet	onset 1.60 s	CANDLE OUT at 1.87 s
wind	fs718030	-28 dBFS	loud	onset 1.62 s	CANDLE OUT at 1.98 s
wind	fs718030	-28 dBFS	quiet+chain	onset 1.60 s	CANDLE OUT at 1.87 s
wind	fs718030	-28 dBFS	loud+chain	onset 1.62 s	CANDLE OUT at 2.32 s
wind	fs718030	-28 dBFS	loud+chain	onset 6.80 s	CANDLE OUT at 2.32 s
wind	fs718030	-28 dBFS	loud+chain	onset 8.37 s	CANDLE OUT at 2.32 s
wind	fs721326	-40 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.00 s
wind	fs721326	-28 dBFS	quiet	onset 1.65 s	CANDLE OUT at 1.92 s
wind	fs721326	-28 dBFS	loud	onset 2.05 s	CANDLE OUT at 3.92 s
wind	fs721326	-28 dBFS	loud	onset 3.00 s	CANDLE OUT at 3.92 s
wind	fs721326	-28 dBFS	loud	onset 3.28 s	CANDLE OUT at 3.92 s
wind	fs721326	-28 dBFS	loud	onset 3.70 s	CANDLE OUT at 3.92 s
wind	fs721326	-28 dBFS	loud	onset 8.25 s	CANDLE OUT at 3.92 s
wind	fs721326	-28 dBFS	quiet+chain	onset 1.65 s	CANDLE OUT at 1.93 s
wind	fs721326	-28 dBFS	loud+chain	onset 1.85 s	CANDLE OUT at 2.45 s
wind	fs721326	-28 dBFS	loud+chain	onset 3.22 s	CANDLE OUT at 2.45 s
wind	fs721326	-28 dBFS	loud+chain	onset 4.97 s	CANDLE OUT at 2.45 s
wind	fs721326	-28 dBFS	loud+chain	onset 7.45 s	CANDLE OUT at 2.45 s
wind	fs721326	-28 dBFS	loud+chain	onset 8.18 s	CANDLE OUT at 2.45 s
```