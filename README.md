# Wishpuff

A mobile-first website where you blow on your phone and the thing on screen reacts like it's real: birthday candles a friend sent you, or a dandelion clock.

People expect to tap. Blowing works. The goal, from the PRD, is "one moment that feels physically real, done well enough that people send it to someone else".

- **Live:** https://wishpuff.vercel.app
- **Make a cake:** https://wishpuff.vercel.app/make
- **Dandelion:** https://wishpuff.vercel.app/dandelion
- **Detector lab** (for testing on real phones; not linked from the site): https://wishpuff.vercel.app/lab
- **Repo:** https://github.com/brandon-lai/wishpuff
- **Design direction:** [DESIGN.md](DESIGN.md) · **Credits:** [CREDITS.md](CREDITS.md) · **Notices:** [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

## What's built

Phases 0 to 2 of the PRD, in its order. Phase 3 (the sender's ping, cake styles, scheduled links) is out: the PRD decides it "based on Phase 1 share rates", which don't exist yet.

| Phase | What | Where |
|---|---|---|
| 0. Detection spike | One pure detector module, a corpus of 408 openly licensed recordings, a pre-registered gate, and `/lab` | `src/detector/`, `docs/phase0-results.md` |
| 1. Cake | The recipient's cake scene, the create flow, link sharing, hold-to-blow | `/make`, `/cake`, `src/cake/`, `src/make/` |
| 2. Dandelion and link previews | The seed-head scene on the same detector; per-cake preview images | `/dandelion`, `api/og.ts`, `api/cake.ts` |

**Working, and how far it's proven.** Everything in the table above is live. The evidence is real recordings through the real browser path (Chrome's fake microphone fed from a file), not real phones. What only Brandon's phones can show is listed under [Testing on real phones](#testing-on-real-phones).

**Stubbed, on purpose.** `track()` names the PRD's success-metric events and sends nothing (see [Metrics](#metrics-a-seam-that-sends-nothing)).

**Blocked on nobody.** No credentials or accounts are needed. There's no database, no paid service and nothing to sign up for.

## Decisions

### Name: Wishpuff

This answers the PRD's first open question ("Name: Breath, Make a Wish, or something else?").

- Both scenes are wishes made with one puff of breath: birthday candles and a dandelion clock. The name covers both and says what you do.
- "Breath" is crowded with breathing and meditation apps, so people would expect a breathing exercise. breath.vercel.app is taken.
- "Make a Wish" is the Make-A-Wish Foundation's name. makeawish.vercel.app is taken too.
- Checked at 19:05 EST on 5 Dec: GitHub brandon-lai/wishpuff was free, wishpuff.vercel.app returned 404, and web searches found no app, game or site called Wishpuff. Re-checked before creating the Vercel project: still 404, so the production alias is wishpuff.vercel.app.

Every line of copy says Wishpuff, never "Breath".

### /lab shipped first, before any visual work

The PRD wants detection proven on real phones before the visuals. `/lab` went to production as soon as Phase 0 had its evidence, so Brandon could try it on his iPhone and Android while the scenes were built, and paste back numbers with "Copy readings" (numbers only, never audio).

The build didn't wait for him. The scenes read one number (wind, 0 to 1), so the detector can be retuned without touching them, and hold-to-blow covers a microphone that fails.

`/lab` uses the exact detector module the scenes use. It shows the meter, the breath light, each feature live, the measured floor, the gate state, what the browser actually applied (`track.getSettings()`), the sample rate, the audio session and the browser. It has sliders for the main thresholds, and their values go into the copied readings. It's `noindex` and isn't linked from the site.

### Stack: Vite, TypeScript and Three.js, with no UI framework

The PRD pins Vite, TypeScript and Three.js, but not the UI layer.

- **No React and no shadcn.** The scenes are an Experience surface: a full-screen canvas and two or three lines of text. The create form is a handful of native inputs. React and React DOM would add about 45 KB (gzipped) before the cake draws, on a link opened cold from a message on a phone.
- **Native elements for behaviour,** following the build skill's non-React path (craft §11): `<form>` with real validation messages, radio groups, `<input type=range>` on `/lab`, and `<button>`s with `aria-pressed`. Nothing here needs a dialog, menu or popover.
- **One token sheet** (`src/styles/tokens.css`) with the same discipline as a shadcn theme: OKLCH ramps, semantic roles, no literal colour after `:root`.
- **Pinned dependencies,** with `npm audit` run before any code and again after every change: 0 vulnerabilities.

### Open questions from the PRD

**Realistic 3D, or a softer illustrated 2D look?**
Warm, cinematic 3D, short of photoreal. The PRD asks for "warm and a bit cinematic rather than cartoon", and the signature is light: each flame lights the cake and the room, so the room darkens as candles go out. That only reads with real lighting, which a 2D illustration would have to fake candle by candle. The flames, smoke and seeds are shaders and particles, not models, so it stays light enough for a phone.

**Should the sender hear back when the candles are blown out?**
One-way, in v1. Telling the sender needs a backend that stores something per cake, and v1 has none by design: the whole cake lives in its link. The recipient's ending offers "Make one for someone else", which is the pass-along loop the PRD measures. The PRD puts the sender's ping in Phase 3, to be decided on Phase 1's share rates.

**Is the dandelion its own page, or a mode after the cake?**
Its own page, at `/dandelion`, linked from the home page and from the cake's ending. It's a different scene with different light (daylight, not a dark room), no sender and no link to make. Behind a cake, most people would never find it. On its own page it works as a second way in: something to try on yourself before sending a cake.

**Number-shaped candles above a certain age, or always one per year?**
Both, with a sensible default.

- Up to 30, one candle per year by default. That's what a real cake looks like, and up to 30 candles fit and read clearly on a phone.
- From 31, number-shaped candles by default. Fifty candles at phone size are a blur, and putting them out stops feeling like one breath.
- The sender can switch to one per year up to 100, for someone who wants the full blaze. Above 100 it's numbers only, so the scene never draws more than 100 flames.
- Ages run from 1 to 120. Anything else in a hand-made link is clamped.

### Metric targets (proposals)

The PRD sets its targets "after the Phase 0 spike shows what detection can do". These are proposals, from the evidence below, to be confirmed by Brandon's real-phone tests:

| Metric | Proposed target | Why |
|---|---|---|
| Mic permission granted, of recipients who tap | ≥ 70% | One line before the prompt says why and that nothing is recorded. No data exists yet; this is the number to watch first. |
| First-try success: every candle out within 15 s of the first breath, mic users | ≥ 75% | The browser proxy put every candle out within 15 s in 95% of attempts with sustained real blows (100% for strong blows at every age). But the reserve showed short puffs under half a second don't put out a candle, and a first blow at a phone is often a puff. Real phones will also do worse than a file fed to Chrome. |
| Fallback use (hold-to-blow), of recipients | ≤ 20% | Denials, in-app browsers and no-mic laptops all land here. Higher means the mic path is failing. |
| Pass-along: recipients who tap "Make one for someone else" | ≥ 10% | No basis yet. It's what Phase 3 is decided on. |

### Metrics: a seam that sends nothing

`src/track.ts` names every event the PRD's metrics need: `cake_opened`, `mic_allowed`, `mic_denied`, `mic_unavailable`, `in_app_browser`, `fallback_used`, `candles_out`, `candles_out_first_try`, `cake_link_made`, `cake_link_shared`, `cake_link_copied`, `make_another`, `relit` and the dandelion's three. Each is a yes-or-no outcome, never a number read from the audio. `track()` does nothing.

- **Why not Vercel Web Analytics?** It counts page views on the Hobby plan, but custom events need a paid plan, and the events are what the PRD measures. It would also add a third-party script, which the CSP keeps out.
- **To switch it on:** set `send` in `src/track.ts` to post the event name, and nothing else, to a counting endpoint. The smallest one is a Vercel function that increments a counter per event name per day (for example in Vercel KV or Upstash Redis, both with free tiers), and stores no IP, cookie or identifier. Then add the endpoint to the CSP's `connect-src` (it's `'self'` already if the function is on this domain), and update `/privacy`.

