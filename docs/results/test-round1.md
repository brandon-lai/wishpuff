Split: test. Scenes: 824.

| rule | pre-registered | measured | verdict |
|---|---|---|---|
| B1a | Close blows, strong (-16 dBFS), quiet room: detected and candle-capable >= 90% | 8/8 = 100% | PASS |
| B1b | Close blows, strong, loud room (-46 dBFS restaurant): >= 85% | 8/8 = 100% | PASS |
| B2 | Close blows, softer or farther (-28 dBFS), quiet room: >= 75% | 8/8 = 100% | PASS |
| B3 | Onset latency at -16 quiet: median <= 250 ms and p90 <= 500 ms | median 143 ms, p90 717 ms | FAIL |
| B4 | Phone-like chain (HPF, compressor, AGC), strong blows, both rooms: >= 80% | 16/16 = 100% | PASS |
| R1 | Same strong blow detected over both quiet and loud rooms: >= 85% of clips | 8/8 = 100% | PASS |
| S1a | Strength non-decreasing with gain (-40/-28/-16, 0.02 slack) for >= 90% of blow clips | 8/8 = 100% | PASS |
| S1b | Soft and strong land in different ranges: median peak wind at -16 >= 0.6, at -40 <= 0.4, gap >= 0.3 | -16: 1.00, -40: 0.25 | PASS |
| S2 | Real soft/strong pairs (Coswara shallow vs deep exhale, own device, native level): deep >= shallow in >= 70% of pairs where either triggers | 0/8 = 0% | FAIL |
| F-speech | speech: zero false breaths that put out a candle | 0 of 148 scenes (5 with any onset) | PASS |
| F-vowel | vowel: zero false breaths that put out a candle | 0 of 112 scenes (0 with any onset) | PASS |
| F-singing | singing: zero false breaths that put out a candle | 11 of 24 scenes (15 with any onset) | FAIL |
| F-whisper | whisper: zero false breaths that put out a candle | 1 of 24 scenes (9 with any onset) | FAIL |
| F-cough | cough: zero false breaths that put out a candle | 0 of 74 scenes (5 with any onset) | PASS |
| F-tap | tap: zero false breaths that put out a candle | 7 of 24 scenes (10 with any onset) | FAIL |
| F-music | music: zero false breaths that put out a candle | 1 of 18 scenes (3 with any onset) | FAIL |

