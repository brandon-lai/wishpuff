# Wishpuff

A mobile-first website where you blow on your phone and the thing on screen reacts like it's real: birthday candles a friend sent you, or a dandelion clock.

Live: https://wishpuff.vercel.app · Detector lab: https://wishpuff.vercel.app/lab

> Build in progress. Phase 0 (the detection spike) is live at /lab; the cake and the dandelion follow.

## Decisions

### Name: Wishpuff
- Both scenes are wishes made with one puff of breath: birthday candles and a dandelion clock. The name covers both and says what you do.
- "Breath" is crowded with breathing and meditation apps, so people would expect a breathing exercise, and breath.vercel.app is taken.
- "Make a Wish" is the Make-A-Wish Foundation's name, and makeawish.vercel.app is taken.
- Checked 5 Dec 19:05 EST: GitHub brandon-lai/wishpuff free, wishpuff.vercel.app 404, no app or site called Wishpuff. Re-checked before creating the Vercel project: still 404.

### /lab ships first, before any visual work
The PRD wants detection proven on real phones before the visuals. Shipping /lab as soon as Phase 0 had its evidence lets Brandon try it on his iPhone and Android while the scenes are built, and paste back numbers with "Copy readings" (numbers only, never audio). The build doesn't wait for him: the scenes read one number (wind 0–1), so the detector can be retuned without touching them, and hold-to-blow covers a microphone that fails.

The Phase 0 evidence is in [docs/phase0-results.md](docs/phase0-results.md).