### The cake link

```
/cake?to=Maya&age=8&icing=lemon&candles=year#note=Make%20it%20a%20big%20one
```

- **The message is in the fragment** (`#note=`). Browsers never send a fragment to a server, so the message never reaches Vercel's request logs, and it isn't in the preview image.
- **The name, age, icing and candles are in the query,** because link-preview crawlers never see a fragment either, and the preview needs the name. They can appear in the host's request logs. `/privacy` says so.
- **The link is untrusted input,** because anyone can hand-craft one. Names are capped at 32 characters and messages at 140 (counted in graphemes, so an emoji or an accented letter counts as one). Control characters and bidi overrides are stripped. Bad ages are clamped to 1–120. Text is only ever set as text (`textContent`, canvas `fillText`), never as HTML. A URL in a message is shown as plain text, never as a link. A malformed or truncated link shows a friendly page ("This cake didn’t arrive in one piece.") with a way to make one, not a crash.
- **Why not a short ID?** It would need a database, and v1 stores nothing.

### Link previews

`/cake` is rewritten to an edge function (`api/cake.ts`) that serves the same page with a per-cake `og:title` ("A birthday cake for Maya") and `og:image`. The image comes from `api/og.ts`.

- **What's drawn:** a plate rendered from the cake scene itself, in the cake's icing colour, with "Happy birthday, Maya" over it. Never the message.
- **Safe on Brandon's domain:** the name is escaped in the HTML meta and capped at 32 characters in the image, at a size that fits, so nobody can make it render a wall of text. Names in scripts the bundled fonts can't draw (Arabic, Hebrew, CJK) become "Happy birthday to you" in the image, while `og:title` keeps the real name.
- **Rendering:** satori and resvg-wasm, called directly, on Vercel's Node runtime. `@vercel/og` 1.0.3 crashes on load in Node and on the edge (it imports HarfBuzz but doesn't ship its wasm), and 1.0.1 bundles a satori with a known SVG-escaping advisory (GHSA-wx4j-mvgx-mqwp) that user text could reach. Images are 1200×630, cached for a day in browsers and for a year at Vercel's edge.
- The home page and the dandelion have their own static previews.