| category | level | bed | chain | scenes | any onset | candle out | median peak wind |
|---|---|---|---|---|---|---|---|
| blow_close | -16 | quiet |  | 8 | 8 | 8 | 1.00 |
| blow_close | -16 | loud |  | 8 | 8 | 8 | 0.99 |
| blow_close | -28 | quiet |  | 8 | 8 | 8 | 0.65 |
| blow_close | -28 | loud |  | 8 | 7 | 7 | 0.63 |
| blow_close | -40 | quiet |  | 8 | 8 | 6 | 0.25 |
| blow_close | -40 | loud |  | 8 | 1 | 1 | 0.00 |
| blow_close | -16 | quiet | phone | 8 | 8 | 8 | 1.00 |
| blow_close | -16 | loud | phone | 8 | 8 | 8 | 0.70 |
| blow_close | -28 | quiet | phone | 8 | 8 | 8 | 1.00 |
| blow_close | -28 | loud | phone | 8 | 7 | 7 | 0.62 |
| blow_far | -16 | quiet |  | 3 | 2 | 2 | 0.61 |
| blow_far | -16 | loud |  | 3 | 1 | 0 | 0.00 |
| blow_far | -28 | quiet |  | 3 | 2 | 0 | 0.00 |
| blow_far | -28 | loud |  | 3 | 0 | 0 | 0.00 |
| blow_far | -40 | quiet |  | 3 | 1 | 0 | 0.00 |
| blow_far | -40 | loud |  | 3 | 0 | 0 | 0.00 |
| blow_far | -16 | quiet | phone | 3 | 1 | 1 | 0.00 |
| blow_far | -16 | loud | phone | 3 | 0 | 0 | 0.00 |
| blow_far | -28 | quiet | phone | 3 | 1 | 1 | 0.00 |
| blow_far | -28 | loud | phone | 3 | 0 | 0 | 0.00 |
| breath_deep | -16 | quiet |  | 8 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud |  | 8 | 0 | 0 | 0.00 |
| breath_deep | -28 | quiet |  | 8 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud |  | 8 | 0 | 0 | 0.00 |
| breath_deep | -40 | quiet |  | 8 | 0 | 0 | 0.00 |
| breath_deep | -40 | loud |  | 8 | 0 | 0 | 0.00 |
| breath_deep | -16 | quiet | phone | 8 | 0 | 0 | 0.00 |
| breath_deep | -16 | loud | phone | 8 | 0 | 0 | 0.00 |
| breath_deep | -28 | quiet | phone | 8 | 0 | 0 | 0.00 |
| breath_deep | -28 | loud | phone | 8 | 0 | 0 | 0.00 |
| breath_deep | 0 | quiet |  | 8 | 0 | 0 | 0.00 |
| breath_shallow | -16 | quiet |  | 8 | 8 | 8 | 0.64 |
| breath_shallow | -16 | loud |  | 8 | 8 | 8 | 0.47 |
| breath_shallow | -28 | quiet |  | 8 | 8 | 0 | 0.29 |
| breath_shallow | -28 | loud |  | 8 | 3 | 0 | 0.00 |
| breath_shallow | -40 | quiet |  | 8 | 8 | 0 | 0.08 |
| breath_shallow | -40 | loud |  | 8 | 0 | 0 | 0.00 |
| breath_shallow | -16 | quiet | phone | 8 | 8 | 8 | 0.74 |
| breath_shallow | -16 | loud | phone | 8 | 8 | 4 | 0.27 |
| breath_shallow | -28 | quiet | phone | 8 | 8 | 8 | 0.72 |
| breath_shallow | -28 | loud | phone | 8 | 3 | 0 | 0.00 |
| breath_shallow | 0 | quiet |  | 8 | 8 | 0 | 0.07 |
| cough | -34 | quiet |  | 11 | 2 | 0 | 0.00 |
| cough | -34 | loud |  | 11 | 0 | 0 | 0.00 |
| cough | -22 | quiet |  | 11 | 2 | 0 | 0.00 |
| cough | -22 | loud |  | 11 | 0 | 0 | 0.00 |
| cough | -22 | quiet | phone | 11 | 1 | 0 | 0.00 |
| cough | -22 | loud | phone | 11 | 0 | 0 | 0.00 |
| cough | 0 | quiet |  | 8 | 0 | 0 | 0.00 |
| fan | -50 | quiet |  | 6 | 5 | 4 | 0.08 |
| fan | -50 | loud |  | 6 | 0 | 0 | 0.00 |
| fan | -38 | quiet |  | 6 | 5 | 4 | 0.32 |
| fan | -38 | loud |  | 6 | 0 | 0 | 0.00 |
| fan | -38 | quiet | phone | 6 | 4 | 4 | 0.79 |
| fan | -38 | loud | phone | 6 | 0 | 0 | 0.00 |
| laugh | -36 | quiet |  | 3 | 1 | 1 | 0.00 |
| laugh | -36 | loud |  | 3 | 0 | 0 | 0.00 |
| laugh | -24 | quiet |  | 3 | 2 | 1 | 0.12 |
| laugh | -24 | loud |  | 3 | 1 | 1 | 0.00 |
| laugh | -24 | quiet | phone | 3 | 1 | 1 | 0.00 |
| laugh | -24 | loud | phone | 3 | 1 | 1 | 0.00 |
| music | -44 | quiet |  | 3 | 0 | 0 | 0.00 |
| music | -44 | loud |  | 3 | 0 | 0 | 0.00 |
| music | -32 | quiet |  | 3 | 1 | 0 | 0.00 |
| music | -32 | loud |  | 3 | 0 | 0 | 0.00 |
| music | -32 | quiet | phone | 3 | 2 | 1 | 0.27 |
| music | -32 | loud | phone | 3 | 0 | 0 | 0.00 |
| shh | -40 | quiet |  | 5 | 0 | 0 | 0.00 |
| shh | -40 | loud |  | 5 | 0 | 0 | 0.00 |
| shh | -28 | quiet |  | 5 | 1 | 0 | 0.00 |
| shh | -28 | loud |  | 5 | 0 | 0 | 0.00 |
| shh | -28 | quiet | phone | 5 | 1 | 0 | 0.00 |
| shh | -28 | loud | phone | 5 | 0 | 0 | 0.00 |
| singing | -42 | quiet |  | 4 | 2 | 1 | 0.00 |
| singing | -42 | loud |  | 4 | 0 | 0 | 0.00 |
| singing | -30 | quiet |  | 4 | 4 | 2 | 0.12 |
| singing | -30 | loud |  | 4 | 2 | 2 | 0.00 |
| singing | -30 | quiet | phone | 4 | 4 | 4 | 0.52 |
| singing | -30 | loud | phone | 4 | 3 | 2 | 0.06 |
| speech | -42 | quiet |  | 22 | 1 | 0 | 0.00 |
| speech | -42 | loud |  | 22 | 0 | 0 | 0.00 |
| speech | -30 | quiet |  | 22 | 2 | 0 | 0.00 |
| speech | -30 | loud |  | 22 | 1 | 0 | 0.00 |
| speech | -30 | quiet | phone | 22 | 1 | 0 | 0.00 |
| speech | -30 | loud | phone | 22 | 0 | 0 | 0.00 |
| speech | 0 | quiet |  | 16 | 0 | 0 | 0.00 |
| tap | -30 | quiet |  | 4 | 2 | 1 | 0.00 |
| tap | -30 | loud |  | 4 | 0 | 0 | 0.00 |
| tap | -18 | quiet |  | 4 | 4 | 2 | 0.16 |
| tap | -18 | loud |  | 4 | 0 | 0 | 0.00 |
| tap | -18 | quiet | phone | 4 | 4 | 4 | 0.53 |
| tap | -18 | loud | phone | 4 | 0 | 0 | 0.00 |
| vowel | -42 | quiet |  | 16 | 0 | 0 | 0.00 |
| vowel | -42 | loud |  | 16 | 0 | 0 | 0.00 |
| vowel | -30 | quiet |  | 16 | 0 | 0 | 0.00 |
| vowel | -30 | loud |  | 16 | 0 | 0 | 0.00 |
| vowel | -30 | quiet | phone | 16 | 0 | 0 | 0.00 |
| vowel | -30 | loud | phone | 16 | 0 | 0 | 0.00 |
| vowel | 0 | quiet |  | 16 | 0 | 0 | 0.00 |
| whisper | -50 | quiet |  | 4 | 2 | 0 | 0.00 |
| whisper | -50 | loud |  | 4 | 0 | 0 | 0.00 |
| whisper | -38 | quiet |  | 4 | 4 | 0 | 0.07 |
| whisper | -38 | loud |  | 4 | 0 | 0 | 0.00 |
| whisper | -38 | quiet | phone | 4 | 3 | 1 | 0.06 |
| whisper | -38 | loud | phone | 4 | 0 | 0 | 0.00 |
| wind | -40 | quiet |  | 5 | 5 | 5 | 0.30 |
| wind | -40 | loud |  | 5 | 0 | 0 | 0.00 |
| wind | -28 | quiet |  | 5 | 5 | 5 | 0.70 |
| wind | -28 | loud |  | 5 | 4 | 4 | 0.56 |
| wind | -28 | quiet | phone | 5 | 5 | 5 | 0.97 |
| wind | -28 | loud | phone | 5 | 5 | 5 | 0.47 |

