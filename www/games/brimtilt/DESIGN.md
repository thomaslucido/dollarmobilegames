# Brimtilt

**Tagline:** Tip the chutes. Fill every shape. Spill nothing. (48 chars)

**Genre (registry):** tipping-chute paint flow puzzle

**Accent:** `#3b34e0` (ultramarine paint)

**Category:** GAMES_PUZZLE

## Trend and evidence

- **Trend:** flow / conveyor hybrid-casual puzzles (scout report `data/scout/2026-11-30.md`,
  trend #1 and the scout's strongest candidate). Something flows, things ride a belt, and you
  route the one into the other before the board clogs or runs out.
- **Evidence:** per the AppMagic Q3 2026 top 10 hybrid-casual puzzles write-up, 6 of the 10 are
  flow or conveyor games, including the category leader at about $31.3M IAP. A flow title also
  took the lead in October 2026. `data/trends/` is still empty, so this is **directional only**
  (medium confidence on the direction, low on chart movement).
- **Genre spacing:** the last 6 games are a balloon-lift idle builder, a radial shell match, a
  fuse-route timing puzzle, a falling-leaf word glide, a flytrap snap arcade and a wind-up lane
  defense. None is a flow or conveyor puzzle.
- **Clear of our own games:** Wickwalk had you **draw** a fuse route. Brimtilt has no drawing at
  all: the pipework is fixed, and you only **tap a chute to tip it** left or right. Griddlewise
  **sorted stacks**. Brimtilt has no stacks, no colour matching and no sorting: any paint can go in
  any vessel. Burrowbank's tap-a-bird-with-a-clear-line is a different verb on a still board.
- **Clear of the charting games:** nothing is shot, there are no coloured blocks or units riding a
  belt to be matched, no marbles and no tubes. The belt carries empty geometric vessels, and the
  stream is a liquid with real volume that fills, rises and spills.
- **What we take and what we leave:** we take the trend's pleasures (a visible stream, a moving
  belt, satisfying fills, short tense sessions). We leave colour-matching and level lists. Brimtilt
  is one endless run on one screen, about volume and timing.

## The pitch

A paint works laid out like a modernist poster. A hopper at the top pours a stream of paint
that **never stops**. It runs down a little tree of three tipping chutes to four spouts. Under
the spouts, a belt carries white geometric vessels (squares, bowls, funnels, peaks, round flasks)
from left to right, each with a fill line. Tap a chute to tip it and steer the stream into a
vessel. Fill each one to its line before it rides off. Every drop that misses lands in the drip
tray under the belt, and when the tray runs over, the run ends.

## The twist (what makes it its own game)

1. **Every drop has to land somewhere.** You cannot turn the paint off. Paint not going into a
   vessel is paint going into the tray. The whole game is deciding where the stream goes next,
   all the time.
2. **The shape decides how fast the level climbs.** Volume, not height, comes out of the spout. A
   funnel (point down) rises fast and then slows near the line, so it is forgiving. A peak (point
   up, narrow mouth) rises slowly and then races for the brim. A round flask is slow, fast, slow.
   You learn to read the shape, not the clock.
3. **Paint in the pipes keeps going.** Tipping a chute only redirects paint that reaches it
   afterwards. The paint already falling still lands where it was headed. Experts tip early, and
   pre-tip the idle lower chute so the next switch is instant.
4. **Fill it or leave it.** A vessel that leaves nearly empty is simply skipped. A vessel you
   started but left short breaks your streak. Committing is a choice.
5. **Your run is a poster.** Every vessel you fill well is pasted into a geometric poster that is
   shown on the end card, striped with the paint colours of your run.

A player would describe it as "the one where you tip chutes to pour paint into shapes on a belt",
not as a version of any other game.

## Controls

One finger, portrait, all taps. Works the same with a mouse.

- **Tap a chute:** it tips to its other side (each chute has exactly two positions). That is the
  only verb.
- Hit areas are generous: each chute's bounding box plus 28 px all round. Chute A's box and the
  B / C boxes never overlap at phone scale; if a tap is inside two boxes, the nearest pivot wins.