### The detector

The PRD: "Detection is the whole product: if blowing doesn't work on the first try, nothing else matters." Most of the effort went here.

- **One pure module** (`src/detector/detector.ts`): a dB spectrum frame goes in, features and wind (0 to 1) come out. The browser feeds it from an AnalyserNode (FFT 2048, `smoothingTimeConstant` 0). Node feeds it the same spectrum computed from decoded files with the AnalyserNode's Blackman window and dB scale. The browser path gives the same numbers within a stated tolerance (low band 1.5 dB median, peak wind ±0.03; `docs/results/browser-path.md`).
- **The PRD's three features weren't enough.** On real recordings, talking close to a mic is loud, low and about as flat as a blow: it put out a candle in 172 of 280 talking scenes. The detector now adds a small logistic shape score over flatness and eight band levels (fitted on the tuning split only) and a voice veto for harmonic frames. Talking went to zero, at a cost of about two loud-room blows in eleven on the tuning split.
- **Calibration:** one second of silent listening after permission measures the room's floor. A very loud floor changes the hint to "Get a little closer."
- **Strength** is anchored to an absolute level as well as the floor, so a soft breath and a strong one land in different ranges in a quiet room (about 0.2 and 0.94), instead of both saturating.
- **Requested processing:** echoCancellation, noiseSuppression and autoGainControl all false. Chrome and Firefox honour all three. WebKit has no constraints for noise suppression or auto gain, so iPhone Safari may process the voice anyway; `/lab` shows what each browser applied.