Every onset on a non-blow clip (category, clip, level, room, time):
```
cough	fs45578	-34 dBFS	quiet	onset 3.22 s
cough	fs45578	-22 dBFS	quiet	onset 3.20 s
cough	fs722623	-34 dBFS	quiet	onset 8.77 s
cough	fs722623	-34 dBFS	quiet	onset 13.20 s
cough	fs722623	-22 dBFS	quiet	onset 13.20 s
cough	fs722623	-22 dBFS	quiet+chain	onset 8.78 s
fan	fs235509	-50 dBFS	quiet	onset 3.88 s
fan	fs235509	-38 dBFS	quiet	onset 3.45 s
fan	fs235509	-38 dBFS	quiet	onset 4.65 s
fan	fs235509	-38 dBFS	quiet	onset 8.27 s
fan	fs235509	-38 dBFS	quiet	onset 8.92 s
fan	fs235509	-38 dBFS	quiet	onset 9.72 s
fan	fs235509	-38 dBFS	quiet	onset 13.43 s
fan	fs370742	-50 dBFS	quiet	onset 6.55 s	CANDLE OUT at 9.73 s
fan	fs370742	-50 dBFS	quiet	onset 12.42 s	CANDLE OUT at 9.73 s
fan	fs370742	-38 dBFS	quiet	onset 1.83 s	CANDLE OUT at 7.20 s
fan	fs370742	-38 dBFS	quiet	onset 4.05 s	CANDLE OUT at 7.20 s
fan	fs370742	-38 dBFS	quiet	onset 4.42 s	CANDLE OUT at 7.20 s
fan	fs370742	-38 dBFS	quiet	onset 6.07 s	CANDLE OUT at 7.20 s
fan	fs370742	-38 dBFS	quiet+chain	onset 1.80 s	CANDLE OUT at 6.67 s
fan	fs370742	-38 dBFS	quiet+chain	onset 2.72 s	CANDLE OUT at 6.67 s
fan	fs370742	-38 dBFS	quiet+chain	onset 4.05 s	CANDLE OUT at 6.67 s
fan	fs370742	-38 dBFS	quiet+chain	onset 4.40 s	CANDLE OUT at 6.67 s
fan	fs370742	-38 dBFS	quiet+chain	onset 6.02 s	CANDLE OUT at 6.67 s
fan	fs370742	-38 dBFS	quiet+chain	onset 8.85 s	CANDLE OUT at 6.67 s
fan	fs553745	-50 dBFS	quiet	onset 6.42 s	CANDLE OUT at 9.60 s
fan	fs553745	-38 dBFS	quiet	onset 6.05 s	CANDLE OUT at 7.58 s
fan	fs553745	-38 dBFS	quiet+chain	onset 6.05 s	CANDLE OUT at 6.77 s
fan	fs573034	-50 dBFS	quiet	onset 1.80 s	CANDLE OUT at 4.73 s
fan	fs573034	-38 dBFS	quiet	onset 1.78 s	CANDLE OUT at 2.60 s
fan	fs573034	-38 dBFS	quiet	onset 9.02 s	CANDLE OUT at 2.60 s
fan	fs573034	-38 dBFS	quiet+chain	onset 1.83 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 2.87 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 3.20 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 4.07 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 6.30 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 7.17 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 9.05 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 9.32 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 10.10 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 10.83 s	CANDLE OUT at 2.20 s
fan	fs573034	-38 dBFS	quiet+chain	onset 11.60 s	CANDLE OUT at 2.20 s
fan	fs761929	-50 dBFS	quiet	onset 1.68 s	CANDLE OUT at 4.87 s
fan	fs761929	-38 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.60 s
fan	fs761929	-38 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 2.08 s
laugh	fs389594	-24 dBFS	quiet	onset 3.00 s
laugh	fs848268	-36 dBFS	quiet	onset 1.88 s	CANDLE OUT at 4.90 s
laugh	fs848268	-36 dBFS	quiet	onset 2.63 s	CANDLE OUT at 4.90 s
laugh	fs848268	-36 dBFS	quiet	onset 3.93 s	CANDLE OUT at 4.90 s
laugh	fs848268	-36 dBFS	quiet	onset 6.52 s	CANDLE OUT at 4.90 s
laugh	fs848268	-24 dBFS	quiet	onset 1.88 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 2.63 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 3.07 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 3.93 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 4.80 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 5.27 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 6.52 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 7.05 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 7.28 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 7.65 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 8.95 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 9.45 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 11.20 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	quiet	onset 11.43 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	loud	onset 1.88 s	CANDLE OUT at 4.58 s
laugh	fs848268	-24 dBFS	loud	onset 3.92 s	CANDLE OUT at 4.58 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 1.90 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 2.18 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 2.65 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 3.08 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 3.93 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 4.48 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 4.85 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 5.02 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 5.27 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 7.30 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 7.70 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 7.87 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 9.48 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	quiet+chain	onset 11.22 s	CANDLE OUT at 2.23 s
laugh	fs848268	-24 dBFS	loud+chain	onset 1.90 s	CANDLE OUT at 2.48 s
laugh	fs848268	-24 dBFS	loud+chain	onset 2.18 s	CANDLE OUT at 2.48 s
music	fs371779	-32 dBFS	quiet	onset 5.72 s
music	fs371779	-32 dBFS	quiet	onset 7.30 s
music	fs371779	-32 dBFS	quiet+chain	onset 7.30 s
music	fs49536	-32 dBFS	quiet+chain	onset 1.92 s	CANDLE OUT at 2.83 s
music	fs49536	-32 dBFS	quiet+chain	onset 2.35 s	CANDLE OUT at 2.83 s
music	fs49536	-32 dBFS	quiet+chain	onset 4.97 s	CANDLE OUT at 2.83 s
music	fs49536	-32 dBFS	quiet+chain	onset 7.00 s	CANDLE OUT at 2.83 s
music	fs49536	-32 dBFS	quiet+chain	onset 7.80 s	CANDLE OUT at 2.83 s
shh	fs418370	-28 dBFS	quiet+chain	onset 2.28 s
shh	fs418370	-28 dBFS	quiet+chain	onset 3.00 s
shh	fs418370	-28 dBFS	quiet+chain	onset 3.65 s
shh	fs418370	-28 dBFS	quiet+chain	onset 4.03 s
shh	fs418370	-28 dBFS	quiet+chain	onset 5.25 s
shh	fs418370	-28 dBFS	quiet+chain	onset 6.78 s
shh	fs429881	-28 dBFS	quiet	onset 2.13 s
singing	fs338178	-42 dBFS	quiet	onset 3.53 s
singing	fs338178	-30 dBFS	quiet	onset 2.58 s
singing	fs338178	-30 dBFS	quiet	onset 3.60 s
singing	fs338178	-30 dBFS	loud	onset 3.38 s	CANDLE OUT at 4.13 s
singing	fs338178	-30 dBFS	quiet+chain	onset 2.60 s	CANDLE OUT at 3.60 s
singing	fs338178	-30 dBFS	quiet+chain	onset 3.53 s	CANDLE OUT at 3.60 s
singing	fs338178	-30 dBFS	loud+chain	onset 2.42 s	CANDLE OUT at 4.07 s
singing	fs338178	-30 dBFS	loud+chain	onset 3.53 s	CANDLE OUT at 4.07 s
singing	fs574342	-30 dBFS	quiet	onset 1.75 s	CANDLE OUT at 4.83 s
singing	fs574342	-30 dBFS	quiet	onset 6.68 s	CANDLE OUT at 4.83 s
singing	fs574342	-30 dBFS	quiet+chain	onset 1.75 s	CANDLE OUT at 2.50 s
singing	fs574342	-30 dBFS	quiet+chain	onset 6.77 s	CANDLE OUT at 2.50 s
singing	fs759392	-42 dBFS	quiet	onset 1.68 s	CANDLE OUT at 3.83 s
singing	fs759392	-42 dBFS	quiet	onset 2.68 s	CANDLE OUT at 3.83 s
singing	fs759392	-42 dBFS	quiet	onset 3.05 s	CANDLE OUT at 3.83 s
singing	fs759392	-30 dBFS	quiet	onset 1.67 s	CANDLE OUT at 2.23 s
singing	fs759392	-30 dBFS	quiet	onset 2.68 s	CANDLE OUT at 2.23 s
singing	fs759392	-30 dBFS	quiet	onset 3.15 s	CANDLE OUT at 2.23 s
singing	fs759392	-30 dBFS	quiet	onset 7.33 s	CANDLE OUT at 2.23 s
singing	fs759392	-30 dBFS	quiet	onset 11.77 s	CANDLE OUT at 2.23 s
singing	fs759392	-30 dBFS	loud	onset 1.68 s	CANDLE OUT at 2.27 s
singing	fs759392	-30 dBFS	loud	onset 2.68 s	CANDLE OUT at 2.27 s
singing	fs759392	-30 dBFS	loud	onset 3.05 s	CANDLE OUT at 2.27 s
singing	fs759392	-30 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 2.03 s
singing	fs759392	-30 dBFS	quiet+chain	onset 2.72 s	CANDLE OUT at 2.03 s
singing	fs759392	-30 dBFS	quiet+chain	onset 3.07 s	CANDLE OUT at 2.03 s
singing	fs759392	-30 dBFS	quiet+chain	onset 7.35 s	CANDLE OUT at 2.03 s
singing	fs759392	-30 dBFS	quiet+chain	onset 11.78 s	CANDLE OUT at 2.03 s
singing	fs759392	-30 dBFS	loud+chain	onset 3.52 s	CANDLE OUT at 4.15 s
singing	fs853098	-30 dBFS	quiet	onset 2.40 s
singing	fs853098	-30 dBFS	quiet+chain	onset 2.28 s	CANDLE OUT at 2.83 s
singing	fs853098	-30 dBFS	loud+chain	onset 2.80 s
speech	say-say1	-30 dBFS	quiet	onset 6.93 s
speech	say-say1	-30 dBFS	quiet	onset 10.62 s
speech	say-say1	-30 dBFS	quiet+chain	onset 6.97 s
speech	say-say1	-30 dBFS	quiet+chain	onset 10.63 s
speech	say-say2	-42 dBFS	quiet	onset 7.88 s
speech	say-say2	-42 dBFS	quiet	onset 10.28 s
speech	say-say2	-42 dBFS	quiet	onset 11.28 s
speech	say-say2	-30 dBFS	quiet	onset 7.88 s
speech	say-say2	-30 dBFS	quiet	onset 10.28 s
speech	say-say2	-30 dBFS	quiet	onset 11.28 s
speech	say-say2	-30 dBFS	quiet	onset 12.75 s
speech	say-say2	-30 dBFS	loud	onset 7.88 s
tap	fs148901	-18 dBFS	quiet	onset 1.92 s
tap	fs148901	-18 dBFS	quiet+chain	onset 1.80 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 3.48 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 4.30 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 4.83 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 5.53 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 6.13 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 6.53 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 6.92 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 7.78 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 8.83 s	CANDLE OUT at 2.82 s
tap	fs148901	-18 dBFS	quiet+chain	onset 10.40 s	CANDLE OUT at 2.82 s
tap	fs531501	-30 dBFS	quiet	onset 1.78 s	CANDLE OUT at 3.83 s
tap	fs531501	-30 dBFS	quiet	onset 2.05 s	CANDLE OUT at 3.83 s
tap	fs531501	-30 dBFS	quiet	onset 4.45 s	CANDLE OUT at 3.83 s
tap	fs531501	-30 dBFS	quiet	onset 6.23 s	CANDLE OUT at 3.83 s
tap	fs531501	-30 dBFS	quiet	onset 8.87 s	CANDLE OUT at 3.83 s
tap	fs531501	-30 dBFS	quiet	onset 9.58 s	CANDLE OUT at 3.83 s
tap	fs531501	-30 dBFS	quiet	onset 13.08 s	CANDLE OUT at 3.83 s
tap	fs531501	-18 dBFS	quiet	onset 1.78 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 2.05 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 4.45 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 5.28 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 6.23 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 6.57 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 9.02 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 9.55 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet	onset 13.08 s	CANDLE OUT at 2.72 s
tap	fs531501	-18 dBFS	quiet+chain	onset 2.08 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 2.27 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 2.87 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 3.48 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 5.40 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 5.92 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 7.33 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 7.92 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 9.65 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 10.52 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 11.20 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 12.17 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 12.60 s	CANDLE OUT at 2.57 s
tap	fs531501	-18 dBFS	quiet+chain	onset 13.08 s	CANDLE OUT at 2.57 s
tap	fs586923	-30 dBFS	quiet	onset 6.95 s
tap	fs586923	-30 dBFS	quiet	onset 7.48 s
tap	fs586923	-30 dBFS	quiet	onset 7.98 s
tap	fs586923	-30 dBFS	quiet	onset 8.20 s
tap	fs586923	-30 dBFS	quiet	onset 8.73 s
tap	fs586923	-18 dBFS	quiet	onset 1.72 s
tap	fs586923	-18 dBFS	quiet	onset 6.53 s
tap	fs586923	-18 dBFS	quiet	onset 6.95 s
tap	fs586923	-18 dBFS	quiet	onset 7.97 s
tap	fs586923	-18 dBFS	quiet	onset 8.20 s
tap	fs586923	-18 dBFS	quiet	onset 8.40 s
tap	fs586923	-18 dBFS	quiet	onset 8.73 s
tap	fs586923	-18 dBFS	quiet	onset 9.18 s
tap	fs586923	-18 dBFS	quiet	onset 9.68 s
tap	fs586923	-18 dBFS	quiet	onset 10.28 s
tap	fs586923	-18 dBFS	quiet	onset 10.92 s
tap	fs586923	-18 dBFS	quiet+chain	onset 2.15 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 3.08 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 6.52 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 6.95 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 7.97 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 8.20 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 8.72 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 9.03 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 9.70 s	CANDLE OUT at 7.32 s
tap	fs586923	-18 dBFS	quiet+chain	onset 10.82 s	CANDLE OUT at 7.32 s
tap	fs850807	-18 dBFS	quiet	onset 1.73 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 2.78 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 5.33 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 6.12 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 7.13 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 8.45 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 8.80 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 9.05 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 9.67 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 11.32 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet	onset 12.05 s	CANDLE OUT at 6.38 s
tap	fs850807	-18 dBFS	quiet+chain	onset 1.82 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 2.38 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 3.22 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 4.30 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 4.73 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 5.35 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 6.18 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 7.15 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 8.45 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 8.78 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 9.07 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 9.67 s	CANDLE OUT at 2.85 s
tap	fs850807	-18 dBFS	quiet+chain	onset 10.08 s	CANDLE OUT at 2.85 s
whisper	fs255881	-50 dBFS	quiet	onset 1.73 s
whisper	fs255881	-38 dBFS	quiet	onset 1.87 s
whisper	fs277382	-38 dBFS	quiet	onset 2.37 s
whisper	fs277382	-38 dBFS	quiet+chain	onset 2.50 s
whisper	fs364972	-50 dBFS	quiet	onset 2.18 s
whisper	fs364972	-50 dBFS	quiet	onset 3.73 s
whisper	fs364972	-50 dBFS	quiet	onset 4.05 s
whisper	fs364972	-50 dBFS	quiet	onset 4.33 s
whisper	fs364972	-50 dBFS	quiet	onset 5.50 s
whisper	fs364972	-50 dBFS	quiet	onset 7.47 s
whisper	fs364972	-50 dBFS	quiet	onset 7.75 s
whisper	fs364972	-50 dBFS	quiet	onset 13.37 s
whisper	fs364972	-38 dBFS	quiet	onset 1.82 s
whisper	fs364972	-38 dBFS	quiet	onset 2.00 s
whisper	fs364972	-38 dBFS	quiet	onset 3.58 s
whisper	fs364972	-38 dBFS	quiet	onset 5.47 s
whisper	fs364972	-38 dBFS	quiet	onset 6.15 s
whisper	fs364972	-38 dBFS	quiet	onset 6.43 s
whisper	fs364972	-38 dBFS	quiet	onset 7.47 s
whisper	fs364972	-38 dBFS	quiet	onset 10.33 s
whisper	fs364972	-38 dBFS	quiet	onset 13.37 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 1.80 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 2.00 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 3.57 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 5.47 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 6.15 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 6.45 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 7.47 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 7.75 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 10.33 s	CANDLE OUT at 2.45 s
whisper	fs364972	-38 dBFS	quiet+chain	onset 13.37 s	CANDLE OUT at 2.45 s
whisper	fs369913	-38 dBFS	quiet	onset 1.73 s
whisper	fs369913	-38 dBFS	quiet+chain	onset 2.13 s
whisper	fs369913	-38 dBFS	quiet+chain	onset 2.38 s
wind	fs20108	-40 dBFS	quiet	onset 1.88 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 2.30 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 2.92 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 4.18 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 4.80 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 5.52 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 6.18 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 6.65 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 8.15 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 8.75 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 9.80 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 11.25 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 11.98 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 12.48 s	CANDLE OUT at 3.00 s
wind	fs20108	-40 dBFS	quiet	onset 13.48 s	CANDLE OUT at 3.00 s
wind	fs20108	-28 dBFS	quiet	onset 1.88 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 2.30 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 2.92 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 4.13 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 4.80 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 5.52 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 6.18 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 6.65 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 8.20 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 8.75 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 9.40 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 9.80 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 11.25 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 11.98 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 12.48 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	quiet	onset 13.48 s	CANDLE OUT at 2.38 s
wind	fs20108	-28 dBFS	loud	onset 1.73 s	CANDLE OUT at 2.22 s
wind	fs20108	-28 dBFS	loud	onset 2.32 s	CANDLE OUT at 2.22 s
wind	fs20108	-28 dBFS	loud	onset 3.37 s	CANDLE OUT at 2.22 s
wind	fs20108	-28 dBFS	loud	onset 3.85 s	CANDLE OUT at 2.22 s
wind	fs20108	-28 dBFS	loud	onset 5.07 s	CANDLE OUT at 2.22 s
wind	fs20108	-28 dBFS	quiet+chain	onset 3.52 s	CANDLE OUT at 3.80 s
wind	fs20108	-28 dBFS	quiet+chain	onset 4.92 s	CANDLE OUT at 3.80 s
wind	fs20108	-28 dBFS	quiet+chain	onset 6.88 s	CANDLE OUT at 3.80 s
wind	fs20108	-28 dBFS	quiet+chain	onset 11.42 s	CANDLE OUT at 3.80 s
wind	fs20108	-28 dBFS	quiet+chain	onset 12.12 s	CANDLE OUT at 3.80 s
wind	fs20108	-28 dBFS	quiet+chain	onset 12.85 s	CANDLE OUT at 3.80 s
wind	fs20108	-28 dBFS	loud+chain	onset 1.95 s	CANDLE OUT at 2.53 s
wind	fs20108	-28 dBFS	loud+chain	onset 2.32 s	CANDLE OUT at 2.53 s
wind	fs339943	-40 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.72 s
wind	fs339943	-28 dBFS	quiet	onset 1.70 s	CANDLE OUT at 2.18 s
wind	fs339943	-28 dBFS	loud	onset 2.13 s	CANDLE OUT at 2.62 s
wind	fs339943	-28 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 2.00 s
wind	fs339943	-28 dBFS	loud+chain	onset 1.87 s	CANDLE OUT at 2.25 s
wind	fs339943	-28 dBFS	loud+chain	onset 5.23 s	CANDLE OUT at 2.25 s
wind	fs339943	-28 dBFS	loud+chain	onset 6.02 s	CANDLE OUT at 2.25 s
wind	fs339943	-28 dBFS	loud+chain	onset 9.02 s	CANDLE OUT at 2.25 s
wind	fs339943	-28 dBFS	loud+chain	onset 9.58 s	CANDLE OUT at 2.25 s
wind	fs339943	-28 dBFS	loud+chain	onset 9.90 s	CANDLE OUT at 2.25 s
wind	fs772663	-40 dBFS	quiet	onset 1.68 s	CANDLE OUT at 3.37 s
wind	fs772663	-40 dBFS	quiet	onset 5.65 s	CANDLE OUT at 3.37 s
wind	fs772663	-40 dBFS	quiet	onset 6.15 s	CANDLE OUT at 3.37 s
wind	fs772663	-40 dBFS	quiet	onset 7.83 s	CANDLE OUT at 3.37 s
wind	fs772663	-28 dBFS	quiet	onset 1.68 s	CANDLE OUT at 2.15 s
wind	fs772663	-28 dBFS	quiet	onset 5.65 s	CANDLE OUT at 2.15 s
wind	fs772663	-28 dBFS	quiet	onset 6.17 s	CANDLE OUT at 2.15 s
wind	fs772663	-28 dBFS	quiet	onset 7.83 s	CANDLE OUT at 2.15 s
wind	fs772663	-28 dBFS	loud	onset 1.70 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	loud	onset 2.40 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	loud	onset 3.25 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	loud	onset 6.15 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	loud	onset 7.83 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	loud	onset 12.37 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	quiet+chain	onset 1.70 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 5.35 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 6.47 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 7.40 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 7.85 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 8.33 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 9.13 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 10.82 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	quiet+chain	onset 13.28 s	CANDLE OUT at 1.98 s
wind	fs772663	-28 dBFS	loud+chain	onset 1.70 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	loud+chain	onset 3.38 s	CANDLE OUT at 2.23 s
wind	fs772663	-28 dBFS	loud+chain	onset 4.20 s	CANDLE OUT at 2.23 s
wind	fs787541	-40 dBFS	quiet	onset 1.68 s	CANDLE OUT at 4.73 s
wind	fs787541	-40 dBFS	quiet	onset 8.00 s	CANDLE OUT at 4.73 s
wind	fs787541	-40 dBFS	quiet	onset 8.95 s	CANDLE OUT at 4.73 s
wind	fs787541	-28 dBFS	quiet	onset 1.68 s	CANDLE OUT at 2.48 s
wind	fs787541	-28 dBFS	quiet+chain	onset 1.68 s	CANDLE OUT at 2.05 s
wind	fs787541	-28 dBFS	quiet+chain	onset 6.55 s	CANDLE OUT at 2.05 s
wind	fs787541	-28 dBFS	loud+chain	onset 3.50 s	CANDLE OUT at 4.17 s
wind	fs787541	-28 dBFS	loud+chain	onset 4.20 s	CANDLE OUT at 4.17 s
wind	fs809835	-40 dBFS	quiet	onset 1.72 s	CANDLE OUT at 3.40 s
wind	fs809835	-28 dBFS	quiet	onset 1.73 s	CANDLE OUT at 2.25 s
wind	fs809835	-28 dBFS	loud	onset 1.73 s	CANDLE OUT at 2.27 s
wind	fs809835	-28 dBFS	quiet+chain	onset 1.75 s	CANDLE OUT at 2.03 s
wind	fs809835	-28 dBFS	quiet+chain	onset 11.55 s	CANDLE OUT at 2.03 s
wind	fs809835	-28 dBFS	quiet+chain	onset 12.32 s	CANDLE OUT at 2.03 s
wind	fs809835	-28 dBFS	quiet+chain	onset 12.70 s	CANDLE OUT at 2.03 s
wind	fs809835	-28 dBFS	loud+chain	onset 1.75 s	CANDLE OUT at 2.28 s
wind	fs809835	-28 dBFS	loud+chain	onset 9.53 s	CANDLE OUT at 2.28 s
```