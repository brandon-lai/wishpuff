Split: tune. Scenes: 1398.

| rule | pre-registered | measured | verdict |
|---|---|---|---|
| B1a | Close blows, strong (-16 dBFS), quiet room: detected and candle-capable >= 90% | 9/11 = 82% | FAIL |
| B1b | Close blows, strong, loud room (-46 dBFS restaurant): >= 85% | 8/11 = 73% | FAIL |
| B2 | Close blows, softer or farther (-28 dBFS), quiet room: >= 75% | 8/11 = 73% | FAIL |
| B3 | Onset latency at -16 quiet: median <= 250 ms and p90 <= 500 ms | median 120 ms, p90 2227 ms | FAIL |
| B4 | Phone-like chain (HPF, compressor, AGC), strong blows, both rooms: >= 80% | 14/22 = 64% | FAIL |
| R1 | Same strong blow detected over both quiet and loud rooms: >= 85% of clips | 8/11 = 73% | FAIL |
| S1a | Strength non-decreasing with gain (-40/-28/-16, 0.02 slack) for >= 90% of blow clips | 9/9 = 100% | PASS |
| S1b | Soft and strong land in different ranges: median peak wind at -16 >= 0.6, at -40 <= 0.4, gap >= 0.3 | -16: 0.92, -40: 0.20 | PASS |
| S2 | Real soft/strong pairs (Coswara shallow vs deep exhale, own device, native level): deep >= shallow in >= 70% of pairs where either triggers | 0/14 = 0% | FAIL |
| F-speech | speech: zero false breaths that put out a candle | 0 of 280 scenes (9 with any onset) | PASS |
| F-vowel | vowel: zero false breaths that put out a candle | 0 of 196 scenes (0 with any onset) | PASS |
| F-singing | singing: zero false breaths that put out a candle | 0 of 36 scenes (1 with any onset) | PASS |
| F-whisper | whisper: zero false breaths that put out a candle | 8 of 48 scenes (20 with any onset) | FAIL |
| F-cough | cough: zero false breaths that put out a candle | 2 of 128 scenes (7 with any onset) | FAIL |
| F-tap | tap: zero false breaths that put out a candle | 9 of 48 scenes (22 with any onset) | FAIL |
| F-music | music: zero false breaths that put out a candle | 3 of 24 scenes (3 with any onset) | FAIL |