Full rounds, including every failure: [docs/phase0-results.md](docs/phase0-results.md).

### The self-feedback trap

Echo cancellation is off, and on a phone the speaker sits next to the mic. The app's own whoosh is broadband noise, which is what the detector hunts for.

- Every app sound is synthesised and double high-passed at 2.4 kHz, above the detector's 80–1000 Hz band, and kept quiet.
- Nothing plays during calibration.
- While a sound plays, the detector raises its wind reference by up to 8 dB (`setAppSound`).
- **Tested:** 108 scripted runs mixing the app's sounds into quiet and loud rooms, up to −12 dBFS, plain, through a phone-like chain and through a clipping "speaker", triggered nothing. 80 loop runs, where every onset fires another whoosh 80 ms later, never sustained themselves (`docs/results/feedback.md`).

### iPhone

- The AudioContext is created and resumed synchronously inside the tap, before any `await`.
- The Audio Session API: the page sets `navigator.audioSession.type = 'play-and-record'` in the same tap, so iOS doesn't switch the session (and duck or reroute page audio) the moment the mic opens. `/lab` reports the session type.
- **Which edge:** iPhones have microphones at the bottom edge, by the front camera and by the rear camera. The bottom one is the default for recording, so the hint says "Blow toward the bottom of your phone", with an arrow at the bottom edge. This is the first thing to check on a real iPhone at `/lab` (see below).

### In-app browsers and missing microphones

- **Detected by user agent** (Instagram, Facebook, Messenger, TikTok, Snapchat, X, LinkedIn, Pinterest, the Google app, LINE, WeChat, KakaoTalk, Discord, Slack, and generic Android and iOS web views), **and by behaviour:** no `mediaDevices`, or a denial that comes back too fast for a person to have seen a prompt.
- **Android:** an "Open in Chrome" button with an `intent://` link that keeps the whole cake link, message included.
- **iOS:** "Open this cake in Safari: tap the ··· or share button, then Open in Safari."
- **No mic, or permission denied:** the scene still works. Press and hold anywhere, or hold Space or Enter on the "Hold to blow" button. Strength rises the longer you hold. "Try the mic again" sits underneath. Someone who can't blow can always finish.

### Lighting and low-end phones

A phone can't afford one real light per candle at 100 candles. Each flame is an instanced shader billboard with an additive glow; the cake and the room are lit by one point light at the centroid of the lit flames, whose brightness follows how many are lit and how they flicker. No realtime shadows.

Low-end mode (four cores or fewer, 3 GB or less memory, or a frame watcher that sees frames slower than 25 ms) caps the pixel ratio at 1.25, and drops antialiasing, glow, the frosting bump map, two-thirds of the smoke and 140 of the 320 seeds. Details in [DESIGN.md](DESIGN.md).

### Sound and vibration

Quiet room tone, a soft whoosh as seeds leave, and a chime when the lights come up, all synthesised, all above 2.4 kHz, none during calibration. On Android, an 80 ms vibration when the last candle goes out; skipped silently where `navigator.vibrate` doesn't exist.

### Privacy

- The detector reads loudness numbers per frequency band, frame by frame, and throws them away. No audio is recorded, stored or sent. The permission explainer ("Wishpuff uses your mic to hear you blow. Nothing is recorded.") and the footer say so, and `/privacy` explains it in full.
- **Headers:** a Content-Security-Policy that allows only the site itself (no third-party scripts, no inline scripts), and `Permissions-Policy: microphone=(self)` (camera, location and screen capture off).
- **No cookies, no analytics, no third-party requests.**

## Evidence

All proxies use real recordings, split by source before any tuning, with the pass rules committed before scoring ([docs/preregistration.md](docs/preregistration.md)).

