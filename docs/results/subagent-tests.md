# Fresh-subagent tests (no conversation history)

## Unaided recipient walk (Phase 1 proxy for "first try, unaided")

Two fresh agents saw the recipient's 390-wide screens one at a time and said what they would physically do next, before opening the next screen. Screens: start (dim room, "Make a wish, then tap to start"), the explainer before the permission dialog, the hint with its arrow, the lights-up ending, and the mic-denied hold screen.

| Step | Agent 1 | Agent 2 | Pass |
|---|---|---|---|
| Start | Taps Start | Taps Start | yes |
| Explainer | Allows the mic: "needed to hear me blow, nothing is recorded or sent" | Allows the mic, same reason | yes |
| Hint | Holds the phone upright, blows gently toward the bottom edge, "as the arrow indicates" | Brings the phone near the mouth, blows toward the bottom edge, following the arrow | yes |
| Ending | Reads "Happy birthday, Maya"; names Relight, make one for someone else, the dandelion | Same | yes |
| Denied | Press and hold "Hold to blow"; notes "Try the mic again" | Same | yes |

What they said could confuse someone:
- "Whether the phone's 'bottom' means the end with the charging port, and how long I need to blow." The arrow points at the bottom edge, and the stuck hint appears after a few seconds without a breath. Recorded for Brandon's real tester round.
- The explainer screenshot can't show the browser's own permission prompt. Only a real phone shows that sequence.
- On the denied screen, "press and hold anywhere" is broader than the prominent Hold button. Both work, and that's deliberate.

Result: PASS. Both agents tapped, allowed the mic and blew toward the bottom without help. Fresh agents reading screenshots are a weak stand-in for ten people with phones; this shows the screens say what to do, not that people do it.

## Blind soft vs strong pairs (Phase 2 proxy)

Frame strips (4 frames, time order) of the dandelion at 390 wide, one from a held-out soft breath clip and one from a strong one, both played through Chrome's fake-mic path. A and B were assigned at random and swapped in pair 2; the key stayed in a file the judges were told not to open.

| Judge | Pair | Answer | Truth | Confidence |
|---|---|---|---|---|
| fresh agent 1 | 1 | B | B strong | high |
| fresh agent 1 | 2 | A | A strong | low ("appear visually identical") |
| fresh agent 1 | 3 | B | B strong | high |
| fresh agent 2 | 1 | B | B strong | high: "many more seeds are airborne, the head almost stripped" |
| fresh agent 3 | 2 | A | A strong | high: "head mostly stripped, B retains most of its seed head" |

Result: 5 of 5 correct, 4 at high confidence. The pairs reuse one soft strip and one strong strip, so this is one comparison judged five times, not five comparisons. The seed counts in seeds.md carry the quantitative case. Images: img/blind-soft.png, img/blind-strong.png.