- A tap anywhere else does nothing during play (no misfires on the belt).
- Tap the card to start, retry or resume.

## Layout (portrait)

All x positions are fractions of the play width `W`, all y positions fractions of the height `H`.
On screens wider than `0.5 H`, centre a play column `0.5 H` wide and fill the sides with ground.
Vessel sizes are in `W` units for both width and height so shapes stay true.

| Zone | Where |
|---|---|
| HUD | top safe area to `0.11 H`. Score top right, best under it, streak disc to its left, next-paint dots at top left after the 60 x 60 px Back button gap |
| Hopper | black half-disc, flat side up, centred at `(0.5 W, 0.14 H)`, radius `0.07 W`. The stream leaves its point at `0.16 H` |
| Chute A | pivot `(0.50 W, 0.25 H)`, length `0.52 W`, tilt `±20°`. Low end lip at about `x = 0.256 W` or `0.744 W` |
| Chutes B and C | pivots `(0.26 W, 0.40 H)` and `(0.74 W, 0.40 H)`, length `0.26 W`, tilt `±20°`. Lips at about `0.138 / 0.382 W` (B) and `0.618 / 0.862 W` (C) |
| Spouts | four black quarter-circle funnels under the four lips, tips at `0.53 H`. Spouts 1 to 4 left to right |
| Fall zone | `0.53 H` to the vessel mouths |
| Belt | top surface at `0.80 H`, `0.035 H` thick, full width, moving right |
| Vessels | standing on the belt, bottoms at `0.80 H` |
| Drip tray | `0.855 H` to `0.925 H`, inset `0.04 W` each side, under the whole belt |

- Chute A starts tipped left, B tipped left, C tipped right. So the first paint goes to spout 1.

## The flow model

- **Units:** volume is in **cups**. Flow rate `Q(t)` is cups per second (see the curve).
- **Parcels:** every frame the hopper emits one parcel of `Q x dt` cups. Each parcel falls onto
  chute A, runs down whichever way A tilts **at the moment it lands**, drops off the lip onto B or
  C, runs down that chute, falls through its spout, and drops onto whatever is under the spout x
  when it gets there. Slide speed `1.6 W/s`, free fall `g = 4.5 H/s²` from rest at each lip.
- **Tipping mid-flow:** parcels still sliding on a chute when it flips reverse and run to its new
  low end. Parcels already in the air keep falling where they were going.
- **Latency target:** from a tap on A to the first redirected paint landing in a vessel, about
  **0.55 s**; from a tap on B or C, about **0.35 s**. Tune slide speed and `g` to hit these.
- **Landing:** a parcel that reaches the vessel layer at spout x:
  - lands **in** a vessel if x is inside that vessel's mouth span (centre ± mouth / 2). Its volume
    is added to the vessel;
  - hits a vessel's **shoulder** (inside its outline but outside the mouth): it splashes and runs
    down the outside. **Spill**;
  - hits the **bare belt**: **spill**;
  - lands in a vessel already at its brim: the excess **overflows** down the outside. **Spill**,
    and the vessel is marked spilt.
- **Spill** adds the parcel's volume to the drip tray.
- **Level from volume:** each shape has a width profile `w(y)` for normalised height `y` from 0
  (bottom) to 1 (brim). Volume to height `y` is `∫ w`, scaled so the brim holds the vessel's
  capacity. Precompute 64 samples per shape and invert with a lookup. The drawn paint level is
  that `y`.

## Vessels

All vessels are flat off-white shapes with no outline. The **fill line** is at `y = 0.80`: a short
black tick on each side. The **band** (`y` 0.70 to 0.90) is a faint grey strip inside the shape.