Every file below is in `docs/results/`. "Real Chrome" means Chrome's fake microphone fed from a recording (`--use-file-for-fake-audio-capture`), started by a real tap over CDP. Every run checked that the track was the fake device, never this Mac's microphone.

**The corpus.** It holds 408 clips: 202 from Freesound (CC0 and CC BY only, fetched without an account), 196 from Coswara (people recording breathing, coughs, counting and vowels on their own phones; CC BY 4.0), and 10 macOS `say` voices for extra talking. Synthetic clips only add to the real ones. It was split by source and speaker into tune, test and reserve sets before any scoring. The audio stays out of the repo; the manifest is `docs/corpus-manifest.csv`, and the sources are in [CREDITS.md](CREDITS.md). **There's little real blowing audio:** 11 close blows in tuning, 8 in test and 4 in reserve. So Brandon's real-phone test on `/lab` carries Phase 0, as the brief says it should.

### Phase 0: detection (pre-registered gate)

| Round | Blows | False triggers that put out a candle | Verdict |
|---|---|---|---|
| Test round 1 (detector v1) | All blow rules pass on unseen clips | Group "Happy Birthday" singing in 11 of 24 scenes | FAIL, fixed with a voice veto |
| Test round 2 (v2, frozen and shipped) | 100% of close blows, strong and moderate, both rooms, through a phone-like chain; strength rises with effort | Talking 0 of 148, vowels 0 of 112, coughs 0 of 74. **Still fails:** singing 6 of 24, tapping 6 of 24, whisper 1 of 24, music 1 of 18 | FAIL, recorded. No more test rounds |
| **Reserve, scored once at the end** | 3 of 4 strong close blows in a quiet room; **short puffs under half a second never fill a meter**; a moderate blow over a loud restaurant is marginal | Same pattern as round 2: talking, vowels and coughs 0; singing 5 of 48, tap 5 of 18, whisper 4 of 12, music 1 of 12 | **FAIL** ([reserve.md](docs/results/reserve.md)) |

- **The browser path matches Node** within the stated tolerance on all 12 scenes ([browser-path.md](docs/results/browser-path.md)). With Chrome's own noise suppression and auto gain turned on, every blow is still detected. But AGC lifts a soft blow's wind from about 0.33 to 0.83, so a browser that ignores the request flattens soft against strong.
- **The PRD's done-when for Phase 0** is "talking and tapping don't trigger". Talking passes. Tapping doesn't on the corpus: a sharp knock on a desk next to the mic reads as a short burst of wind. In the cake, those onsets are short, so most bend a flame without putting it out, but 5 to 6 scenes in 18 to 24 did put out a candle. That's a known weakness to check on real phones.
- **The feedback trap:** 108 scripted runs mixing the app's own sounds into the mic triggered nothing, and 80 loop runs never sustained themselves ([feedback.md](docs/results/feedback.md)).

### Phase 1: the cake

