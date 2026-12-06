---
version: alpha
name: Wishpuff
description: A lights-off dining room lit only by birthday candles, and a meadow in soft daylight. The scene is the product and the interface is a few lines of quiet text beside it. One drenched umber ramp for the room, one amber flame accent, a pale sky for the dandelion, Bricolage Grotesque for the few words that matter, Atkinson Hyperlegible Next for everything else, and Sacramento only for the name piped on the cake.
colors:
  primary: "#fea83b"
  on-primary: "#120c08"
  primary-hover: "#ffd6aa"
  background: "#0b0604"
  surface: "#120c08"
  surface-raised: "#1c140f"
  surface-hover: "#291f19"
  foreground: "#f3ede9"
  muted: "#c6bbb4"
  subtle: "#a3958d"
  input-border: "#7c6e66"
  selected: "#4a2b00"
  on-selected: "#ffd6aa"
  focus: "#fea83b"
  destructive: "#ffa28f"
  day-background: "#e5f0f7"
  day-foreground: "#120c08"
  day-muted: "#3b3029"
  day-primary: "#120c08"
  day-on-primary: "#e5f0f7"
  icing-vanilla: "#eaddbd"
  icing-strawberry: "#eba9b7"
  icing-chocolate: "#5f3f31"
  icing-pistachio: "#bdd4a7"
  icing-lemon: "#e7e293"
  icing-blueberry: "#9392c8"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 4.25rem
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: -0.025em
  scene-title:
    fontFamily: Bricolage Grotesque
    fontSize: 1.625rem
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  wordmark:
    fontFamily: Bricolage Grotesque
    fontSize: 1.25rem
    fontWeight: 700
    letterSpacing: -0.02em
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.5
  fine:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.4
  piping:
    fontFamily: Sacramento
    fontSize: 2rem
    fontWeight: 400
rounded:
  control: 12px
  panel: 20px
  sheet: 28px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  hit: 44px
motion:
  press:
    duration: 150ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  ui:
    duration: 240ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  enter:
    duration: 300ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  exit:
    duration: 150ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  dark-beat:
    duration: 1200ms
    timingFunction: linear
  lights-up:
    duration: 1400ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    height: 48px
  button-quiet:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.pill}"
    height: 44px
  input:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.control}"
    height: 48px
  swatch-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.on-selected}"
    rounded: "{rounded.control}"
---

# Wishpuff design

## Modes

- **Experience** (the cake at `/cake`, the dandelion at `/dandelion`, the small
  cake on `/`): the scene leads and the interface recedes. Text is a line or
  two over a scrim, set low on the screen, never a card.
- **Operate** (the create form at `/make`): precise and restrained. Native
  inputs, one column at 390, the live preview beside the form from 900 (at 768 the form stays one column, so the inputs keep a readable width).
- **Read** (`/privacy`): one column at a reading measure.
- `/lab` is an instrument for Brandon and is noindexed. It uses the same
  tokens but is allowed to be dense.

## The scene sentence

Someone opens a link a friend sent them, on their phone, usually in the
evening and often in a dim room, holds the phone at chest height, and
blows. So the cake is dark by default: a lights-off room lit only by the
candles, which also makes the last flame going out read as darkness rather
than as a UI state. The dandelion is its counterpart: outdoors, by day.

## The world

Mechanism in one sentence: your breath on the phone's microphone becomes
wind in the scene.

The category rut is confetti, balloons, pastel gradients and a cartoon cake
on white. Things from the recipient's world that carry the mechanism:
birthday candles in a dark dining room, warm wax and soot, buttercream
piping, a dandelion clock in a meadow, the smell of a just-blown-out wick,
a kitchen-table photograph lit by the candles. The candlelit room won,
because it is the moment the PRD asks to feel real; the meadow carries the
second scene. Material families: flame and wax, icing, seed fluff, daylight.

**Mirror test:** a neighbouring birthday-card PRD would land on bright pastel
and confetti. This lands on near-black umber lit by one flame colour, with
no confetti at all. A breathing app would land on calm blue gradients; the
dandelion uses daylight sky but the subject, not a gradient, carries it.

## The signature

The last flame goes out, smoke curls up for two to three seconds, the room
stays dark for about a second, then the lights come up over 1.4 s with
"Happy birthday, [name]" and the sender's message. Everything else is there
to make that moment land, including the lighting: every lit flame feeds one
aggregated warm light, so the room darkens as candles go out.

For the dandelion, it's seeds lifting off the head on a breath and drifting
out of frame in soft daylight with a shallow depth of field.

## Colour

Posture: **drenched** in the room (the whole surface is the umber ramp), one
**committed** accent (flame amber, `primary`). Ramps built in OKLCH with
culori, hue 55 for umber, 68 for flame, 32 for ember (errors), 235 for sky.
Every neutral is tinted; there is no pure black or white surface.

- Text on the room: `foreground` umber-100 and `muted` umber-300.
- Primary button: umber-900 text on flame-300 (11.0:1).
- The day theme (`[data-theme='day']`) swaps roles to umber-900 on sky-100 for
  the dandelion.
- The icing colours are product colours: they match the scene's frosting, and
  only appear as swatches on `/make`.
- Scrims: text over the scene sits on `--scrim` (umber-950 at 72% by night,
  sky-100 at 78% by day), on `.layer::before`, which needs `isolation:
  isolate` on `.layer` or it falls under the canvas.

Satori can't read CSS variables, so the link-preview function mirrors
`foreground` and `muted` as hex in `api/og.ts`.

## Type

- **Bricolage Grotesque** (OFL, variable 500–800) for display: the home title,
  the scene titles and the wordmark. Its slightly irregular, warm grotesque
  shapes suit a hand-made birthday thing without being cute.