| Vessel | Shape | Size (W x W) | Mouth | Capacity (cups) | Profile `w(y)` | Points | First appears |
|---|---|---|---|---|---|---|---|
| Tin | square | 0.17 x 0.17 | 0.17 | 0.90 | `1` | 10 | 0 s |
| Bowl | half-disc, flat side up | 0.24 x 0.12 | 0.24 | 0.80 | `sqrt(1 - (1 - y)²)` | 10 | 0 s |
| Funnel | triangle, point down | 0.20 x 0.18 | 0.20 | 0.80 | `max(0.06, y)` | 10 | 30 s |
| Peak | trapezoid, point up, base 0.22, top 0.08 | 0.22 x 0.20 | 0.08 | 0.50 | `1 - 0.636 y` | 20 | 60 s |
| Flask | disc with a short neck (neck not counted) | 0.19 x 0.19 | 0.07 | 0.90 | `max(0.30, 2 sqrt(y (1 - y)))` | 15 | 90 s |
| Vial | tall narrow bar | 0.07 x 0.20 | 0.07 | 0.35 | `1` | 20 | 150 s |
| Basin | wide half-disc, flat side up | 0.34 x 0.15 | 0.34 | 2.00 | as Bowl | 20 | 150 s |

## Scoring, fail state, best

A vessel is judged when it has ridden fully off the right edge.

| Final level `y` | Result | Score | Streak | Tray |
|---|---|---|---|---|
| under 0.10 | **Skipped** | 0 | unchanged | - |
| 0.10 to 0.70 | **Short** | 0 | reset | - |
| 0.70 to 0.90 | **Filled** | points x multiplier | +1 | - |
| 0.77 to 0.83 (inside Filled) | **Perfect** | 2 x points x multiplier | +1 | tray drains 0.12 cups at once |
| 0.90 to 1.00 | **Brimming** | half points, no multiplier | reset | - |
| overflowed | **Spilt** | 0 | reset | (its overflow already went in) |

- **Multiplier** from the streak: x1 at 0 to 2, x2 at 3 to 5, x3 at 6 to 9, x4 at 10 to 14,
  x5 at 15+.
- **Score** is shown as a six-digit zero-padded counter (`000420`).
- **Drip tray:** holds **1.6 cups**. It drains on its own at **0.02 cups/s**. At 70% the tray rim
  blinks black and white twice a second and `GameKit.buzz()` fires once. At 90% a low tick plays
  every 0.5 s.
- **Fail state:** the tray reaches 1.6 cups. Paint floods over its lip and down the screen in
  three stripes of the current paint colour (0.6 s), then the end card: **"THE TRAY RAN OVER"**.
  It shows score, best, time (m:ss), vessels filled, perfects, best streak, and **the poster**.
- **The poster:** a 6 x 4 grid of the last 24 vessels you Filled (or Perfect), each drawn small
  with its paint layers. Perfect ones get a small ultramarine dot. Empty cells stay ground colour.
- **Best score** persists with `GameKit.best()` / `GameKit.saveBest(n)`. A new best gets a
  vermilion circle stamped behind the score on the card.

## Difficulty curve (t = seconds into the run)

- **Flow:** `Q(t) = min(0.42, 0.25 + 0.0007 t)` cups/s, then `+0.0002` per second after 240 s.
- **Belt speed:** `v(t) = min(0.20, 0.14 + 0.00025 t)` W/s, then `+0.00004` per second after
  240 s.
- **Gaps** between vessels (edge to edge): uniform in `[gMin, gMax]` W, with
  `gMin = max(0.03, 0.05 - 0.00008 t)` and `gMax = max(0.09, 0.13 - 0.00017 t)`.
- **Spawn mix** (weights). Never three of the same vessel in a row.

| t | Tin | Bowl | Funnel | Peak | Flask | Vial | Basin |
|---|---|---|---|---|---|---|---|
| 0 to 30 s | 60 | 40 | - | - | - | - | - |
| 30 to 60 s | 40 | 25 | 35 | - | - | - | - |
| 60 to 90 s | 30 | 20 | 25 | 25 | - | - | - |
| 90 to 150 s | 25 | 15 | 20 | 20 | 20 | - | - |
| 150 s + | 20 | 10 | 15 | 15 | 15 | 15 | 10 |

- **Surges** (from 120 s): every 22 s ± 3 s. Telegraph for **1.5 s**: the hopper swells 8% and
  a black ring pulses out of it twice. Then the flow runs at **1.7 x Q** for **2.5 s**. A basin or
  bowl is always spawned within the 4 s before a surge, so a good player has somewhere to put it.