| Check | Result | File |
|---|---|---|
| First try on the real browser path: six held-out blows chained into attempts, ages 1, 8, 30 and 80, 215 runs | **94.9%** with every candle out within 15 s of the first breath; median one breath; at most four. Strong blows: 100% at every age, quiet room. All seven misses are one breathy clip at −28 dBFS | [cake-browser.md](docs/results/cake-browser.md) |
| Nearest-the-bottom candles go out first | 215 of 215 runs | same |
| A short soft breath bends the flames and lets them recover | 3 puffs bent the flames without putting any out; meters drained back to zero | [cake-rules.md](docs/results/cake-rules.md) |
| Smoke and the dark beat | Smoke 2.97 s; dark beat 1.20 s; the room reaches full light 1.13 s later (a 1.4 s ease-out whose tail is invisible). Under reduced motion it's the same moment, slower (1.75 s of a 2.2 s ease) | [hold-ending-inapp.md](docs/results/hold-ending-inapp.md) |
| Sing, then blow | Talking never put out a candle. Children's singing didn't either. **Partial fail:** close adult singing at −30 dBFS put out 2 to 9 candles before the blow. The blow that follows always cleared the cake in one breath | [sing-then-blow.md](docs/results/sing-then-blow.md) |
| Unaided: two fresh subagents shown the recipient's screens one at a time | Both tapped, allowed the mic, and blew toward the bottom without help; denied, both used Hold to blow | [subagent-tests.md](docs/results/subagent-tests.md) |
| Hold-to-blow, mic denied and no mic, by touch, mouse and keyboard | Every run finished in 3.3–3.5 s with one hold. "Try the mic again" starts listening when a mic appears | [hold-ending-inapp.md](docs/results/hold-ending-inapp.md) |
| The create flow | 0.55–0.65 s scripted, about 21 s for a person (keystroke model). The share sheet opened inside the tap; the desktop copy fallback works. Every field round-trips, including accents, emoji, Arabic, Hebrew, CJK, a 140-character message and ages −5, 1, 100, 101, 120, 9999 and "abc" | [make-flow.md](docs/results/make-flow.md) |
| After the review moved the candle ring half a step (so no candle stands on the name), offline reruns | Nearest-first still 100%. By age, done within 15 s moved by at most one attempt in 88. Voice put no candle out in 48 of 52 runs (49 before), and the blow that followed finished in 51 of 52 (52 before). The 215-run browser figure above predates the change | [cake-proxy-test-ring2.md](docs/results/cake-proxy-test-ring2.md), [cake-rules-ring2.md](docs/results/cake-rules-ring2.md) |
| Untrusted links | Text is set only as text; lengths are capped; ages clamped; URLs stay plain text; malformed and truncated links show a friendly page | same, `tests/link.test.ts` |

### Phase 2: the dandelion and previews

| Check | Result | File |
|---|---|---|
| Soft against strong seeds, real Chrome, 8 held-out blows | A soft breath (−40 dBFS) freed a median of 7.5 of 320 seeds (0–58). A strong one (−16) freed 310. Moderate breaths sat in between, at 31–54%. Every pre-registered target passed | [seed-browser.md](docs/results/seed-browser.md) |
| Blind pairs: fresh subagents shown frame strips in random order | 5 of 5 picked the stronger breath (one soft and one strong strip, judged five times) | [subagent-tests.md](docs/results/subagent-tests.md) |
| Per-cake previews | 1200×630, name only, never the message; escaped and capped; viewed by eye | `docs/results/img/`, `tests/preview.test.ts` |

### The whole build