- **Atkinson Hyperlegible Next** (OFL, variable) for all reading text: it's
  for people reading a line on a phone in a dark room.
- **Sacramento** (OFL) only for the friend's name piped on the cake, drawn on
  a canvas texture; names in scripts it can't draw fall back to Atkinson bold.
  RTL names are drawn with the canvas direction set to rtl.
- The two large sizes are fluid: `--text-2xl` is clamp(2rem, 1.4rem + 3vw,
  3rem) and `--text-3xl` is clamp(2.5rem, 1.6rem + 4.5vw, 4.25rem). The front
  matter records the maximum.
- All fonts are subset to Latin and self-hosted from `/fonts`.

## Surfaces, radius, depth

- Concentric radii: control 12px, panel 20px (control + 8px padding), sheet
  28px (panel + 8px).
- Buttons are pills.
- Depth is a 1px ring at 8–10% of the foreground over a transparent border,
  plus one soft drop on the lifted sheet. Real borders only on inputs.

## Motion

- The ease-out family only (`--ease-out`), `--ease-in-out` only for the
  lights coming up, never ease-in or bounce on UI.
- Press: scale 0.96 over 150ms, under `motion-safe`, never when disabled.
- Text panels enter with opacity, 4px blur and a 12px rise over 300ms; under
  reduced motion only the opacity fade remains.
- **Deliberate slow motion:** the dark beat (1.2 s from the last flame to the
  first light) and the lights coming up (1.4 s, an ease-out cubic on the room
  light) are the signature, not UI, and are longer than the 300ms UI ceiling
  on purpose. Under reduced motion the beat stays and the lights come up more
  slowly and softly, over 2.2 s; nothing moves.
- Smoke: each dying wick emits for 1.1 s, thinning out, and each wisp lives
  1.6 to 2.2 s, so a trail is visible for about 2 to 3 s and bends with the
  leftover wind.
- The mic arrow nudges toward the bottom edge on a slow 1.6 s loop, only under
  `motion-safe`; it is the hint, so it is allowed to keep moving.
- Flames and seeds move continuously; they are the artifact, not UI motion.

## Lighting many candles

A phone can't afford a real light per candle at 80 candles. Each flame is an
instanced billboard with an emissive shader and an additive glow sprite; the
room and cake are lit by **one** point light placed at the centroid of the
lit flames, whose intensity follows the number of lit flames and their
average flicker. A blob shadow under the cake, no realtime shadows.

Low-end mode (`src/scene/quality.ts`) is picked up front on four or fewer
cores or 3 GB or less of device memory, and a frame watcher steps down once
if the median frame over two seconds is slower than 25 ms. It caps the
device pixel ratio at 1.25 instead of 2, turns off antialiasing, the glow
sprites and the frosting bump map, cuts smoke from 700 to 220 particles, and
draws 180 dandelion seeds instead of 320. `?q=low` or `?q=high` forces a
tier for testing.

## Accessibility

- A polite live region announces candle counts and "Happy birthday, [name]".
- Every control has a name; the hold button announces `aria-pressed`.
- Hold-to-blow works by touch, mouse, and Space or Enter on the focused
  button, so someone who can't blow can finish.
- Focus rings appear instantly on `:focus-visible` in `--ring`.

## Known lint notes

- sloplint gate 20 ("no Hallmark stamp") is Hallmark bookkeeping, not a
  finding.
- Gates 26a and 26b (no `:focus-visible`, `:active` or `:disabled`) fire only
  when the HTML files are linted on their own. The stylesheets are imported
  from each page's script, so the HTML pass can't see them. Linting `src`
  (where the CSS lives) shows every state: `.btn` has rest, hover (under
  `(hover: hover)`), an instant `:focus-visible` ring, a 0.96 press under
  `motion-safe` and not when disabled, `:disabled`, loading (`aria-busy`),
  error and selected (`aria-pressed`, `:checked`).
- WARN 40 (1.07:1 on the text inputs) compares the input's fill with the
  page, which is deliberate: inputs sit almost flush with the page and are
  drawn by a 1px `input-border` (umber-500) at 3.7:1 against the fill and
  4.1:1 against the page, which turns accent on focus. The text in them
  measures 15.6:1. The border was umber-600 (2.1:1) until this check found
  it under the 3:1 a control's boundary needs.
- WARN 49 (long labels without `nowrap`: "Press and hold to blow instead",
  "Make one for someone else") is dismissed. Both fit on one line at 390, and
  `nowrap` would push a translated or zoomed label off the screen; wrapping
  inside a centred button is the safer failure.

## Measured

- **Lowest contrast pairs.** DOM text: 9.44:1 (`scripts/contrast.mjs`, every
  route at 1440, 768 and 390, 0 failures). Text over the canvas, measured on
  the rendered pixels under each line: the lowest 10th-percentile pixel is
  6.89:1 ("The longer you hold, the harder you blow." over the cake at 1440;
  243 runs, 0 failures). See `docs/results/canvas-contrast.md`.
- **Motion scan** (transitions-agent 0.11.2): 100 of 100, no findings.
- **Deliberate slow motion.** Two moments run past UI timing on purpose,
  because they are the scene, not the interface: the ending's dark beat
  (1.2 s with every flame out, the PRD's "about a second") and the room's
  light coming back up (a 1.4 s ease-out, 2.2 s and gentler under reduced motion; the ending capture measured the room reaching full light at 1.13 s and 1.75 s, because the ease-out's tail is invisible). The
  smoke's 2–3 s rise is simulation, not a CSS transition.
- **Frame time** on the real GPU at 390×844 @3×: 1.2 ms median for 100
  candles mid-blow, 0.8 ms in low-end mode, 1.1 ms for the dandelion with
  every seed in the air.
