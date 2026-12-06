# Wishpuff: build report

## 1. URLs

- **Live:** https://wishpuff.vercel.app. The production alias was still free when I re-checked it before creating the project.
- **Make a cake:** https://wishpuff.vercel.app/make
- **Dandelion:** https://wishpuff.vercel.app/dandelion
- **Detector lab,** for Brandon's real-phone test (noindex, not linked): https://wishpuff.vercel.app/lab
- **Repo:** https://github.com/brandon-lai/wishpuff (public, `main`). Every deploy comes from a push.

## 2. Working, and what's stubbed

**Live: Phases 0 to 2 of the PRD.**
- The shared detector and /lab
- The cake: create flow, share sheet or copy link, the recipient's scene, the ending, Relight and Make one, and hold-to-blow
- The dandelion
- Per-cake link previews (`/api/og`, 1200×630, the name only)

All of it is proven through real recordings played through Chrome's fake microphone, plus Firefox, WebKit and the iOS Simulator. None of it has been tested on a real phone yet.

**Stubbed on purpose:** `track()` in `src/track.ts` names every metric event and sends nothing. The README's Metrics section says what would switch it on. Vercel custom events need a paid plan.

**Out of scope:** Phase 3 (the sender's ping, cake styles and scheduled links).

## 3. Blocked on credentials

Nothing. There's no database, no paid service and no account anywhere.

## 4. The PRD's open questions

| Question | Answer shipped |
|---|---|
| Name | **Wishpuff.** It covers both scenes. "Breath" reads as a breathing app, and "Make a Wish" is the foundation's name. |
| Realistic 3D or illustrated 2D | Warm, cinematic 3D, short of photoreal. Real lighting is what makes the room go dark as candles go out. |
| Should the sender hear back | One-way in v1, because there's no backend. "Make one for someone else" is the pass-along loop. |
| Dandelion: own page or a mode | Its own page, `/dandelion`, linked from home and from the cake's ending. |
| Number candles | One candle per year up to 30. Number candles from 31. The sender can choose one per year up to 100. Ages are clamped to 1–120. |
| Metric targets | Proposed: mic permission ≥70%, first try ≥75%, fallback ≤20%, pass-along ≥10%. The README gives the evidence for each. |

## 5. Design, contrast, review

**Direction:** a lights-off dining room lit only by the candles.
- **Colour:** near-black umber with one flame-amber accent.
- **Signature:** the last flame goes out, smoke curls up, about a second of dark, then the lights come up with "Happy birthday, [name]".
- **The dandelion** is the daylight counterpart.

**Lowest contrast:** 9.44:1 in the DOM. Text over the canvas, taken from the rendered pixels, has a 10th-percentile pixel at 6.89:1. Zero failures on every route at 390, 768 and 1440.

**Fresh-eyes review:**
- **Round 1: `fix`.** One HIGH: panel changes weren't announced and focus was lost. It also listed nine MEDIUM and LOW items. All were fixed in one batch.
- **Round 2: `ship`.**
- **Still open (LOW):** on cakes with many candles, the front row still crosses the piped name, as real candles do.

**Marked slots:** none. All copy is final, and the app shows no invented numbers.

## 6. Detection: the honest part

The Phase 0 gate was pre-registered and scored on a test set, then once on a reserve. **It FAILED both times**, and it wasn't tuned again after either.

**What works:**
- Talking (0 false onsets in 148 scenes), vowels and coughs never trigger it.
- Sustained blows are detected in quiet and loud rooms, through a phone-like chain and through Chrome's own noise suppression and AGC.
- Strength rises with effort.
- The feedback trap never fired: 0 onsets in 108 runs, and no loop in 80.

**What fails:**
- **Tapping:** 5 to 6 in 18 to 24 scenes put a candle out.
- **Close adult singing**
- **Some whispering**
- **One music clip**
- **Short puffs under half a second** never put out a candle. That's why the first-try target is 75%, not 95%.

On the browser path, 94.9% of 215 attempts put every candle out within 15 s. That figure predates the review's candle-ring tweak; the offline reruns after it moved by at most one attempt.

**Phase 0 is carried by Brandon's test on /lab** on real phones. The README's "Testing on real phones" section has the list, including which edge to blow at on iPhone.

## 7. Platforms

`docs/results/platforms.md` says exactly what each check proves:
- Chrome desktop and Android emulation
- Firefox 159 and WebKit 27.2 through Playwright
- Safari in the iOS 26.3 and 18.1 Simulators, for layout, the in-app screen and no mic only. The real microphone was never touched.

Only a real phone can show what iOS voice processing does to breath, and the phone's real mic position.

## 8. Privacy

- **Network:** from the tap to the end, the only request is the favicon. Nothing carries audio or readings.
- **Headers:** the CSP allows `'self'` only, and Permissions-Policy limits `microphone` to `self`.
- **Analytics:** the metric events are yes-or-no outcomes and are not sent yet.