- **Paint colour** changes every 45 s, cycling ultramarine, vermilion, green. This is cosmetic
  only: any paint goes in any vessel. New paint stacks on top of old as a new stripe, so vessels
  that straddle a change come out striped. The next colour shows as the first of three small dots
  at the top left.
- **Capacity check** (why the numbers work): at the start, about 0.49 vessels/s ride in, needing
  about 0.33 cups/s to fill to the line, against 0.25 cups/s of paint, so there is about 30% slack.
  At 240 s it is about 0.79 vessels/s needing 0.51 cups/s against 0.42, about 20% slack, with
  narrower mouths and faster windows. After that the flow creeps up faster than the belt, and
  slack stays above 10% until about 10 minutes, then slowly closes. Until then spills are the
  player's routing, not forced.
- **Volume to the line** (`y = 0.80`), for reference: tin 0.72, bowl 0.60, funnel 0.51, peak
  0.44, flask 0.77, vial 0.28, basin 1.49 cups.

| t | Q (cups/s) | belt (W/s) | new things |
|---|---|---|---|
| 0 s | 0.25 | 0.14 | tins and bowls |
| 30 s | 0.27 | 0.148 | funnels |
| 60 s | 0.29 | 0.155 | peaks (narrow mouth, rising fast at the top) |
| 90 s | 0.31 | 0.163 | flasks; first paint change at 45 s already happened |
| 120 s | 0.33 | 0.17 | surges every ~22 s |
| 150 s | 0.355 | 0.178 | vials and basins |
| 240 s | 0.42 | 0.20 | caps; slow creep after |

- **Why it lasts 3+ minutes:** the first 30 s (two wide shapes, slow belt) teach "tip, fill, tip
  away". Funnels and peaks then teach reading the shape. Flasks and peaks have narrow mouths, so
  catching them needs early tips. Surges and vials push juggling across all four spouts. A new
  player wastes about 10% early (the tray drain keeps up) and about 25% after 150 s, so the tray
  fills in roughly 30 s of trouble: **about 3 minutes**. A strong player wastes under 6% and
  passes 6 minutes, using perfects to sponge the tray.
- **Expected scores:** first run 600 to 1,800. A good run 6,000+.
- **Tuning knobs** for QA if runs are far from 3 to 5 minutes: the Q slope (0.0007), tray size
  (1.6 cups), tray drain (0.02/s), the perfect sponge (0.12) and the gap range.

## Demo autopilot (`window.__game.demo(on)`)

`demo(true)` starts a run if on the title or over card, and an autopilot plays it. `demo(false)`
hands control back. It taps through the same input function a finger uses, so the screen shows
real play. Expose `window.__game = { state: () => ({ mode, score }), demo }` with mode one of
`title | play | paused | over`.

- **Tick every 0.08 s,** at most one tip per 0.12 s.
- **Projection:** for each spout k, find the vessel whose mouth will be under spout k at
  `now + latency` (0.55 s if reaching spout k needs A to flip, 0.35 s if only B or C) and how long
  it stays under (`mouth / v`). Count paint already in the air or on the chutes headed to each
  vessel as "in flight".
- **Want:** a vessel's want is the volume to reach `y = 0.80` minus its volume minus its in-flight
  paint. A vessel is a **candidate** if want > 0.03 cups and it stays under the spout for at
  least 0.25 s more after latency.
- **Choose:** keep the current target while it is a candidate (no dithering). Otherwise pick the
  candidate with the highest priority: `+3` if it already holds paint (avoid Shorts), `+2 x` its
  x position (prefer the one closest to leaving), `+1` if it is a basin or bowl during a surge,
  `-2` if its want is more than it can take in the time it has under this spout and the next.
  Stop pouring into a vessel as soon as its want reaches 0 (that lands it near 0.80, often
  Perfect).
- **Route:** set A, then B or C, to reach the chosen spout. Then **pre-tip** the lower chute that
  is not in use toward the next-best candidate on its side.
- **Show the hand:** every demo tap draws a black fingertip ring (radius 18 px, fades in 0.3 s)
  on the chute. It should survive 4+ minutes and show a score over 2,500 with a streak of x3 or
  more, so screenshots show striped vessels, a partly full tray and a big score.

