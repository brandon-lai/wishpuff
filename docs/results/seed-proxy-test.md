# Seed proxy (test split)

One real breath per scene, 320 seeds, phone wind. Share = seeds released / 320.

| Category | Level | Room | Chain | Scenes | Median released | Median share | p10 share | p90 share |
|---|---|---|---|---|---|---|---|---|
| blow_close | -16 | quiet | - | 8 | 320 | 100% | 81% | 100% |
| blow_close | -16 | quiet | phone | 8 | 319 | 100% | 88% | 100% |
| blow_close | -16 | loud | - | 8 | 319 | 100% | 78% | 100% |
| blow_close | -16 | loud | phone | 8 | 201 | 63% | 3% | 90% |
| blow_close | -28 | quiet | - | 8 | 220 | 69% | 36% | 81% |
| blow_close | -28 | quiet | phone | 8 | 315 | 98% | 77% | 100% |
| blow_close | -28 | loud | - | 8 | 188 | 59% | 34% | 79% |
| blow_close | -28 | loud | phone | 8 | 156 | 49% | 0% | 71% |
| blow_close | -40 | quiet | - | 8 | 9 | 3% | 0% | 17% |
| blow_close | -40 | loud | - | 8 | 0 | 0% | 0% | 0% |
| blow_far | -16 | quiet | - | 3 | 0 | 0% | 0% | 34% |
| blow_far | -16 | quiet | phone | 3 | 0 | 0% | 0% | 82% |
| blow_far | -16 | loud | - | 3 | 0 | 0% | 0% | 0% |
| blow_far | -16 | loud | phone | 3 | 0 | 0% | 0% | 0% |
| blow_far | -28 | quiet | - | 3 | 0 | 0% | 0% | 0% |
| blow_far | -28 | quiet | phone | 3 | 0 | 0% | 0% | 18% |
| blow_far | -28 | loud | - | 3 | 0 | 0% | 0% | 0% |
| blow_far | -28 | loud | phone | 3 | 0 | 0% | 0% | 0% |
| blow_far | -40 | quiet | - | 3 | 0 | 0% | 0% | 0% |
| blow_far | -40 | loud | - | 3 | 0 | 0% | 0% | 0% |
| breath_deep | -16 | quiet | - | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -16 | quiet | phone | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -16 | loud | - | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -16 | loud | phone | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -28 | quiet | - | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -28 | quiet | phone | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -28 | loud | - | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -28 | loud | phone | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -40 | quiet | - | 8 | 0 | 0% | 0% | 0% |
| breath_deep | -40 | loud | - | 8 | 0 | 0% | 0% | 0% |
| breath_deep | native | quiet | - | 8 | 0 | 0% | 0% | 0% |
| breath_shallow | -16 | quiet | - | 8 | 109 | 34% | 32% | 38% |
| breath_shallow | -16 | quiet | phone | 8 | 218 | 68% | 63% | 72% |
| breath_shallow | -16 | loud | - | 8 | 100 | 31% | 0% | 40% |
| breath_shallow | -16 | loud | phone | 8 | 58 | 18% | 16% | 32% |
| breath_shallow | -28 | quiet | - | 8 | 0 | 0% | 0% | 1% |
| breath_shallow | -28 | quiet | phone | 8 | 212 | 66% | 62% | 70% |
| breath_shallow | -28 | loud | - | 8 | 0 | 0% | 0% | 0% |
| breath_shallow | -28 | loud | phone | 8 | 0 | 0% | 0% | 0% |
| breath_shallow | -40 | quiet | - | 8 | 0 | 0% | 0% | 0% |
| breath_shallow | -40 | loud | - | 8 | 0 | 0% | 0% | 0% |
| breath_shallow | native | quiet | - | 8 | 0 | 0% | 0% | 0% |

## Registered targets (sustained close blows)

| id | rule | measured | verdict |
|---|---|---|---|
| D1 | strong (−16, quiet): median share ≥ 60% and ≥ 50% in ≥ 80% of clips | median 100%, 100% of 8 clips ≥ 50% | PASS |
| D2 | soft (−40, quiet): median share ≤ 15% and ≤ 25% in ≥ 80% of clips | median 3%, 100% of 8 clips ≤ 25% | PASS |
| D3 | same clip, strong minus soft ≥ 35 points in ≥ 80% of pairs | 100% of 8 pairs | PASS |
| D4 | strong in the loud room (−16, loud): median share ≥ 50% | median 100% | PASS |

Soft breaths that released at least one seed: 4 of 8. Median seeds at −28 (moderate, quiet): 220.

Coswara, same person and phone, native level (breathing, not blowing; reported): 8 people; deep released more than shallow in 0, equal in 8 (8 released none either way).

## Must-not sounds (reported)

| Category | Scenes | Scenes releasing any seed | Max released |
|---|---|---|---|
| cough | 74 | 0 | 0 |
| fan | 36 | 9 | 320 |
| laugh | 18 | 3 | 177 |
| music | 18 | 1 | 155 |
| shh | 30 | 0 | 0 |
| singing | 24 | 5 | 258 |
| speech | 148 | 1 | 4 |
| tap | 24 | 7 | 301 |
| vowel | 112 | 0 | 0 |
| whisper | 24 | 2 | 243 |
| wind | 30 | 22 | 320 |

