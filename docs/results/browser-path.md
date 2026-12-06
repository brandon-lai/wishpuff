# Browser path: real Chrome mic vs the Node harness

Twelve test-split scenes (tools/chrome/render-scenes.ts) played through Chrome 158's fake microphone (`--use-file-for-fake-audio-capture=<wav>%noloop`, track label checked as "Fake Default Audio Input" on every run) into the real /lab page, started by a real tap through CDP. The page logs the detector's numbers per frame (/lab?log); the same WAV goes through the Node harness (tools/corpus/run.ts), and the two frame streams are aligned by the best lag on lowDb.

Chrome reports the device at 44100 Hz and the AudioContext runs at 48000 Hz, so the browser path includes a resample the Node path does not, and its own one-second calibration starts wherever the tap lands in the file.

**Stated tolerance (processing off):** per-frame lowDb within 1.5 dB at the median and 4 dB at p90, flatness within 0.06 at the median and 0.16 at p90, peak wind within 0.03, and the same detected / not-detected outcome per scene. All twelve scenes meet it. Onset counts differ on two scenes (01: 3 vs 1, 07: 3 vs 2): the extra browser onsets split one breath into two where wind hovers at the gate; neither changes the outcome.

## Processing off (what Wishpuff asks for)

getSettings: {"echoCancellation":false,"noiseSuppression":false,"autoGainControl":false,"voiceIsolation":false}

| Scene | lowDb abs diff, median / p90 (dB) | flatness abs diff, median / p90 | onsets, browser / node | peak wind, browser / node |
|---|---|---|---|---|
| 00-blow_close-quiet-fs187816--40 | 0.44 / 2.17 | 0.032 / 0.109 | 2 / 2 | 0.332 / 0.332 |
| 01-blow_close-loud-fs272018--40 | 0.74 / 1.8 | 0.056 / 0.151 | 3 / 1 | 0.454 / 0.431 |
| 02-blow_far-quiet-fs166126--40 | 0.25 / 1.01 | 0.013 / 0.053 | 0 / 0 | 0 / 0 |
| 03-blow_close-quiet-chain-fs585864--28 | 0.22 / 1.02 | 0.02 / 0.075 | 1 / 1 | 0.999 / 1 |
| 04-speech-quiet-cwGzhrTQ-counting-fast--30 | 0.87 / 3.77 | 0.036 / 0.103 | 0 / 0 | 0 / 0 |
| 05-speech-loud-cwGzhrTQ-counting-normal--30 | 0.12 / 0.55 | 0.013 / 0.052 | 0 / 0 | 0 / 0 |
| 06-singing-quiet-fs338178--30 | 0.59 / 2.68 | 0.037 / 0.104 | 0 / 0 | 0 / 0 |
| 07-tap-quiet-fs148901--18 | 0.22 / 0.96 | 0.017 / 0.061 | 3 / 2 | 0.4 / 0.395 |
| 08-music-loud-fs321146--32 | 0.24 / 1.04 | 0.025 / 0.092 | 0 / 0 | 0 / 0 |
| 09-whisper-quiet-fs255881--38 | 1.21 / 3.48 | 0.057 / 0.146 | 0 / 0 | 0 / 0 |
| 10-cough-quiet-cwGzhrTQ-cough-heavy--22 | 1.16 / 3.14 | 0.046 / 0.126 | 0 / 0 | 0 / 0 |
| 11-blow_close-quiet-fs689639--40 | 0.39 / 1.69 | 0.023 / 0.088 | 1 / 1 | 0.414 / 0.414 |

## Chrome's own processing on (a browser that ignores the request)

/lab?processing asks for echoCancellation, noiseSuppression and autoGainControl all true. getSettings: {"echoCancellation":true,"noiseSuppression":true,"autoGainControl":true}

| Scene | lowDb abs diff, median / p90 (dB) | flatness abs diff, median / p90 | onsets, browser / node | peak wind, browser / node |
|---|---|---|---|---|
| 00-blow_close-quiet-fs187816--40 | 5.64 / 14.77 | 0.059 / 0.148 | 3 / 2 | 0.834 / 0.332 |
| 01-blow_close-loud-fs272018--40 | 6.97 / 14.42 | 0.076 / 0.188 | 2 / 1 | 0.93 / 0.431 |
| 02-blow_far-quiet-fs166126--40 | 4.09 / 7.66 | 0.054 / 0.152 | 0 / 0 | 0 / 0 |
| 03-blow_close-quiet-chain-fs585864--28 | 8.23 / 11.83 | 0.046 / 0.132 | 1 / 1 | 1 / 1 |
| 04-speech-quiet-cwGzhrTQ-counting-fast--30 | 7.71 / 13.49 | 0.038 / 0.117 | 0 / 0 | 0 / 0 |
| 05-speech-loud-cwGzhrTQ-counting-normal--30 | 7.47 / 14.66 | 0.084 / 0.183 | 0 / 0 | 0 / 0 |
| 06-singing-quiet-fs338178--30 | 9.56 / 14.37 | 0.034 / 0.094 | 0 / 0 | 0 / 0 |
| 07-tap-quiet-fs148901--18 | 6.5 / 13.73 | 0.057 / 0.162 | 9 / 2 | 0.437 / 0.395 |
| 08-music-loud-fs321146--32 | 5.32 / 12.82 | 0.097 / 0.218 | 0 / 0 | 0 / 0 |
| 09-whisper-quiet-fs255881--38 | 6.66 / 14.7 | 0.07 / 0.187 | 0 / 0 | 0 / 0 |
| 10-cough-quiet-cwGzhrTQ-cough-heavy--22 | 7.62 / 11.6 | 0.064 / 0.159 | 0 / 0 | 0 / 0 |
| 11-blow_close-quiet-fs689639--40 | 6.82 / 15.87 | 0.066 / 0.191 | 2 / 1 | 0.899 / 0.414 |

**What survives:** every blow the Node path detects is still detected (5 of 5 detected blow scenes; the far blow 02 is missed on both paths). Chrome's noise suppression does not remove breath, and AGC lifts wind 2–2.5× on soft blows (0.33 → 0.83), so a processing browser makes soft breaths read as strong ones: strength tracking is compressed. Speech, singing, music, whisper and cough stay at zero onsets. The cost is tapping: AGC pumps handling noise, 9 onsets vs 2. Short taps still do not reach a candle-out (onset ≠ candle), but this is the platform risk the PRD names, and it is why hold-to-blow exists.

## Firefox and WebKit (Playwright 1.65.1)

Raw output: [engines.json](engines.json), from tools/chrome/engines.mjs.

- **Firefox 159** with `media.navigator.streams.fake` (its fake device, labelled "Default Audio Device"; no real device is opened): getSettings reports echoCancellation, noiseSuppression and autoGainControl all **false**, mono, AudioContext 48 kHz. The detector calibrated and stayed idle on the fake tone.
- **WebKit (Safari 27.2 engine)**: getUserMedia was **not** called. Playwright's WebKit has no mock-capture switch reachable from its public API, and granting it the microphone could open this Mac's real one. getSupportedConstraints lists `echoCancellation` but **not** `noiseSuppression` or `autoGainControl`, so Safari cannot even be asked to turn those off, and `navigator.audioSession` exists. What iOS actually applies is for Brandon's phone on /lab, whose "Copy readings" includes getSettings.
