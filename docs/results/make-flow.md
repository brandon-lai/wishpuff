# Create flow and link round-trips (Phase 1 proxy)

**Run:** `node tools/chrome/make-flow.mjs <preview> out.json`.
- Real Chrome on the real GPU path, emulated at 390×844 with touch and an Android Chrome user agent.
- Every control is reached by a real CDP tap at its on-screen position (scrolled into view first) and filled with `Input.insertText`.
- `navigator.share` is stubbed so the run can see the call; the stub records whether the tap's user activation was still live. Raw output: `make-flow.json`.

## Timing (goal 3: "under a minute, no account")

**Scripted:**
- Opening /make, entering name, age, message and icing, then tapping Get link took **0.55–0.65 s** end to end, over 3 runs.
- The page was usable 80–180 ms after navigation.
- That proves the flow has no hidden waits. It doesn't measure a person.

**Human estimate (keystroke-level model):**
- 8 taps at about 1.1 s each, including the thinking time between fields.
- About 30 characters typed on a phone at about 0.35 s each.
- One moment choosing an icing, about 2 s.
- Total: about **21 s**, well under the minute, with no account.

## Share sheet

- Get link called `navigator.share` inside the tap. `navigator.userActivation.isActive` was `true` at the call in all 3 runs, so a real phone opens the share sheet rather than refusing.
- The shared data was:
  - title "A birthday cake for Maya";
  - text "Happy birthday, Maya! Make a wish, then blow on your phone.";
  - url `/cake?to=Maya&age=8&icing=lemon#note=Make+it+a+big+one%21`.
- **Desktop fallback (1440 wide, no share sheet):**
  - the "Link copied" panel showed with "Paste it in a message to them.";
  - the clipboard held exactly the link shown in the field.

## Error state

- Tapping Get link with an empty name and age 0 opened no share sheet.
- Focus moved to the name field, which got `aria-invalid="true"` and the error "Add their name. It's piped on the cake."
- The age error read "Use a whole number from 1 to 120."

## Round-trips through the form into the recipient's page

All 13 cases put the same name and message on the recipient's page as the sender had in the form. The name and the message (`textContent`) matched, and the message held no links.

| Case | Candles |
| --- | --- |
| Accented: Zoë Ångström-Núñez, French message | 30 |
| Emoji with ZWJ and skin tone: 👩🏽‍🚀 Ada | 8 |
| Arabic, RTL: نور الهدى | 25 |
| Hebrew, RTL: שירה, age 40 | 2 (number candles from 31) |
| CJK: 王小明, age 1 | 1 |
| Japanese and Korean, age 99 | 2 |
| Message at cap: 280 characters typed, capped to 140 in the form, 140 arrived | 30 |
| HTML in the name, URL and HTML in the message | 12. Shown as literal text, `innerHTML` holds no element, no link |
| Age 1 | 1 |
| Age 100, one per year | 100 |
| Age 101 (one-per-year disabled) | 3 |
| Age 120 | 3 |
| Name over cap: 48 characters typed, 32 kept | 2 |

## Hand-crafted links (untrusted input)

| Link | Result |
| --- | --- |
| `/cake?to=Ma` (truncated) | Cake for "Ma", age falls back to 1 candle |
| `/cake` (nothing) | Friendly broken-link page, no crash |
| `?to=%E0%A4%A` (bad escape) | Rendered as text "%A", no crash |
| `age=-5`, `age=abc` | Clamped to 1 |
| `age=9999` | Clamped to 120 (number candles) |
| 5000-character name | Capped at 32 |
| `#note=<script>…` | Shown as literal text, not run |
