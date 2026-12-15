# Mottlemere

**Tagline:** Soak up smaller inks. Grow to fit. Print the sheet. (50 chars)

**Genre (registry):** ink-marbling absorb-and-grow arcade

**Accent:** `#e05a7a` (madder rose)

**Category:** GAMES_CASUAL

**Slug / bundle:** `mottlemere` / `com.thomaslucido.mottlemere`

## Trend and evidence

- **Trend:** absorb-and-grow ("swallow the world"). You steer one thing around an open space and
  take in anything smaller than you, growing as you go, while anything bigger than you is a danger.
- **Evidence:** scout report `data/scout/2026-12-14.md`, trend #2 and the scout's second pick.
  A grow-by-swallowing title sits at #8 in the 12-03 US top free Games snapshot, and two
  grow-to-win io titles stay on Apple's year-end free list (secondary source). Puzzle-adjacent
  casual is the only genre growing in both downloads and revenue through November (trend #4). One
  chart snapshot only, so confidence is low to medium and the evidence is directional.
- **Why this trend and not unjam (trend #1):** the unjam verb is "tap a piece that has a clear path
  and it leaves". Burrowbank (10-21) is already exactly that verb ("tap a bird with open sky"), and
  every unjam twist we sketched (bends, ferries, one-way lanes) was still Burrowbank with vehicles.
  Absorb-and-grow has **no** overlap with any of our 18 games: none of them steers a single body
  that changes size.
- **Genre spacing:** the last 6 games are frost-trail territory capture (Fernlace), sprinkler logic
  (Dewplot), zero-gravity stow-and-find (Stowpod), tipping-chute flow (Brimtilt), balloon-lift idle
  (Billowby) and radial shell match (Whirlwhelk). None of them grows the player by absorbing.
- **Checked against Fernlace (our other steer-anywhere game):** in Fernlace you steer a frost tip
  that draws a line, the goal is enclosing area, and water drops are hazards you trap. Here nothing
  is drawn and nothing is enclosed: **you are the ink**, you get bigger by touching smaller blooms,
  and the goal is to reach an exact size and press it onto paper. Different verb, different goal,
  different fail, and a look with nothing in common (rich colour bands on dark blue vs. white frost
  on blurred dawn).
- **What we take and what we leave:** we take the verb (steer, touch smaller things, grow, fear
  bigger things). We leave out everything the trend's chart games share: **no hole, no city, no
  cars or people being swallowed, no rival players or bot names, no skins, no "biggest wins"
  timer.** It is a single-player craft game on a marbling bath, and growing bigger is not the goal.

## The pitch

A marbler's tray of thickened water, dark Prussian blue, its surface already veined with old
combed ink. You are one bead of ink floating on it. Blooms of colour drift across the bath: touch a
smaller one and it opens into a new band around you, so your bloom becomes a target of concentric
colour, a real marbled "stone". Blooms bigger than you peel your outer band away. Then a sheet of
paper settles onto the bath with two pencil circles on it: grow until you fit between them, glide
onto it, and the sheet takes your print and lifts away to dry on the line. You are a tiny bead
again, and the bath is full of blooms that are suddenly bigger than you.

## The rules (shown to the player, one line each, on the title card)

1. Drag anywhere to steer your ink.
2. Touch smaller blooms to soak them up. A new colour adds a band.
3. Grow to fit between the sheet's circles, then glide onto it to print.
4. Bigger blooms (dashed rim) steal your outer band. With no bands left, you sink.
5. Three spoiled sheets and the bath is done.

## The twist (what makes it its own game)

1. **Growing is not the goal; fitting is.** Every sheet has a size window. Too small and it will
   not take you; too big and you cannot print it at all. The player is always choosing *which*
   blooms to soak up, and near the top of a window the right move is to dodge food.
2. **Your history is your score.** Every bloom you soak up of a different colour from your outer
   band lays a new band; the same colour just thickens the outer band. A print scores by its band
   count, so ten small blooms in alternating colours beat two fat ones. Variety of diet is the
   skill, and you can read your score potential by looking at yourself.
3. **Printing makes you small again.** Each print resets you to a bare bead, and the blooms you
   were bullying a second ago are now bigger than you. Every success opens a moment of danger.
4. **Bigger blooms take, they do not kill.** A bigger bloom steals your outer band (the band you
   were proudest of). You only sink if you are hit while bare.
5. **The comb.** Marblers drag a comb through the bath to make patterns. Here a comb sweeps the
   tray every so often, dragging every bloom (and you) along with its tines, and permanently
   re-combs the veins of the bath behind it, so the background records the whole run.

## Words used in the game

- **ink / your ink**: the player's bloom.
- **bloom**: any other floating ink circle.
- **band**: one ring of colour in your ink.
- **sheet**: the paper target. **print**: laying a sheet. **spoiled**: a sheet that dried before
  you printed it.
- **comb**: the sweeping hazard.
- Never "eat", "swallow", "enemy", "kill" or "die". The player's ink **sinks** when the run ends.

## Controls

- **Relative drag (trackpad style):** touch anywhere on the bath and drag; your ink moves by the
  finger's movement x **1.4**, so the thumb never covers the ink. Lifting the finger lets the ink
  coast and slow to the bath current (damping `v *= 0.90` per 1/60 s).
- Speed cap (units/s): `300 * (8 / r) ^ 0.3` where `r` is your radius. r 8: 300, r 20: 228,
  r 40: 186, r 60: 164. Bigger ink is slower, which makes overgrowing a real cost.
- Your ink also drifts with the bath current and is dragged by the comb (input still works at 50%
  strength while a comb holds you).
- Mouse: click-drag behaves the same. No taps are needed in play. Pause with the top-left pause
  mark (right of the web Back button zone) and on app background via GameKit.

## Layout (portrait, one screen)

- **Units:** the bath is **360 units wide**; height fills the safe area below the drying line
  (typically 600 to 690 units). Scale with `GameKit.fitCanvas()`.
- **Drying line (top band, 76 units):** a dark strip with a twine line strung across it in a shallow
  curve. Pegs hold the last **4** prints as small 30 x 30 cards; the newest swings in. The score sits
  centre on a small cream **bookplate label** hung from the line; best score under it in small type.
  Left (after the 60 x 60 Back-button zone): sheet number "Sheet 7". Right: **three little blank
  sheets** (lives); a spoiled one shows crumpled and grey. The streak multiplier "x3" sits under the
  sheets in rose.
- **Bath:** everything below, framed by a 6-unit zinc tray rim. Blooms and your ink bounce softly
  off the rim (restitution 0.4).
- Nothing else. No minimap, no size number on your ink.

## Your ink (the player)

- **Area model:** radius `r`, area `A = r^2` (units squared, pi dropped). Start (and after every
  print): a bare bead, `r = 8`, cream core.
- **Bands:** a list of `{ colour, area }` outside the core. Soaking up a bloom of radius `b` and
  colour `c`: `A += b^2`. If `c` equals the outer band's colour, add `b^2` to that band; otherwise
  push a new band. Band outer radius = `sqrt(core area + all band areas up to it)`.
- **Soak rule:** a bloom with `b < 0.9 r` is soaked up when its centre comes within `r` of your
  centre. Animate 0.22 s: it slides into your edge and spreads round you as the new band, with a
  ripple ring from your rim.
- **Evens:** a bloom with `0.9 r <= b <= 1.1 r` just bumps (both pushed apart, no effect).
- **Bigger blooms:** `b > 1.1 r`. If circles touch (`d < r + b - 2`):
  - With 1 or more bands: the **outer band is stolen**. Its area moves to the bloom (the bloom
    grows; its colour does not change), your `r` shrinks, you are knocked 50 units away from it,
    and you get **1.0 s** of safety (your meniscus blinks; bigger blooms pass through you).
  - Bare (no bands): you **sink**. Run over.
- **Safety:** after a print you are bare, so you get **1.6 s** of safety and a sprinkle of food (see
  Sheets).
- **Size cap:** `r` caps at 72. At the cap, soaking still adds bands but no area.

## Blooms (everything else on the bath)

- **Inks:** four colours: chalk white, saffron, madder rose, verdigris (hexes in Art). A bloom is
  one colour.
- **Population:** keep `target(n)` blooms on the bath (table below). When below target, spawn one
  every 0.35 s just outside a random rim edge, drifting inward on a heading within 35 degrees of the
  bath centre.
- **Size at spawn, relative to `ref = max(r, 10)` at that moment:**
  - 55% **speckles**: `b = ref * U(0.35, 0.70)`, minimum 4.
  - 25% **mates**: `b = ref * U(0.70, 1.05)`.
  - 20% (rising) **heavies**: `b = ref * U(1.25, heavyMax(n))`, maximum 70.
  - Colour: random, but never the same as the previous 2 spawns (keeps the bath mixed).
- **Motion:** straight drift at `U(16, 34) * speedMul(n)` units/s plus a slow wander
  (`heading += 0.4 * sin(t * 0.7 + seed) * dt`) plus the bath current. Heavies move at x0.7.
  Blooms leave when fully past a rim edge (they cross the bath and exit, so the mix turns over every
  15 to 25 s). Blooms bounce off the rim only within their first 2 s after spawning.
- **Leaning heavies (sheet 5 on):** a heavy within 150 units of you accelerates towards you at
  `lean(n)` units/s^2, top speed 50. It never leans during your safety.
- **Bloom to bloom:** soft circle repulsion (push apart at 40 units/s per unit of overlap). Blooms
  never merge with each other. Only your ink grows.
- **Bath current:** `vx = 12 * sin(y / 90 + t * 0.2)`, `vy = 9 * cos(x / 110 - t * 0.15)` units/s,
  times `min(1.6, 1 + 0.05 (n - 1))`. Applies to blooms and to you.

## Sheets (the goal)

- **One sheet at a time.** It appears **0.8 s** after the previous print or spoil, at a random spot
  at least 120 units from you and 40 units from the rim. It does not drift (it rotates +-3 degrees,
  slowly). Blooms float over and under it freely (they are drawn under it).
- **Window:** two pencil circles around the sheet centre: inner radius `min`, outer `max`. Your ink
  **fits** when `min <= r <= max`.
- **Print:** when you fit and your centre is within `0.4 * max` of the sheet centre, the sheet is
  laid at once. Logic is instant; the animation is 0.9 s (see Motion) and play continues.
- **Hints:** entering the sheet too small: the inner circle pulses and a faint ghost circle of
  radius `min` appears around you for 0.6 s. Too big: the outer circle flashes rose and, the first
  two times in a run, the words "too big" appear in small script beside it.
- **Life:** each sheet dries in `L` seconds (shown as the pencil border of the sheet erasing itself
  clockwise; at 25% left the paper starts to curl at one corner). The clock pauses during your
  post-print safety and during a comb sweep. A dried sheet is **spoiled**: it crumples and blows off
  the bath, a life sheet in the HUD crumples, and the streak resets to x1.
- **After each print:** you reset to the bare bead at your current spot (bands gone, 1.6 s safety)
  and a **sprinkle** of 6 speckles (`b = U(3.5, 6)`, mixed colours) lands in a ring 40 to 90 units
  around you.
- **Window schedule (n = sheet number, from 1):**

| Sheet | min | max | width |
|---|---|---|---|
| 1 | 14 | 30 | 16 |
| 2 | 18 | 33 | 15 |
| 3 | 22 | 36 | 14 |
| 4 | 26 | 40 | 14 |
| 5 | 30 | 43 | 13 |
| 6 | 34 | 46 | 12 |
| 7 | 38 | 49 | 11 |
| 8 | 42 | 52 | 10 |
| 9+ | random from 22, 30, 38, 46 (never the same twice running) | min + width | max(8, 18 - n) |

  - If you are still bigger than a new sheet's `max` (after a spoil), raise that sheet's `min` to
    `r + 4` (same width), so there is never a dead end.
- **Life:** `L = (16 + 0.45 * min) * max(0.65, 1 - 0.035 (n - 1))` seconds.
  Sheet 1: 22.3 s. Sheet 4: 24.8 s. Sheet 8: 26.3 s. Sheet 12 (min 46): 23.9 s.
- **Lives:** 3 blank sheets. Every **5 prints in a row** without a spoil gives one back (max 3).

## Scoring

| Event | Points |
|---|---|
| Each bloom soaked up | 1 |
| A print | `10 * bands * fit * streak` |
| fit | x2 ("snug") if `r` is in the middle 40% of the window, else x1 |
| streak | x1, then +1 per print in a row without a spoil, max x5 |

- `bands` counts bands at the moment of printing (core not counted). A first sheet printed with 5
  bands, loose fit, x1: 50. A sheet-8 print with 11 bands, snug, x4: 880.
- Score pops in script beside the sheet as it lifts ("11 bands, snug, x4 = 880").
- **Run over** when you sink or the third sheet spoils. Show: score, best, sheets printed, most bands
  in one print, and the last 4 prints on the drying line. Tap to play again.
- Best score persists with `GameKit.best()` / `GameKit.saveBest(n)`.

## Difficulty curve (n = sheet number)

| Sheet | target blooms | heavy share | heavyMax | speedMul | lean (u/s^2) | comb every |
|---|---|---|---|---|---|---|
| 1 | 13 | 0.16 | 1.64 | 1.00 | off | off |
| 2 | 14 | 0.18 | 1.68 | 1.06 | off | off |
| 3 | 15 | 0.20 | 1.72 | 1.12 | off | 24 s |
| 4 | 16 | 0.22 | 1.76 | 1.18 | off | 22.5 s |
| 5 | 17 | 0.24 | 1.80 | 1.24 | 10 | 21 s |
| 6 | 18 | 0.26 | 1.84 | 1.30 | 12 | 19.5 s |
| 8 | 20 | 0.30 | 1.92 | 1.42 | 16 | 16.5 s |
| 10+ | min(24, 12 + n) | min(0.34, 0.16 + 0.02 (n-1)) | min(2.2, 1.6 + 0.04 n) | min(1.8, 1 + 0.06 (n-1)) | min(24, 10 + 2 (n-5)) | max(12, 24 - 1.5 (n-3)) s |

- **Combs** also start at 60 s of play if sheet 3 has not been reached.
- **Comb sweep:** 1.4 s warning (a row of tine shadows along the entry edge, a soft tick each
  0.35 s), then a dark walnut bar with steel tines every **36 units** crosses the whole bath in
  **2.6 s**. Directions cycle left-to-right, top-to-bottom, right-to-left, bottom-to-top. Anything
  within 26 units ahead of the bar is dragged at 0.8 x bar speed; within 10 units of a tine line the
  drag is 1.0 x (the "feathering"). Your input works at 50% while dragged. Sheets are not moved.
- **Return stroke (sheet 9 on):** 1.2 s after a sweep, a second sweep comes back the opposite way.
- **Target pacing:** a new player prints sheet 1 in 10 to 15 s, loses the run around sheet 6 to 9
  (3 to 4 minutes, usually by spoiling sheets while overgrown or by being caught bare after a
  print). A good player reaches sheet 14+ (8+ minutes). Random flailing should end in under 2 min
  (sheets spoil).

## Demo autopilot (`window.__game.demo(on)`)

`window.__game = { state: () => ({ mode, score }), demo(on) }` with modes `title | play | paused |
over`. The demo should look skilful (fat banded ink, a few prints on the line, a score):

- Each frame build a steering vector: **away** from every bigger bloom within `r + b + 50`
  (weight 1 / distance^2), plus **towards** a goal.
- Goal: if `r < min + 0.35 * width`, the nearest edible bloom whose colour differs from your outer
  band (fall back to any edible) that is not within 40 units of a bigger bloom. Otherwise the sheet
  centre. If `r > max`, wander away from food.
- During a comb warning, move perpendicular to the comb's travel towards the nearer side it has
  already passed, or stay still if none.
- Drive the ink's target velocity directly (no touch simulation).

## Art direction: a marbler's bath, ebru on Prussian blue

Nothing like our earlier games. Bank Shot is neon. Lantern Drift is a dark purple night lake with
an orange glow. Burrowbank is sunny paper-cut sand. Wheelthrown is moss and terracotta clay.
Griddlewise is a cobalt-tile screen print. Glasswright is limestone and jewel glass. Sow Far is a
pink and green risograph zine. Simmerstone is a pastel felt diorama. Tintrot is outlined tin toys on
walnut. Gulpwort is a coral sticker sheet. Glideleaf is a gouache picture book. Wickwalk is chalk on
slate. Whirlwhelk is black lacquer and gold. Billowby is a sepia engraving on parchment. Brimtilt is
a flat modernist poster on mustard. Stowpod is a 1970s space-age cabin. Dewplot is a marker plan on
vellum. Fernlace is a photograph of white frost on dawn glass.

Mottlemere looks like **looking straight down into a paper marbler's tray (ebru)**: a deep
**Prussian-blue** bath whose surface is veined with old, combed, tonal-blue ink, and on it bright
floating blooms of **chalk white, saffron, madder rose and verdigris**, each with the soft lighter
meniscus edge that real ink has on water. Your ink is a marbled "stone" of concentric bands. It is
our first marbling look, our first game built on **concentric colour bands and flowing veined
patterns**, and our first deep teal-blue ground. **No outlines in black, no paper-cut, no grain, no
halftone, no hatching, no glow, no gloss stroke, no stickers, no faces or characters.** Shapes are
never perfect circles (gentle wobble). Depth comes from the meniscus edge and one soft drop shadow
under each bloom.

### Palette

| Use | Hex |
|---|---|
| Bath ground (Prussian blue) | `#173a4f` |
| Old-ink veins (tonal set, background only) | `#1f4a62`, `#122f41`, `#20516a`, `#0f2a3a`, `#265870`, `#183f55` |
| Pale veins (background, 10% opacity) | `#f2ece0` |
| Vein edge lines (1 unit, 35%) | `#0d2533` |
| Bloom and tray-edge shadow, vignette | `#0b2230` |
| Ink: chalk white, its inner ring | `#f2ece0`, `#e2dacb` |
| Ink: saffron, inner ring | `#f2a93b`, `#dd9832` |
| Ink: madder rose (accent), inner ring | `#e05a7a`, `#c94c6a` |
| Ink: verdigris, inner ring | `#4fbf9a`, `#45ad8b` |
| Meniscus (every bloom edge: its colour 35% toward white; your ink's edge) | mixed; `#fff6e6` |
| Your core bead | `#fff6e6` |
| Threat dashed ring (around bigger blooms, 70%) | `#fff6e6` |
| Sheet paper (40% while floating, 100% when printed), chain lines (10% darker) | `#efe5d0` |
| Pencil (sheet circles, hatching, erasing border) | `#5a5048` |
| Drying line strip | `#0f2a3a` |
| Twine, pegs, peg springs | `#d9c7a5`, `#b8875a`, `#c9d2d6` |
| Bookplate label, its double rule, its text | `#f6efe2`, `#e05a7a`, `#173a4f` |
| HUD text on the strip | `#f6efe2` |
| Comb bar, tines, tine shadows (40%) | `#3a2a22`, `#c9d2d6`, `#0b2230` |
| Tray rim (zinc), its inner shadow | `#8fa3ad`, `#5d7380` |

### Shapes

- **The bath background** is a real marbling simulation, rendered once to an offscreen canvas and
  re-rendered only when a comb passes:
  1. Start with an empty list of polygons (96 vertices each).
  2. Drop 34 tonal "old ink" drops at random spots (radius 26 to 70; every 9th one pale cream at
     10%). Each new drop at centre `C` with radius `R` first pushes every existing vertex `P` out:
     `P' = C + (P - C) * sqrt(1 + R^2 / |P - C|^2)`. Then add its own circle.
  3. Subdivide edges longer than 8 units, then comb once vertically (tines every 58 units) with the
     tine rule: for a tine line through `B` moving along unit vector `M` with normal `N`,
     `P' = P + M * alpha * lambda / (|(P - B) . N| + lambda)`, alpha 20, lambda 12.
  4. Fill polygons oldest first, each with a 1-unit `#0d2533` edge at 35%. Then a soft radial
     vignette toward the rim.
  5. **Every comb sweep** applies the same tine rule to all background vertices (alpha 26,
     lambda 12, tines every 36, in the sweep direction) and re-renders. Cap total vertices around
     15,000 (drop the oldest polygons' detail first). The bath ends the run visibly combed.
- **Blooms:** a wobbly circle (radius times `1 + 0.012 (0.5 sin 3a + 0.3 sin 5a)`, phase drifting
  slowly), flat fill, an inner ring at 0.62 r in the darker shade, a 1.5-unit meniscus line just
  inside the edge, and a soft shadow 3 units down-right in `#0b2230` at 45%. Edible blooms breathe
  (scale +-3% at 1.2 Hz). **Bigger blooms** wear a thin dashed cream ring 3 units outside their edge
  (dash 4, gap 5), turning slowly. Evens show neither.
- **Your ink:** the bands as concentric wobbly circles, outermost first, the cream core bead in the
  middle, a 2-unit cream meniscus round the outside with a faint 6-unit halo at 20%, and one soft
  white sheen arc at the upper left (35%). Visible bands cap at 16; older inner bands merge visually
  (not in scoring).
- **Sheets:** a square of laid paper (side `2 * max + 28`) with deckled edges (1.5-unit random
  jag), chain lines every 14 units, a soft shadow, and the two pencil circles with short pencil
  hatching between them (the fit band). A tiny pencil cross marks the centre.
- **The print:** the printed sheet shows your bands exactly as they were, pulled into a slight
  teardrop toward the direction you were moving (as if the paper dragged the ink), on cream.
- **Drying line prints:** the same print scaled into 30 x 30 cards, each tilted a few degrees.
- **Comb:** a long dark walnut bar across the bath with a row of fine steel tines; tine tips leave
  short bright wakes.

### Motion

- **Soak:** the small bloom stretches toward you (ellipse 1.3 : 1) and is drawn in over 0.22 s; a
  ripple ring runs out from your edge (0.4 s, fading).
- **Band stolen:** the outer band peels off in a crescent that flows into the bigger bloom (0.3 s);
  your meniscus blinks during safety.
- **Print:** the sheet turns opaque and dips onto you (scale 1.0 to 0.96, 0.15 s), you vanish into
  it, the sheet lifts (scale up to 1.08, 0.2 s) and flies on an arc to the drying line (0.55 s),
  where a peg clips it and it swings (damped, 1.2 s). The oldest print drops off the line's end.
- **Sink (run over):** your bands slowly sink and blur from the outside in over 1.2 s, while the
  blooms drift on.
- **Comb:** blooms dragged by tines stretch into short pointed teardrops (along the motion) and relax
  back to round over 1 s after release.
- **Idle:** everything always drifts gently; the background never animates except by combing.

### Type

- **Script:** a calligraphic script for the title, "Sheet N", "too big", score pops and the game
  over card: `"Snell Roundhand", "Apple Chancery", "Brush Script MT", "Segoe Script", cursive`. Our
  first script voice (earlier games use rounded sans, heavy italic, geometric sans, chalk, Didone,
  copperplate, monospace, drafting lettering, finger-in-fog, tracked serif caps, slab serif, sticker
  lettering, humanist lowercase, typewriter and heavy serif).
- **Numbers:** `Georgia, "Times New Roman", serif` italic with old-style figures for the score and
  best, so digits stay readable. No font files.

## Sound (optional, WebAudio via `GameKit.sound`, silent until the first tap)

- Soak: a soft round "plip" (sine, short downward bend), pitch higher for smaller blooms; a new band
  adds a quiet fifth above it.
- Print: a breathy paper "thwip" (filtered noise burst) then two soft bell notes; the pitch of the
  second note rises with the streak.
- Band stolen: a low wobbly bloop. Sink: a slow falling tone.
- Comb warning: dry ticks; the sweep is a soft brushed noise across 2.6 s.
- Spoiled sheet: a short crumple (noise, fast decay). Haptics: light buzz on print, medium on band
  stolen, heavy on sink.

## Scope check (one evening)

One screen, one verb (relative drag), circles everywhere (cheap collision), one sheet at a time,
one comb event type. The background marbling is the only "clever" render and it runs once at start
and once per comb on a few thousand vertices. Bands are a simple list. No levels to author: the
whole curve is the tables above.

## Review note

Mottlemere is a one-finger casual game: drag to steer a bead of ink on a marbling bath, touch
smaller blooms to grow, and when you are the right size, glide onto the floating sheet to print it.
Bigger blooms take your outer band; the run ends if you are touched with no bands left or when three
sheets dry unprinted.