Every must-not scene that released a seed:

- fs235509 (fan) -38 dBFS quiet: 2 seeds, peak wind 0.32
- fs370742 (fan) -38 dBFS quiet: 119 seeds, peak wind 0.48
- fs370742 (fan) -38 dBFS quiet phone: 320 seeds, peak wind 0.97
- fs553745 (fan) -38 dBFS quiet: 67 seeds, peak wind 0.33
- fs553745 (fan) -38 dBFS quiet phone: 311 seeds, peak wind 0.80
- fs573034 (fan) -38 dBFS quiet: 89 seeds, peak wind 0.47
- fs573034 (fan) -38 dBFS quiet phone: 320 seeds, peak wind 0.89
- fs761929 (fan) -38 dBFS quiet: 58 seeds, peak wind 0.37
- fs761929 (fan) -38 dBFS quiet phone: 320 seeds, peak wind 0.86
- fs848268 (laugh) -24 dBFS quiet: 104 seeds, peak wind 0.70
- fs848268 (laugh) -24 dBFS quiet phone: 177 seeds, peak wind 0.90
- fs848268 (laugh) -24 dBFS loud phone: 22 seeds, peak wind 0.58
- fs49536 (music) -32 dBFS quiet phone: 155 seeds, peak wind 0.82
- fs574342 (singing) -30 dBFS quiet phone: 182 seeds, peak wind 0.60
- fs759392 (singing) -30 dBFS quiet: 133 seeds, peak wind 0.70
- fs759392 (singing) -30 dBFS loud: 81 seeds, peak wind 0.59
- fs759392 (singing) -30 dBFS quiet phone: 258 seeds, peak wind 0.97
- fs853098 (singing) -30 dBFS quiet phone: 190 seeds, peak wind 0.82
- say-say2 (speech) -30 dBFS quiet: 4 seeds, peak wind 0.44
- fs148901 (tap) -18 dBFS quiet phone: 105 seeds, peak wind 0.67
- fs531501 (tap) -30 dBFS quiet: 3 seeds, peak wind 0.43
- fs531501 (tap) -18 dBFS quiet: 149 seeds, peak wind 0.73
- fs531501 (tap) -18 dBFS quiet phone: 301 seeds, peak wind 0.94
- fs586923 (tap) -18 dBFS quiet: 93 seeds, peak wind 0.65
- fs586923 (tap) -18 dBFS quiet phone: 138 seeds, peak wind 0.76
- fs850807 (tap) -18 dBFS quiet phone: 77 seeds, peak wind 0.63
- fs364972 (whisper) -38 dBFS quiet: 1 seeds, peak wind 0.38
- fs364972 (whisper) -38 dBFS quiet phone: 243 seeds, peak wind 0.94
- fs20108 (wind) -40 dBFS quiet: 32 seeds, peak wind 0.36
- fs20108 (wind) -28 dBFS quiet: 255 seeds, peak wind 0.76
- fs20108 (wind) -28 dBFS loud: 197 seeds, peak wind 0.67
- fs20108 (wind) -28 dBFS quiet phone: 313 seeds, peak wind 0.98
- fs339943 (wind) -40 dBFS quiet: 67 seeds, peak wind 0.39
- fs339943 (wind) -28 dBFS quiet: 299 seeds, peak wind 0.79
- fs339943 (wind) -28 dBFS loud: 263 seeds, peak wind 0.75
- fs339943 (wind) -28 dBFS quiet phone: 320 seeds, peak wind 1.00
- fs339943 (wind) -28 dBFS loud phone: 275 seeds, peak wind 0.79
- fs772663 (wind) -40 dBFS quiet: 59 seeds, peak wind 0.39
- fs772663 (wind) -28 dBFS quiet: 289 seeds, peak wind 0.77
- fs772663 (wind) -28 dBFS loud: 225 seeds, peak wind 0.74
- fs772663 (wind) -28 dBFS quiet phone: 320 seeds, peak wind 1.00
- fs772663 (wind) -28 dBFS loud phone: 190 seeds, peak wind 0.68
- fs787541 (wind) -28 dBFS quiet: 116 seeds, peak wind 0.48
- fs787541 (wind) -28 dBFS quiet phone: 320 seeds, peak wind 1.00
- fs787541 (wind) -28 dBFS loud phone: 4 seeds, peak wind 0.38
- fs809835 (wind) -40 dBFS quiet: 40 seeds, peak wind 0.34
- fs809835 (wind) -28 dBFS quiet: 254 seeds, peak wind 0.74
- fs809835 (wind) -28 dBFS loud: 251 seeds, peak wind 0.70
- fs809835 (wind) -28 dBFS quiet phone: 320 seeds, peak wind 0.99
- fs809835 (wind) -28 dBFS loud phone: 203 seeds, peak wind 0.60