| Check | Result |
|---|---|
| Privacy: every network request from the tap to the end, cake and dandelion, through CDP | After the tap, one request: the favicon (a GET with no body). Nothing carries audio or readings, and nothing goes to a third party ([privacy-net.json](docs/results/privacy-net.json)) |
| Frame time with a real GPU, 390×844 at 3×, three runs each at load average about 5 | 100 candles mid-blow: median 1.2 ms. Low-end mode: 0.8 ms. The dandelion with every seed in the air: 1.1 ms ([gpu-timing.json](docs/results/gpu-timing.json)) |
| Contrast | DOM: 0 failures, the lowest pair 9.44:1. Text over the canvas, measured on the rendered pixels, 243 runs: 0 failures, the lowest 10th-percentile pixel 6.89:1 ([canvas-contrast.md](docs/results/canvas-contrast.md)) |
| Keyboard | Every stop is named and shows a ring, on every route ([keyboard.md](docs/results/keyboard.md)) |
| Motion scan (transitions-agent 0.11.2) | 100 of 100 ([motion-scan.json](docs/results/motion-scan.json)) |
| Platforms | Chrome desktop and Android emulation; Firefox 159 and WebKit 27.2 through Playwright; Safari in the iOS 26.3 and 18.1 Simulators. Each proves something different, and only a real phone proves the mic ([platforms.md](docs/results/platforms.md)) |
| Vibration | `navigator.vibrate(80)` called once, as the last candle goes out; a browser without it still finishes ([vibrate.json](docs/results/vibrate.json)) |
| Screen readers (Firefox, mic denied) | Each panel change is announced once through the live region, and focus moves to the new panel, never onto a button a held Space could press. One Tab reaches Hold to blow ([a11y-announce.json](docs/results/a11y-announce.json)) |
| Fresh-eyes review (no-history reviewer, two rounds) | Round 1: `fix`, with one HIGH (panel changes weren't announced and focus was lost) and nine MEDIUM and LOW items. All were fixed in one batch. Round 2: `ship`. Still open: on cakes with many candles, the front row still crosses the piped name. Real candles do the same |

### Bugs the renders and runs found

1. **Talking put out candles.** Close talking is loud, low and about as flat as a blow. It put out a candle in 172 of 280 tuning scenes. I added a shape score and a voice veto.
2. **Safari sent to Safari.** Any iOS refusal without a prompt went to the in-app screen, so Safari with its mic set to Deny said "Open in Safari". Now only known in-app browsers get that screen.
3. **The Android "Open in Chrome" link dropped the message** (`#note=`).
4. **An unnamed web view's title began in lower case.**
5. **The ending's words sat on the cake.** At 390 "Happy birthday" and the message covered the plate's rim, and at 1440 the whole cake. While the room is dark, the scene now lifts the cake (and on wide screens pulls back) to leave room.
6. **Three dandelion bugs:** the seed quads were culled (their basis was a reflection, so they wound clockwise); a negative first frame time ran the simulation backwards and bared the head with no wind; and the text scrim sat under the canvas on both scenes.
7. **A dead end on desktop.** With the mic API missing, Firefox was told to open the cake in Firefox. Now it names the browser and points at its site settings.
8. **Squashed scenes on iOS Safari.** The Simulator showed the cake and the dandelion drawn squashed when Safari's toolbar settled without a resize event. Both scenes now watch their canvas with a ResizeObserver.
9. **A hover that snapped:** the quiet buttons' underline colour wasn't in the transition.
10. **Silent panel changes.** The review found that a screen reader heard nothing when the mic was refused and the scene switched to hold-to-blow, and focus fell to the page. Now each new panel's text is announced, and focus moves to the panel.
11. **A heading lost at 400% zoom.** At 320×180 the start panel's heading sat above the top of the view. On short screens the text layer now scrolls.

## Testing on real phones

What a file fed to Chrome can't show, and what to check, in order:

1. **iPhone Safari at `/lab`.** Does a normal blow at the bottom edge light the breath light, and does talking leave it off? Compare blowing at the bottom edge against the top edge. Read "Applied" for what Safari did with the processing request. Tap "Copy readings" and paste them back.
2. **Android Chrome at `/lab`,** the same.
3. **A laptop at `/lab`,** blowing at the screen.
4. **The cake:** make one at `/make`, send it to yourself, and blow it out cold. Ten people doing that unaided is the PRD's Phase 1 done-when.
5. **The dandelion:** a soft breath should loosen a few seeds, a strong one most.
6. **Instagram's and iMessage's in-app browsers:** open a cake link from each.
7. **The detector's known weak spots,** from the corpus. Does one short puff put out a candle? (The reserve says no.) Does a moderate blow in a noisy room? Does tapping the phone or the table next to it, or singing "Happy Birthday" close to it, put any out?

## Development

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # vitest: detector, link and preview
npm run build      # type-check and build to dist/
```

- `tools/corpus/` scores the detector over the corpus in Node; `tools/chrome/` drives real Chrome over CDP with its fake microphone. The corpus audio is kept out of the repository; `docs/corpus-manifest.csv` lists every clip.
- Deploys happen on push to `main` (Vercel, git-connected).
