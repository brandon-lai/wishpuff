# Sing, then blow (Phase 1 proxy, real Chrome mic path)

**Run:** `tools/chrome/make-sing-attempts.ts`, then `tools/chrome/cake-browser.mjs <preview> /tmp/wp/sing out.json 8,30 --par 2`.

**Setup:**
- Each attempt plays one WAV through Chrome's fake microphone (`--use-file-for-fake-audio-capture=…%noloop`). The run is started by a real CDP tap on the recipient's cake.
- Every run's track label was "Fake Default Audio Input".
- The WAV holds the calibration silence, then talking or singing "Happy Birthday" at a set level, a short pause, and then one real held-out blow: fs272018 at −28 dBFS over a quiet room.
- Ages 8 and 30, each scene run twice. Raw output is in `sing-then-blow.json`.
- **Pass rule (from the brief):** no candle goes out before the blow starts (`leadS`), and the blow that follows clears the cake.

## Results

The "Early outs" column counts candles that went out before the blow started.

| Lead-in (licence) | Level | Age | Early outs | Cleared by the blow |
| --- | --- | --- | --- | --- |
| Speech, counting fast (Coswara) | −30 | 8 / 30 | 0 / 0 | yes, 1 breath, 1.6 / 1.7 s |
| Speech, counting normal (Coswara) | −30 | 8 / 30 | 0 / 0 | yes, 1 breath, 1.5 / 1.7 s |
| Singing, fs338178, children (CC0) | −30 | 8 / 30 | 0 / 0 | yes, 1 breath, 1.4 / 1.7 s |
| Singing, fs338178 | −42 | 8 / 30 | 0 / 0 | yes, 1 breath |
| Singing, fs574342, adult (CC0) | −30 | 8 / 30 | **3 of 8 / 9 of 30** | yes, 1 breath |
| Singing, fs574342 | −42 | 8 / 30 | 0 / 0 | yes, 1 breath |
| Singing, fs759392, three people in a traffic jam (CC BY 4.0) | −30 | 8 / 30 | **2 of 8 / 5 of 30** | yes, 1 breath |
| Singing, fs759392 | −42 | 8 / 30 | 0 / 0 | yes, 1 breath |

## Reading

- **Talking: pass.** It never put out a candle.
- **Singing: a partial fail at close range.**
  - At −30 dBFS, about as loud as the blow itself (singing right into the phone), two of the three singing clips put out some candles. One is a car interior full of engine and road noise, which is broadband wind-like noise.
  - At −42 dBFS (a phone held on the table or at arm's length) none did.
  - This matches the Phase 0 test-round-2 finding, which failed on singing. These clips are in the test split, so the detector was not retuned on them.
- **The blow after singing always worked.**
  - It cleared every cake in one breath, 1.2 to 1.8 s after the breath began.
  - The timing was the same whether or not the singing had raised false onsets first.

**For Brandon's real-phone test:** sing "Happy Birthday" with the phone held at chest height, then blow. If candles go out mid-song, the next tuning target is the singing harmonic rejection: flatness over the low band, measured per 50 ms window.