| category | level | bed | chain | scenes | any onset | candle out | median peak wind |
|---|---|---|---|---|---|---|---|
| blow_close | -16 | quiet |  | 11 | 9 | 9 | 0.92 |
| blow_close | -16 | loud |  | 11 | 8 | 8 | 0.88 |
| blow_close | -28 | quiet |  | 11 | 9 | 8 | 0.59 |
| blow_close | -28 | loud |  | 11 | 9 | 6 | 0.56 |
| blow_close | -40 | quiet |  | 11 | 8 | 3 | 0.20 |
| blow_close | -40 | loud |  | 11 | 1 | 1 | 0.00 |
| blow_close | -16 | quiet | phone | 11 | 8 | 8 | 0.99 |
| blow_close | -16 | loud | phone | 11 | 8 | 6 | 0.62 |
| blow_close | -28 | quiet | phone | 11 | 8 | 8 | 0.88 |
| blow_close | -28 | loud | phone | 11 | 6 | 3 | 0.06 |
| blow_far | -16 | quiet |  | 4 | 3 | 1 | 0.39 |
| blow_far | -16 | loud |  | 4 | 2 | 1 | 0.00 |
| blow_far | -28 | quiet |  | 4 | 2 | 1 | 0.00 |
| blow_far | -28 | loud |  | 4 | 1 | 1 | 0.00 |
| blow_far | -40 | quiet |  | 4 | 2 | 0 | 0.00 |
| blow_far | -40 | loud |  | 4 | 0 | 0 | 0.00 |
| blow_far | -16 | quiet | phone | 4 | 3 | 1 | 0.03 |
| blow_far | -16 | loud | phone | 4 | 1 | 1 | 0.00 |
| blow_far | -28 | quiet | phone | 4 | 3 | 1 | 0.00 |
| blow_far | -28 | loud | phone | 4 | 1 | 1 | 0.00 |
| breath_deep | -16 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -28 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -40 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_deep | -40 | loud |  | 14 | 1 | 0 | 0.00 |
| breath_deep | -16 | quiet | phone | 14 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud | phone | 14 | 1 | 0 | 0.00 |
| breath_deep | -28 | quiet | phone | 14 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud | phone | 14 | 0 | 0 | 0.00 |
| breath_deep | 0 | quiet |  | 14 | 0 | 0 | 0.00 |
| breath_shallow | -16 | quiet |  | 14 | 14 | 0 | 0.41 |
| breath_shallow | -16 | loud |  | 14 | 14 | 6 | 0.32 |
| breath_shallow | -28 | quiet |  | 14 | 14 | 0 | 0.18 |
| breath_shallow | -28 | loud |  | 14 | 7 | 0 | 0.00 |
| breath_shallow | -40 | quiet |  | 14 | 14 | 0 | 0.05 |
| breath_shallow | -40 | loud |  | 14 | 2 | 0 | 0.00 |
| breath_shallow | -16 | quiet | phone | 14 | 14 | 14 | 0.45 |
| breath_shallow | -16 | loud | phone | 14 | 14 | 7 | 0.22 |
| breath_shallow | -28 | quiet | phone | 14 | 14 | 14 | 0.45 |
| breath_shallow | -28 | loud | phone | 14 | 5 | 1 | 0.00 |
| breath_shallow | 0 | quiet |  | 14 | 14 | 0 | 0.04 |
| cough | -34 | quiet |  | 19 | 2 | 0 | 0.00 |
| cough | -34 | loud |  | 19 | 0 | 0 | 0.00 |
| cough | -22 | quiet |  | 19 | 2 | 1 | 0.00 |
| cough | -22 | loud |  | 19 | 1 | 0 | 0.00 |
| cough | -22 | quiet | phone | 19 | 2 | 1 | 0.00 |
| cough | -22 | loud | phone | 19 | 0 | 0 | 0.00 |
| cough | 0 | quiet |  | 14 | 0 | 0 | 0.00 |
| fan | -50 | quiet |  | 9 | 6 | 6 | 0.08 |
| fan | -50 | loud |  | 9 | 0 | 0 | 0.00 |
| fan | -38 | quiet |  | 9 | 8 | 7 | 0.31 |
| fan | -38 | loud |  | 9 | 3 | 3 | 0.00 |
| fan | -38 | quiet | phone | 9 | 7 | 6 | 0.81 |
| fan | -38 | loud | phone | 9 | 2 | 2 | 0.00 |
| laugh | -36 | quiet |  | 5 | 1 | 1 | 0.00 |
| laugh | -36 | loud |  | 5 | 1 | 0 | 0.00 |
| laugh | -24 | quiet |  | 5 | 1 | 1 | 0.00 |
| laugh | -24 | loud |  | 5 | 1 | 1 | 0.00 |
| laugh | -24 | quiet | phone | 5 | 3 | 1 | 0.49 |
| laugh | -24 | loud | phone | 5 | 1 | 1 | 0.00 |
| music | -44 | quiet |  | 4 | 1 | 1 | 0.00 |
| music | -44 | loud |  | 4 | 0 | 0 | 0.00 |
| music | -32 | quiet |  | 4 | 1 | 1 | 0.00 |
| music | -32 | loud |  | 4 | 0 | 0 | 0.00 |
| music | -32 | quiet | phone | 4 | 1 | 1 | 0.00 |
| music | -32 | loud | phone | 4 | 0 | 0 | 0.00 |
| shh | -40 | quiet |  | 8 | 3 | 1 | 0.00 |
| shh | -40 | loud |  | 8 | 0 | 0 | 0.00 |
| shh | -28 | quiet |  | 8 | 3 | 2 | 0.00 |
| shh | -28 | loud |  | 8 | 2 | 0 | 0.00 |
| shh | -28 | quiet | phone | 8 | 2 | 2 | 0.00 |
| shh | -28 | loud | phone | 8 | 0 | 0 | 0.00 |
| singing | -42 | quiet |  | 6 | 0 | 0 | 0.00 |
| singing | -42 | loud |  | 6 | 0 | 0 | 0.00 |
| singing | -30 | quiet |  | 6 | 1 | 0 | 0.00 |
| singing | -30 | loud |  | 6 | 0 | 0 | 0.00 |
| singing | -30 | quiet | phone | 6 | 0 | 0 | 0.00 |
| singing | -30 | loud | phone | 6 | 0 | 0 | 0.00 |
| speech | -42 | quiet |  | 42 | 3 | 0 | 0.00 |
| speech | -42 | loud |  | 42 | 0 | 0 | 0.00 |
| speech | -30 | quiet |  | 42 | 4 | 0 | 0.00 |
| speech | -30 | loud |  | 42 | 0 | 0 | 0.00 |
| speech | -30 | quiet | phone | 42 | 2 | 0 | 0.00 |
| speech | -30 | loud | phone | 42 | 0 | 0 | 0.00 |
| speech | 0 | quiet |  | 28 | 0 | 0 | 0.00 |
| tap | -30 | quiet |  | 8 | 5 | 0 | 0.08 |
| tap | -30 | loud |  | 8 | 0 | 0 | 0.00 |
| tap | -18 | quiet |  | 8 | 7 | 4 | 0.45 |
| tap | -18 | loud |  | 8 | 2 | 0 | 0.00 |
| tap | -18 | quiet | phone | 8 | 6 | 5 | 0.52 |
| tap | -18 | loud | phone | 8 | 2 | 0 | 0.00 |
| vowel | -42 | quiet |  | 28 | 0 | 0 | 0.00 |
| vowel | -42 | loud |  | 28 | 0 | 0 | 0.00 |
| vowel | -30 | quiet |  | 28 | 0 | 0 | 0.00 |
| vowel | -30 | loud |  | 28 | 0 | 0 | 0.00 |
| vowel | -30 | quiet | phone | 28 | 0 | 0 | 0.00 |
| vowel | -30 | loud | phone | 28 | 0 | 0 | 0.00 |
| vowel | 0 | quiet |  | 28 | 0 | 0 | 0.00 |
| whisper | -50 | quiet |  | 8 | 4 | 0 | 0.00 |
| whisper | -50 | loud |  | 8 | 0 | 0 | 0.00 |
| whisper | -38 | quiet |  | 8 | 7 | 3 | 0.07 |
| whisper | -38 | loud |  | 8 | 2 | 0 | 0.00 |
| whisper | -38 | quiet | phone | 8 | 6 | 5 | 0.25 |
| whisper | -38 | loud | phone | 8 | 1 | 0 | 0.00 |
| wind | -40 | quiet |  | 8 | 7 | 6 | 0.19 |
| wind | -40 | loud |  | 8 | 1 | 1 | 0.00 |
| wind | -28 | quiet |  | 8 | 7 | 7 | 0.55 |
| wind | -28 | loud |  | 8 | 4 | 4 | 0.00 |
| wind | -28 | quiet | phone | 8 | 6 | 6 | 0.83 |
| wind | -28 | loud | phone | 8 | 4 | 4 | 0.00 |