## Art direction: a modernist geometric poster

Nothing like our earlier games. Bank Shot is neon. Lantern Drift is a purple night lake.
Burrowbank is sunny paper-cut sand. Wheelthrown is moss and terracotta clay. Griddlewise is a
cobalt-tile screen print. Glasswright is limestone and jewel glass. Sow Far is a pink and green
risograph zine. Simmerstone is a pastel felt diorama. Tintrot is outlined tin toys on walnut.
Gulpwort is a coral sticker sheet. Glideleaf is a gouache picture book. Wickwalk is chalk on slate.
Whirlwhelk is black lacquer and gold. Billowby is a sepia engraving on parchment.

Brimtilt looks like **a 1920s modernist art-school poster come to life**: flat geometric shapes
(circles, half-circles, triangles, squares, bars) on a **mustard yellow ground**, in black,
off-white and three paint colours, on a strict grid. It is our first game on a yellow ground and
our first strictly geometric, flat, no-texture look. **No outlines, no gradients, no glow, no
texture, no hatching, no gloss, no characters.** Every shape is a pure fill. Depth comes only from
overlap and one hard drop shadow under each vessel.

| Use | Hex |
|---|---|
| Mustard ground (background) | `#e9ad2b` |
| Ground composition: one huge circle (diameter `1.1 W`, centre `(0.62 W, 0.36 H)`) and one quarter-circle in the bottom left | `#dd9d1c` |
| Grid lines (12 columns, 1 px, 7%) | `#1b1a1f` |
| Ink black (hopper, spouts, pivots, belt rollers, text) | `#1b1a1f` |
| Off-white (vessels, chute channels, tray inside, cards) | `#f4efe4` |
| Fill band inside vessels | `#e3dccd` |
| Vessel shadow (hard, 4 px down, 4 px right) | `#c48a14` |
| Belt surface, its moving dashes | `#2c2a27`, `#4a4741` |
| Ultramarine paint (accent: first paint, streak disc, perfect dots) | `#3b34e0` |
| Vermilion paint (second paint, new-best stamp) | `#e2401f` |
| Green paint (third paint) | `#0e8a6d` |
| Warning blink | `#1b1a1f` / `#f4efe4` alternating |

- **Chutes:** off-white bars, `0.035 W` thick, with a slightly darker channel (`#e3dccd`) down
  the middle so paint reads as running inside it. A black disc pivot (radius `0.022 W`) at the
  centre. Paint on a chute is a ribbon in the paint colour, `0.018 W` wide, inside the channel.
- **Hopper and spouts:** solid black half-disc and quarter-circles. The stream is a
  `0.016 W`-wide round-capped line in the paint colour.
- **Vessels:** flat off-white shapes per the table, with a hard mustard-dark shadow. Paint inside
  is clipped to the shape and drawn as stacked stripes by colour. The level surface wobbles
  ±1 px for 0.3 s after paint lands. On Perfect the vessel gets a small ultramarine dot at its
  top right. Spilt vessels keep a drip stripe down one side.
- **Belt:** a charcoal band with off-white roller discs at both ends and dashes that move at belt
  speed, so the motion reads even when no vessel is on it.
- **Drip tray:** a black-rimmed off-white trough. Spilled paint lies in it as flat stripes by
  colour, rising with volume. Drips fall from the belt edge into it.
- **Motion:**
  - Tip: the chute snaps over in 0.10 s with a 2° overshoot and settle, and its pivot disc spins
    a quarter turn.
  - Pour: a few small paint discs splash up where the stream hits a level surface.
  - Judgement: as a vessel leaves, a black label pops above the spouts' right side for 0.6 s:
    `FILLED +20`, `PERFECT +40`, `SHORT`, `BRIMMING +5`, `SPILT`. Skipped shows nothing.
  - Streak: the streak disc grows 15% and settles on each step up.
  - Paint change: a wipe of the new colour crosses the hopper top to bottom in 0.3 s.
  - Surge warning: the hopper swells and black rings pulse out of it.
