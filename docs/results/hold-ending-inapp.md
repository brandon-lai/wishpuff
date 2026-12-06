# Hold-to-blow, the ending, and in-app browsers (Phase 1 proxies, real Chrome)

**Scripts:**
- `tools/chrome/hold-matrix.mjs`
- `tools/chrome/ending-inapp.mjs`

Both ran at 390×844 on the real GPU path, driven by real CDP input. Raw output is in `hold.json` and `ending-inapp.json`.

## Hold-to-blow

Each run used one hold of 2.5 s.

| Mic | Input | Age | Screen line | Holds | Tap → done |
| --- | --- | --- | --- | --- | --- |
| Denied (`--deny-permission-prompts`) | Touch | 8 | "The mic is blocked. Press and hold anywhere to blow." | 1 | 3.4 s |
| Denied | Mouse | 8 | same | 1 | 3.3 s |
| Denied | Keyboard (1 Tab to Hold, then Space) | 8 | same | 1 | 3.3 s |
| No mic (`NotFoundError`) | Touch | 8 | "No microphone found. Press and hold anywhere to blow." | 1 | 3.4 s |
| No mic | Mouse | 8 | same | 1 | 3.3 s |
| No mic | Keyboard | 8 / 30 / 80 | same | 1 | 3.3 / 3.5 / 3.5 s |

- Every run reached the "Happy birthday" screen, so someone who can't blow can still finish.
- **Try the mic again:**
  - With no mic and then a mic plugged in, it started listening on Chrome's fake device: the state went to `blow`.
  - With the mic denied, it stayed on hold-to-blow, as it must. The browser won't ask again, so the line can't help there.

## The ending

The run used no mic, a mouse hold, age 8, and per-frame sampling inside the page.

| | Normal | Reduced motion |
| --- | --- | --- |
| Smoke after the last flame goes out | 2.97 s | 3.12 s |
| Dark beat (all out → lights up) | 1.20 s | 1.20 s |
| Room ramps up to full | 1.13 s | 1.75 s |
| Message appears after the lights come up | 0.64 s | 1.00 s |
| Screen-reader announcement | "Happy birthday, Sam. Have a lovely day" | same |

- **PRD:** smoke rises for 2 to 3 s, and the room is dark for about a second. Both hold.
- **Reduced motion:** the moment is the same; the ramp is gentler and slower.

## In-app browsers

Each case was tested by user agent and by behaviour: a refusal with no prompt, or no `mediaDevices` at all.

| User agent | Behaviour | Screen |
| --- | --- | --- |
| Instagram on iOS | Blocked / no mediaDevices | "Instagram can't hear you blow." + "Open this cake in Safari: tap the ··· or share button, then Open in Safari." |
| Instagram on Android (`; wv)`) | Blocked / no mediaDevices | "Instagram can't hear you blow." + "Open in Chrome", an `intent://` link carrying `#note=` |
| Unnamed iOS WKWebView (no `Safari/`) | Blocked / no mediaDevices | "This app can't hear you blow." + Open in Safari |
| Safari on iOS | Blocked (site mic set to Deny) | Hold-to-blow: "The mic is blocked…" + "Opened this from an app? Open it in Safari to use the mic." |
| Safari on iOS | No mediaDevices | Hold-to-blow: "This browser can't use the mic…" |

Every in-app screen keeps "Press and hold to blow instead".

## Bugs this run found (fixed in the same commit)

1. **Safari sent to Safari.**
   - The old rule sent any iOS refusal-without-prompt to the in-app screen, so someone in Safari with the site's mic set to Deny was told to "Open this cake in Safari".
   - Headless Chrome with touch emulation reports itself as an iPad, which is how it showed up.
   - Now only a known in-app browser gets that screen.
2. **A lowercase title.** An unnamed web view read "an app can't hear you blow."
3. **The intent link dropped the message.** Android's "Open in Chrome" link lost the `#note=` fragment. It was found earlier, fixed in `chromeIntent`, and is covered by a test.