Every onset on a non-blow clip (category, clip, level, room, time):
```
cough	fs210010	-34 dBFS	quiet	onset 1.72 s
cough	fs210010	-22 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.52 s
cough	fs210010	-22 dBFS	quiet+chain	onset 1.73 s	CANDLE OUT at 2.12 s
cough	fs650914	-34 dBFS	quiet	onset 4.83 s
cough	fs650914	-22 dBFS	quiet	onset 4.83 s
cough	fs650914	-22 dBFS	loud	onset 4.83 s
cough	fs650914	-22 dBFS	quiet+chain	onset 4.83 s
fan	fs170870	-50 dBFS	quiet	onset 1.65 s	CANDLE OUT at 4.83 s
fan	fs170870	-38 dBFS	quiet	onset 1.65 s	CANDLE OUT at 2.80 s
fan	fs170870	-38 dBFS	loud	onset 1.92 s	CANDLE OUT at 2.95 s
fan	fs170870	-38 dBFS	loud	onset 2.73 s	CANDLE OUT at 2.95 s
fan	fs170870	-38 dBFS	loud	onset 3.50 s	CANDLE OUT at 2.95 s
fan	fs170870	-38 dBFS	loud	onset 4.23 s	CANDLE OUT at 2.95 s
fan	fs170870	-38 dBFS	loud	onset 6.12 s	CANDLE OUT at 2.95 s
fan	fs170870	-38 dBFS	loud	onset 9.00 s	CANDLE OUT at 2.95 s
fan	fs170870	-38 dBFS	quiet+chain	onset 1.67 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 1.67 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 4.00 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 4.58 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 8.40 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 9.85 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 10.33 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 10.95 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 11.27 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 12.68 s	CANDLE OUT at 2.20 s
fan	fs170870	-38 dBFS	loud+chain	onset 13.13 s	CANDLE OUT at 2.20 s
fan	fs198436	-38 dBFS	quiet	onset 1.83 s
fan	fs198436	-38 dBFS	quiet	onset 3.45 s
fan	fs198436	-38 dBFS	quiet	onset 3.92 s
fan	fs198436	-38 dBFS	quiet	onset 5.42 s
fan	fs198436	-38 dBFS	quiet	onset 6.78 s
fan	fs198436	-38 dBFS	quiet	onset 8.07 s
fan	fs198436	-38 dBFS	quiet	onset 8.47 s
fan	fs198436	-38 dBFS	quiet+chain	onset 3.45 s
fan	fs198436	-38 dBFS	quiet+chain	onset 6.90 s
fan	fs34389	-38 dBFS	quiet	onset 1.85 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 2.52 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 3.05 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 3.52 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 4.52 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 5.68 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 6.52 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 7.53 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 8.22 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 8.40 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 9.08 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 9.48 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 9.78 s	CANDLE OUT at 4.58 s
fan	fs34389	-38 dBFS	quiet	onset 10.52 s	CANDLE OUT at 4.58 s
fan	fs437343	-50 dBFS	quiet	onset 1.98 s	CANDLE OUT at 10.73 s
fan	fs437343	-50 dBFS	quiet	onset 2.90 s	CANDLE OUT at 10.73 s
fan	fs437343	-50 dBFS	quiet	onset 5.27 s	CANDLE OUT at 10.73 s
fan	fs437343	-50 dBFS	quiet	onset 7.23 s	CANDLE OUT at 10.73 s
fan	fs437343	-50 dBFS	quiet	onset 9.00 s	CANDLE OUT at 10.73 s
fan	fs437343	-50 dBFS	quiet	onset 9.53 s	CANDLE OUT at 10.73 s
fan	fs437343	-50 dBFS	quiet	onset 10.87 s	CANDLE OUT at 10.73 s
fan	fs437343	-38 dBFS	quiet	onset 1.98 s	CANDLE OUT at 3.15 s
fan	fs437343	-38 dBFS	quiet	onset 2.90 s	CANDLE OUT at 3.15 s
fan	fs437343	-38 dBFS	quiet	onset 5.27 s	CANDLE OUT at 3.15 s
fan	fs437343	-38 dBFS	quiet	onset 7.23 s	CANDLE OUT at 3.15 s
fan	fs437343	-38 dBFS	quiet	onset 9.00 s	CANDLE OUT at 3.15 s
fan	fs437343	-38 dBFS	quiet	onset 9.53 s	CANDLE OUT at 3.15 s
fan	fs437343	-38 dBFS	quiet+chain	onset 2.55 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 3.02 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 3.42 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 3.92 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 4.55 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 5.65 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 6.38 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 7.32 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 7.93 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 8.38 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 9.10 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 9.58 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 10.05 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 10.33 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 10.63 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 10.93 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 11.78 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 12.30 s	CANDLE OUT at 3.13 s
fan	fs437343	-38 dBFS	quiet+chain	onset 13.27 s	CANDLE OUT at 3.13 s
fan	fs483573	-50 dBFS	quiet	onset 1.67 s	CANDLE OUT at 6.45 s
fan	fs483573	-50 dBFS	quiet	onset 2.48 s	CANDLE OUT at 6.45 s
fan	fs483573	-50 dBFS	quiet	onset 4.68 s	CANDLE OUT at 6.45 s
fan	fs483573	-50 dBFS	quiet	onset 9.28 s	CANDLE OUT at 6.45 s
fan	fs483573	-50 dBFS	quiet	onset 11.13 s	CANDLE OUT at 6.45 s
fan	fs483573	-50 dBFS	quiet	onset 11.58 s	CANDLE OUT at 6.45 s
fan	fs483573	-50 dBFS	quiet	onset 13.25 s	CANDLE OUT at 6.45 s
fan	fs483573	-38 dBFS	quiet	onset 1.77 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 2.48 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 4.68 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 5.68 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 9.28 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 10.65 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 11.13 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 11.58 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet	onset 13.25 s	CANDLE OUT at 2.65 s
fan	fs483573	-38 dBFS	quiet+chain	onset 1.92 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 2.48 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 4.85 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 5.35 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 5.68 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 6.47 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 7.27 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 7.93 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 8.57 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 9.50 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 10.30 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 10.68 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 11.58 s	CANDLE OUT at 2.25 s
fan	fs483573	-38 dBFS	quiet+chain	onset 13.25 s	CANDLE OUT at 2.25 s
fan	fs572941	-50 dBFS	quiet	onset 1.77 s	CANDLE OUT at 4.95 s
fan	fs572941	-38 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.57 s
fan	fs572941	-38 dBFS	quiet	onset 5.47 s	CANDLE OUT at 2.57 s
fan	fs572941	-38 dBFS	loud	onset 1.80 s	CANDLE OUT at 2.70 s
fan	fs572941	-38 dBFS	loud	onset 5.00 s	CANDLE OUT at 2.70 s
fan	fs572941	-38 dBFS	loud	onset 5.48 s	CANDLE OUT at 2.70 s
fan	fs572941	-38 dBFS	loud	onset 12.83 s	CANDLE OUT at 2.70 s
fan	fs572941	-38 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.25 s
fan	fs572941	-38 dBFS	quiet+chain	onset 3.38 s	CANDLE OUT at 2.25 s
fan	fs572941	-38 dBFS	quiet+chain	onset 4.77 s	CANDLE OUT at 2.25 s
fan	fs572941	-38 dBFS	quiet+chain	onset 5.62 s	CANDLE OUT at 2.25 s
fan	fs572941	-38 dBFS	quiet+chain	onset 7.05 s	CANDLE OUT at 2.25 s
fan	fs572941	-38 dBFS	quiet+chain	onset 8.08 s	CANDLE OUT at 2.25 s
fan	fs608940	-50 dBFS	quiet	onset 1.78 s	CANDLE OUT at 4.97 s
fan	fs608940	-50 dBFS	quiet	onset 5.77 s	CANDLE OUT at 4.97 s
fan	fs608940	-50 dBFS	quiet	onset 6.13 s	CANDLE OUT at 4.97 s
fan	fs608940	-38 dBFS	quiet	onset 1.75 s	CANDLE OUT at 3.23 s
fan	fs608940	-38 dBFS	quiet	onset 6.13 s	CANDLE OUT at 3.23 s
fan	fs608940	-38 dBFS	quiet+chain	onset 1.77 s	CANDLE OUT at 2.32 s
fan	fs608940	-38 dBFS	quiet+chain	onset 3.33 s	CANDLE OUT at 2.32 s
fan	fs608940	-38 dBFS	quiet+chain	onset 4.07 s	CANDLE OUT at 2.32 s
fan	fs608940	-38 dBFS	quiet+chain	onset 4.67 s	CANDLE OUT at 2.32 s
fan	fs608940	-38 dBFS	quiet+chain	onset 6.32 s	CANDLE OUT at 2.32 s
fan	fs608940	-38 dBFS	quiet+chain	onset 6.48 s	CANDLE OUT at 2.32 s
fan	fs651209	-50 dBFS	quiet	onset 4.58 s	CANDLE OUT at 7.77 s
fan	fs651209	-50 dBFS	quiet	onset 8.73 s	CANDLE OUT at 7.77 s
fan	fs651209	-50 dBFS	quiet	onset 11.95 s	CANDLE OUT at 7.77 s
fan	fs651209	-38 dBFS	quiet	onset 4.23 s	CANDLE OUT at 5.47 s
fan	fs651209	-38 dBFS	quiet	onset 8.73 s	CANDLE OUT at 5.47 s
fan	fs651209	-38 dBFS	quiet	onset 11.95 s	CANDLE OUT at 5.47 s
fan	fs651209	-38 dBFS	loud	onset 5.05 s	CANDLE OUT at 5.97 s
fan	fs651209	-38 dBFS	loud	onset 7.57 s	CANDLE OUT at 5.97 s
fan	fs651209	-38 dBFS	loud	onset 8.73 s	CANDLE OUT at 5.97 s
fan	fs651209	-38 dBFS	loud	onset 9.98 s	CANDLE OUT at 5.97 s
fan	fs651209	-38 dBFS	loud	onset 11.97 s	CANDLE OUT at 5.97 s
fan	fs651209	-38 dBFS	quiet+chain	onset 2.75 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 4.47 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 5.48 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 7.02 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 7.45 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 8.78 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 9.87 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 11.53 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	quiet+chain	onset 12.00 s	CANDLE OUT at 4.83 s
fan	fs651209	-38 dBFS	loud+chain	onset 4.25 s	CANDLE OUT at 4.67 s
fan	fs651209	-38 dBFS	loud+chain	onset 7.60 s	CANDLE OUT at 4.67 s
fan	fs651209	-38 dBFS	loud+chain	onset 8.78 s	CANDLE OUT at 4.67 s
fan	fs651209	-38 dBFS	loud+chain	onset 10.45 s	CANDLE OUT at 4.67 s
fan	fs651209	-38 dBFS	loud+chain	onset 11.38 s	CANDLE OUT at 4.67 s
fan	fs651209	-38 dBFS	loud+chain	onset 12.00 s	CANDLE OUT at 4.67 s
laugh	fs241505	-24 dBFS	quiet+chain	onset 2.40 s
laugh	fs433921	-24 dBFS	quiet+chain	onset 2.52 s
laugh	fs50917	-36 dBFS	quiet	onset 1.68 s	CANDLE OUT at 2.20 s
laugh	fs50917	-36 dBFS	quiet	onset 3.15 s	CANDLE OUT at 2.20 s
laugh	fs50917	-36 dBFS	quiet	onset 3.52 s	CANDLE OUT at 2.20 s
laugh	fs50917	-36 dBFS	loud	onset 1.82 s
laugh	fs50917	-24 dBFS	quiet	onset 1.68 s	CANDLE OUT at 1.98 s
laugh	fs50917	-24 dBFS	quiet	onset 3.15 s	CANDLE OUT at 1.98 s
laugh	fs50917	-24 dBFS	quiet	onset 3.52 s	CANDLE OUT at 1.98 s
laugh	fs50917	-24 dBFS	loud	onset 1.68 s	CANDLE OUT at 2.00 s
laugh	fs50917	-24 dBFS	loud	onset 3.15 s	CANDLE OUT at 2.00 s
laugh	fs50917	-24 dBFS	loud	onset 3.43 s	CANDLE OUT at 2.00 s
laugh	fs50917	-24 dBFS	quiet+chain	onset 1.68 s	CANDLE OUT at 1.95 s
laugh	fs50917	-24 dBFS	quiet+chain	onset 2.07 s	CANDLE OUT at 1.95 s
laugh	fs50917	-24 dBFS	quiet+chain	onset 2.68 s	CANDLE OUT at 1.95 s
laugh	fs50917	-24 dBFS	quiet+chain	onset 3.52 s	CANDLE OUT at 1.95 s
laugh	fs50917	-24 dBFS	loud+chain	onset 1.70 s	CANDLE OUT at 2.03 s
laugh	fs50917	-24 dBFS	loud+chain	onset 2.68 s	CANDLE OUT at 2.03 s
laugh	fs50917	-24 dBFS	loud+chain	onset 3.52 s	CANDLE OUT at 2.03 s
music	fs74504	-44 dBFS	quiet	onset 2.00 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 2.47 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 3.48 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 4.22 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 4.63 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 7.70 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 8.50 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 8.77 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 10.48 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 12.43 s	CANDLE OUT at 7.45 s
music	fs74504	-44 dBFS	quiet	onset 13.48 s	CANDLE OUT at 7.45 s
music	fs74504	-32 dBFS	quiet	onset 2.00 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 2.47 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 3.48 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 4.22 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 4.63 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 7.70 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 8.50 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 10.48 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 12.43 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet	onset 13.48 s	CANDLE OUT at 2.82 s
music	fs74504	-32 dBFS	quiet+chain	onset 2.87 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 3.72 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 4.73 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 5.12 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 5.82 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 6.90 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 7.37 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 7.73 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 9.58 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 10.80 s	CANDLE OUT at 3.25 s
music	fs74504	-32 dBFS	quiet+chain	onset 11.17 s	CANDLE OUT at 3.25 s
shh	fs412673	-40 dBFS	quiet	onset 2.42 s
shh	fs412673	-40 dBFS	quiet	onset 2.87 s
shh	fs412673	-28 dBFS	quiet	onset 2.42 s
shh	fs412673	-28 dBFS	quiet	onset 2.87 s
shh	fs412673	-28 dBFS	loud	onset 2.40 s
shh	fs412673	-28 dBFS	loud	onset 2.87 s
shh	fs790619	-40 dBFS	quiet	onset 2.18 s
shh	fs790619	-40 dBFS	quiet	onset 2.42 s
shh	fs790619	-40 dBFS	quiet	onset 2.68 s
shh	fs790619	-28 dBFS	quiet	onset 1.78 s	CANDLE OUT at 4.57 s
shh	fs790619	-28 dBFS	quiet	onset 6.50 s	CANDLE OUT at 4.57 s
shh	fs790619	-28 dBFS	quiet	onset 6.88 s	CANDLE OUT at 4.57 s
shh	fs790619	-28 dBFS	quiet	onset 7.68 s	CANDLE OUT at 4.57 s
shh	fs790619	-28 dBFS	quiet+chain	onset 2.02 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 2.77 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 9.48 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 11.02 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 11.42 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 12.23 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 12.50 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 13.02 s	CANDLE OUT at 3.15 s
shh	fs790619	-28 dBFS	quiet+chain	onset 13.43 s	CANDLE OUT at 3.15 s
shh	fs854462	-40 dBFS	quiet	onset 2.12 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 3.50 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 4.32 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 4.68 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 5.03 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 6.07 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 6.82 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 7.22 s	CANDLE OUT at 5.10 s
shh	fs854462	-40 dBFS	quiet	onset 8.70 s	CANDLE OUT at 5.10 s
shh	fs854462	-28 dBFS	quiet	onset 2.12 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 3.50 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 4.32 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 4.68 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 5.03 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 6.07 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 6.82 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 7.22 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 8.70 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	quiet	onset 9.03 s	CANDLE OUT at 3.95 s
shh	fs854462	-28 dBFS	loud	onset 5.17 s
shh	fs854462	-28 dBFS	quiet+chain	onset 7.57 s	CANDLE OUT at 8.02 s
singing	fs500145	-30 dBFS	quiet	onset 2.35 s
speech	fs411542	-42 dBFS	quiet	onset 2.08 s
speech	fs434596	-30 dBFS	quiet	onset 7.38 s
speech	fs778251	-30 dBFS	quiet	onset 3.27 s
speech	fs778251	-30 dBFS	quiet	onset 3.62 s
speech	fs778251	-30 dBFS	quiet	onset 4.33 s
speech	fs778251	-30 dBFS	quiet+chain	onset 3.25 s
speech	fs863803	-42 dBFS	quiet	onset 3.33 s
speech	fs863803	-30 dBFS	quiet	onset 3.87 s
speech	say-say6	-42 dBFS	quiet	onset 7.33 s
speech	say-say6	-42 dBFS	quiet	onset 10.30 s
speech	say-say6	-30 dBFS	quiet	onset 7.33 s
speech	say-say6	-30 dBFS	quiet	onset 10.32 s
speech	say-say6	-30 dBFS	quiet+chain	onset 7.33 s
speech	say-say6	-30 dBFS	quiet+chain	onset 10.32 s
tap	fs222510	-30 dBFS	quiet	onset 1.88 s
tap	fs222510	-30 dBFS	quiet	onset 2.35 s
tap	fs222510	-30 dBFS	quiet	onset 3.18 s
tap	fs222510	-30 dBFS	quiet	onset 4.23 s
tap	fs222510	-30 dBFS	quiet	onset 5.30 s
tap	fs222510	-30 dBFS	quiet	onset 5.83 s
tap	fs222510	-30 dBFS	quiet	onset 6.82 s
tap	fs222510	-30 dBFS	quiet	onset 7.12 s
tap	fs222510	-30 dBFS	quiet	onset 7.73 s
tap	fs222510	-30 dBFS	quiet	onset 10.93 s
tap	fs222510	-30 dBFS	quiet	onset 13.43 s
tap	fs222510	-18 dBFS	quiet	onset 1.88 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 2.35 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 3.18 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 4.22 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 5.25 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 5.83 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 6.80 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 7.10 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 7.68 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 9.68 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 10.50 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 10.92 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet	onset 13.43 s	CANDLE OUT at 3.40 s
tap	fs222510	-18 dBFS	quiet+chain	onset 1.88 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 2.30 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 3.18 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 3.53 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 4.22 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 5.25 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 5.80 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 6.73 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 7.70 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 8.40 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 8.92 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 9.65 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 10.47 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 10.92 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 11.32 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 12.05 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 12.67 s	CANDLE OUT at 2.65 s
tap	fs222510	-18 dBFS	quiet+chain	onset 13.40 s	CANDLE OUT at 2.65 s
tap	fs469297	-30 dBFS	quiet	onset 6.42 s
tap	fs469297	-30 dBFS	quiet	onset 8.25 s
tap	fs469297	-18 dBFS	quiet	onset 6.42 s
tap	fs469297	-18 dBFS	quiet	onset 9.67 s
tap	fs469297	-18 dBFS	loud	onset 6.40 s
tap	fs469297	-18 dBFS	loud	onset 8.23 s
tap	fs469297	-18 dBFS	quiet+chain	onset 6.42 s	CANDLE OUT at 8.58 s
tap	fs469297	-18 dBFS	quiet+chain	onset 8.25 s	CANDLE OUT at 8.58 s
tap	fs486110	-30 dBFS	quiet	onset 4.00 s
tap	fs486110	-30 dBFS	quiet	onset 5.60 s
tap	fs486110	-30 dBFS	quiet	onset 7.50 s
tap	fs486110	-18 dBFS	quiet	onset 1.73 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 3.13 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 3.97 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 5.53 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 6.43 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 6.97 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 7.45 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 8.75 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 9.85 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 11.97 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet	onset 13.53 s	CANDLE OUT at 4.37 s
tap	fs486110	-18 dBFS	quiet+chain	onset 1.73 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 3.12 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 3.97 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 5.53 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 6.82 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 7.47 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 8.73 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 9.85 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	quiet+chain	onset 11.97 s	CANDLE OUT at 4.27 s
tap	fs486110	-18 dBFS	loud+chain	onset 4.28 s
tap	fs544371	-18 dBFS	quiet	onset 4.67 s
tap	fs544371	-18 dBFS	quiet+chain	onset 4.73 s
tap	fs687140	-30 dBFS	quiet	onset 1.77 s
tap	fs687140	-30 dBFS	quiet	onset 5.58 s
tap	fs687140	-30 dBFS	quiet	onset 11.30 s
tap	fs687140	-30 dBFS	quiet	onset 13.05 s
tap	fs687140	-18 dBFS	quiet	onset 1.68 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 2.37 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 2.62 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 3.68 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 4.20 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 6.32 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 8.43 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 9.37 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 10.12 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 11.20 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	quiet	onset 13.05 s	CANDLE OUT at 2.88 s
tap	fs687140	-18 dBFS	loud	onset 11.30 s
tap	fs687140	-18 dBFS	loud	onset 13.05 s
tap	fs687140	-18 dBFS	quiet+chain	onset 1.77 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 2.37 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 2.70 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 4.23 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 6.32 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 6.95 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 8.37 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 10.42 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 10.95 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 12.45 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	quiet+chain	onset 13.02 s	CANDLE OUT at 2.27 s
tap	fs687140	-18 dBFS	loud+chain	onset 1.83 s
tap	fs704862	-18 dBFS	quiet	onset 1.75 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 2.05 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 2.77 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 6.23 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 8.02 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 8.53 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 8.98 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 9.35 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 10.05 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 10.75 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet	onset 13.33 s	CANDLE OUT at 3.37 s
tap	fs704862	-18 dBFS	quiet+chain	onset 2.08 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 2.42 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 3.68 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 4.05 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 4.43 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 4.75 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 5.58 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 6.35 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 7.48 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 7.83 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 8.65 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 10.75 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 11.15 s	CANDLE OUT at 8.03 s
tap	fs704862	-18 dBFS	quiet+chain	onset 11.67 s	CANDLE OUT at 8.03 s
tap	fs741035	-30 dBFS	quiet	onset 2.62 s
tap	fs741035	-18 dBFS	quiet	onset 2.62 s
tap	fs741035	-18 dBFS	quiet	onset 2.97 s
whisper	fs193812	-38 dBFS	quiet	onset 2.88 s
whisper	fs193812	-38 dBFS	quiet	onset 4.07 s
whisper	fs193812	-38 dBFS	quiet	onset 4.55 s
whisper	fs193812	-38 dBFS	quiet	onset 5.10 s
whisper	fs193812	-38 dBFS	quiet	onset 5.38 s
whisper	fs193812	-38 dBFS	quiet	onset 6.10 s
whisper	fs193812	-38 dBFS	quiet	onset 6.48 s
whisper	fs193812	-38 dBFS	quiet	onset 6.77 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 4.07 s	CANDLE OUT at 4.65 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 4.57 s	CANDLE OUT at 4.65 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 5.38 s	CANDLE OUT at 4.65 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 6.17 s	CANDLE OUT at 4.65 s
whisper	fs193812	-38 dBFS	quiet+chain	onset 6.78 s	CANDLE OUT at 4.65 s
whisper	fs446580	-38 dBFS	quiet	onset 2.10 s
whisper	fs53240	-50 dBFS	quiet	onset 5.45 s
whisper	fs53240	-50 dBFS	quiet	onset 9.32 s
whisper	fs53240	-38 dBFS	quiet	onset 1.95 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	quiet	onset 2.35 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	quiet	onset 2.97 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	quiet	onset 4.02 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	quiet	onset 6.12 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	quiet	onset 6.95 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	quiet	onset 8.92 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	quiet	onset 10.35 s	CANDLE OUT at 5.98 s
whisper	fs53240	-38 dBFS	loud	onset 9.43 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 3.13 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 4.02 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 5.10 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 5.42 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 6.97 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 7.40 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 9.18 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 10.70 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	quiet+chain	onset 12.75 s	CANDLE OUT at 4.38 s
whisper	fs53240	-38 dBFS	loud+chain	onset 9.32 s
whisper	fs811272	-50 dBFS	quiet	onset 1.73 s
whisper	fs811272	-50 dBFS	quiet	onset 3.52 s
whisper	fs811272	-50 dBFS	quiet	onset 3.82 s
whisper	fs811272	-50 dBFS	quiet	onset 4.47 s
whisper	fs811272	-38 dBFS	quiet	onset 1.72 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 3.07 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 3.37 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 4.93 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 5.58 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 6.40 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 6.82 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 8.05 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 9.07 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 9.48 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 10.42 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 10.78 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet	onset 13.50 s	CANDLE OUT at 4.40 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 1.92 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 3.07 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 3.37 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 3.68 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 4.73 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 5.12 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 5.93 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 6.40 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 6.82 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 8.05 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 9.07 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 9.50 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 9.93 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 10.42 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 10.82 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 11.27 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 11.53 s	CANDLE OUT at 2.53 s
whisper	fs811272	-38 dBFS	quiet+chain	onset 12.27 s	CANDLE OUT at 2.53 s
whisper	fs832743	-38 dBFS	quiet	onset 2.20 s
whisper	fs832743	-38 dBFS	quiet+chain	onset 2.20 s
whisper	fs838061	-50 dBFS	quiet	onset 2.22 s
whisper	fs838061	-50 dBFS	quiet	onset 7.30 s
whisper	fs838061	-38 dBFS	quiet	onset 2.22 s
whisper	fs838061	-38 dBFS	quiet	onset 7.30 s
whisper	fs838061	-38 dBFS	quiet+chain	onset 2.18 s	CANDLE OUT at 7.63 s
whisper	fs838061	-38 dBFS	quiet+chain	onset 4.02 s	CANDLE OUT at 7.63 s
whisper	fs838061	-38 dBFS	quiet+chain	onset 7.27 s	CANDLE OUT at 7.63 s
whisper	fs93937	-50 dBFS	quiet	onset 1.82 s
whisper	fs93937	-50 dBFS	quiet	onset 3.50 s
whisper	fs93937	-38 dBFS	quiet	onset 1.68 s	CANDLE OUT at 4.95 s
whisper	fs93937	-38 dBFS	quiet	onset 3.07 s	CANDLE OUT at 4.95 s
whisper	fs93937	-38 dBFS	loud	onset 2.18 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 1.77 s	CANDLE OUT at 2.32 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 2.32 s	CANDLE OUT at 2.32 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 3.48 s	CANDLE OUT at 2.32 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 4.13 s	CANDLE OUT at 2.32 s
whisper	fs93937	-38 dBFS	quiet+chain	onset 4.43 s	CANDLE OUT at 2.32 s
wind	fs152980	-40 dBFS	quiet	onset 1.80 s	CANDLE OUT at 4.07 s
wind	fs152980	-40 dBFS	quiet	onset 2.35 s	CANDLE OUT at 4.07 s
wind	fs152980	-40 dBFS	quiet	onset 6.32 s	CANDLE OUT at 4.07 s
wind	fs152980	-28 dBFS	quiet	onset 1.72 s	CANDLE OUT at 2.58 s
wind	fs152980	-28 dBFS	quiet	onset 6.72 s	CANDLE OUT at 2.58 s
wind	fs152980	-28 dBFS	quiet+chain	onset 1.82 s	CANDLE OUT at 2.42 s
wind	fs170439	-40 dBFS	quiet	onset 1.70 s	CANDLE OUT at 3.27 s
wind	fs170439	-28 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.30 s
wind	fs170439	-28 dBFS	loud	onset 1.70 s	CANDLE OUT at 2.30 s
wind	fs170439	-28 dBFS	loud	onset 2.63 s	CANDLE OUT at 2.30 s
wind	fs170439	-28 dBFS	loud	onset 6.90 s	CANDLE OUT at 2.30 s
wind	fs170439	-28 dBFS	loud	onset 10.73 s	CANDLE OUT at 2.30 s
wind	fs170439	-28 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 2.02 s
wind	fs170439	-28 dBFS	loud+chain	onset 1.72 s	CANDLE OUT at 2.05 s
wind	fs170439	-28 dBFS	loud+chain	onset 2.95 s	CANDLE OUT at 2.05 s
wind	fs170439	-28 dBFS	loud+chain	onset 4.98 s	CANDLE OUT at 2.05 s
wind	fs170439	-28 dBFS	loud+chain	onset 7.32 s	CANDLE OUT at 2.05 s
wind	fs170439	-28 dBFS	loud+chain	onset 10.23 s	CANDLE OUT at 2.05 s
wind	fs170439	-28 dBFS	loud+chain	onset 13.45 s	CANDLE OUT at 2.05 s
wind	fs17339	-40 dBFS	quiet	onset 2.20 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 2.50 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 3.40 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 3.87 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 6.35 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 8.48 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 9.43 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 10.42 s	CANDLE OUT at 3.78 s
wind	fs17339	-40 dBFS	quiet	onset 11.00 s	CANDLE OUT at 3.78 s
wind	fs17339	-28 dBFS	quiet	onset 2.20 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 2.55 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 3.23 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 3.45 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 3.87 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 6.35 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 8.50 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 10.42 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	quiet	onset 10.92 s	CANDLE OUT at 2.73 s
wind	fs17339	-28 dBFS	loud	onset 2.20 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 2.58 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 3.40 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 3.87 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 6.33 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 7.73 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 8.48 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 9.62 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 10.42 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	loud	onset 11.33 s	CANDLE OUT at 2.75 s
wind	fs17339	-28 dBFS	quiet+chain	onset 2.58 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 2.95 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 3.53 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 3.95 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 4.60 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 5.00 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 5.30 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 6.63 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 7.13 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 8.58 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 9.50 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 10.42 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	quiet+chain	onset 11.42 s	CANDLE OUT at 3.05 s
wind	fs17339	-28 dBFS	loud+chain	onset 2.25 s	CANDLE OUT at 2.97 s
wind	fs17339	-28 dBFS	loud+chain	onset 2.83 s	CANDLE OUT at 2.97 s
wind	fs17339	-28 dBFS	loud+chain	onset 3.45 s	CANDLE OUT at 2.97 s
wind	fs382591	-40 dBFS	quiet	onset 1.68 s	CANDLE OUT at 3.60 s
wind	fs382591	-28 dBFS	quiet	onset 1.68 s	CANDLE OUT at 2.22 s
wind	fs382591	-28 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 2.02 s
wind	fs382591	-28 dBFS	quiet+chain	onset 3.97 s	CANDLE OUT at 2.02 s
wind	fs382591	-28 dBFS	loud+chain	onset 1.78 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 2.10 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 4.23 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 4.75 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 5.60 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 6.85 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 8.13 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 9.05 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 9.28 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 9.83 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 10.40 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 11.15 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 11.72 s	CANDLE OUT at 2.27 s
wind	fs382591	-28 dBFS	loud+chain	onset 13.03 s	CANDLE OUT at 2.27 s
wind	fs554273	-40 dBFS	quiet	onset 2.43 s	CANDLE OUT at 4.80 s
wind	fs554273	-40 dBFS	quiet	onset 3.95 s	CANDLE OUT at 4.80 s
wind	fs554273	-40 dBFS	quiet	onset 5.35 s	CANDLE OUT at 4.80 s
wind	fs554273	-28 dBFS	quiet	onset 2.43 s	CANDLE OUT at 2.83 s
wind	fs554273	-28 dBFS	quiet	onset 3.62 s	CANDLE OUT at 2.83 s
wind	fs554273	-28 dBFS	quiet	onset 5.35 s	CANDLE OUT at 2.83 s
wind	fs554273	-28 dBFS	loud	onset 2.70 s	CANDLE OUT at 4.90 s
wind	fs554273	-28 dBFS	loud	onset 4.33 s	CANDLE OUT at 4.90 s
wind	fs554273	-28 dBFS	quiet+chain	onset 4.45 s	CANDLE OUT at 4.98 s
wind	fs554273	-28 dBFS	quiet+chain	onset 5.95 s	CANDLE OUT at 4.98 s
wind	fs718030	-40 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.77 s
wind	fs718030	-40 dBFS	loud	onset 1.70 s	CANDLE OUT at 3.00 s
wind	fs718030	-40 dBFS	loud	onset 2.20 s	CANDLE OUT at 3.00 s
wind	fs718030	-40 dBFS	loud	onset 2.42 s	CANDLE OUT at 3.00 s
wind	fs718030	-40 dBFS	loud	onset 6.50 s	CANDLE OUT at 3.00 s
wind	fs718030	-40 dBFS	loud	onset 7.72 s	CANDLE OUT at 3.00 s
wind	fs718030	-40 dBFS	loud	onset 11.80 s	CANDLE OUT at 3.00 s
wind	fs718030	-40 dBFS	loud	onset 13.10 s	CANDLE OUT at 3.00 s
wind	fs718030	-28 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.10 s
wind	fs718030	-28 dBFS	loud	onset 1.68 s	CANDLE OUT at 2.12 s
wind	fs718030	-28 dBFS	quiet+chain	onset 1.68 s	CANDLE OUT at 1.97 s
wind	fs718030	-28 dBFS	quiet+chain	onset 2.03 s	CANDLE OUT at 1.97 s
wind	fs718030	-28 dBFS	quiet+chain	onset 11.07 s	CANDLE OUT at 1.97 s
wind	fs718030	-28 dBFS	quiet+chain	onset 12.77 s	CANDLE OUT at 1.97 s
wind	fs718030	-28 dBFS	quiet+chain	onset 13.28 s	CANDLE OUT at 1.97 s
wind	fs718030	-28 dBFS	loud+chain	onset 2.40 s	CANDLE OUT at 2.88 s
wind	fs718030	-28 dBFS	loud+chain	onset 3.27 s	CANDLE OUT at 2.88 s
wind	fs718030	-28 dBFS	loud+chain	onset 3.48 s	CANDLE OUT at 2.88 s
wind	fs718030	-28 dBFS	loud+chain	onset 4.10 s	CANDLE OUT at 2.88 s
wind	fs721326	-40 dBFS	quiet	onset 2.43 s
wind	fs721326	-40 dBFS	quiet	onset 8.67 s
wind	fs721326	-40 dBFS	quiet	onset 9.23 s
wind	fs721326	-40 dBFS	quiet	onset 10.02 s
wind	fs721326	-40 dBFS	quiet	onset 10.22 s
wind	fs721326	-28 dBFS	quiet	onset 2.43 s	CANDLE OUT at 9.63 s
wind	fs721326	-28 dBFS	quiet	onset 8.67 s	CANDLE OUT at 9.63 s
wind	fs721326	-28 dBFS	quiet	onset 9.23 s	CANDLE OUT at 9.63 s
wind	fs721326	-28 dBFS	quiet	onset 10.02 s	CANDLE OUT at 9.63 s
wind	fs721326	-28 dBFS	quiet	onset 10.22 s	CANDLE OUT at 9.63 s
wind	fs721326	-28 dBFS	quiet	onset 10.82 s	CANDLE OUT at 9.63 s
wind	fs721326	-28 dBFS	quiet	onset 12.05 s	CANDLE OUT at 9.63 s
```