- **Type:** **monospace**, a new voice for us (earlier games use rounded sans, heavy italic
  serif, condensed caps, slab serif, old-style caps, humanist lowercase, wide grotesque, sticker
  lettering, geometric sans, chalk, Didone and copperplate). Use
  `Menlo, "SF Mono", "Roboto Mono", Consolas, "Courier New", monospace`, weight 700, all caps,
  tracking 0.04 em, flush left or flush right like a poster, never centred except on cards. Score
  at 38 px, tabular. Labels are small (11 px). The word `TRAY` runs vertically (rotated 90°) at
  the left end of the tray.
- **HUD:** score top right (`000420`), `BEST 001280` under it in 11 px. The streak disc
  (ultramarine circle with `X3` in off-white) sits left of the score, hidden at x1.
- **Title screen:** the machine runs on its own (the demo autopilot, slowed) behind a big
  off-white panel at the top: `BRIM` and `TILT` stacked flush left in 54 px black, a vermilion
  disc and an ultramarine bar beside them. `TAP TO POUR` at the bottom in 13 px.
- **Cards:** off-white panel, black heading flush left, stats in two monospace columns, the poster
  grid below, `TAP TO POUR AGAIN` at the foot.

## Sound (optional, WebAudio via `GameKit.sound`, silent until the first tap)

- Tip: a short wooden clack (square 220 Hz, 0.03 s, fast decay).
- Pour: no constant sound. A soft pitched blip as a vessel crosses its fill line, pitch rising
  with the streak.
- Perfect: two quick rising sine notes (660 Hz then 990 Hz).
- Short or Spilt: a low dull thunk (sine 110 Hz, 0.1 s).
- Splash on the belt: tiny noise ticks while spilling, at most 8 per second.
- Surge warning: a rising sine sweep over 1.5 s.
- Tray 90%: a low tick every 0.5 s. Run over: a falling sweep.
- No music.

## Review note

Tap to start. A stream of paint never stops; tap a chute to tip it and steer the paint into the
shapes riding the belt, filling each to its line. Paint that misses goes into the drip tray, and
the game ends when the tray runs over.

## Build notes (Builder, 2026-11-30)

Deviations from the numbers above, all found by simulating runs with the autopilot and two weaker
player models (a "casual" one that reacts in 0.25 to 0.5 s and ignores paint already in the pipes,
and random tapping like `scripts/playtest.mjs`):

- **Physics:** slide speed `2.4 W/s` and `g = 9 H/s²` (not 1.6 / 4.5) so the latencies hit the
  stated targets: about 0.57 s from a tap on A and 0.31 s from a tap on B or C.
- **Narrow mouths were unfillable as written.** A flask with a 0.07 W mouth needs 0.77 cups but
  only passes under the four spouts for about 1.7 s in total (about 0.54 cups at 90 s, even with
  perfect play), and a peak needed 73% of its total window. Without them the paint has nowhere to
  go and every run, expert or not, ended near 2 minutes. Now: **peak** mouth 0.11 (top 0.11,
  profile `1 - 0.5 y`), capacity 0.45; **flask** neck/mouth 0.10, capacity 0.45, profile
  `max(0.55, 2 sqrt(y (1 - y)))` so the round body still meets the wider neck.
- **Gaps:** `gMin = max(0.018, 0.03 - 0.00005 t)`, `gMax = max(0.054, 0.078 - 0.0001 t)` (about
  0.6x). Spouts are points, so wide gaps left long stretches with no shape under any spout.
- **Tray:** holds **1.4 cups**, drains **0.04 cups/s**, a Perfect sponges **0.2 cups**. More of
  the forgiveness comes from Perfects, so skill keeps you alive and random tapping does not.
  Measured: random tapping ends in about 60 to 90 s, the casual model in about 2 minutes, and the
  autopilot in 4 to 12 minutes with scores of about 2,000 to 9,000.
- **Perfect dot** shows live on a shape while its level sits in the perfect band, since the
  judgement itself happens off-screen.
- **Demo:** `demo(true)` at the start of a run fast-forwards an autopilot run to about 178 s
  (silently), so store screenshots land just after a paint change with striped shapes, vials and
  basins, a partly full tray and a real score. `demo(on, 0)` runs the casual model (used for tuning).
