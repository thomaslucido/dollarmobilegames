# Fernlace

**Tagline:** Trace the frost. Close the loop. Freeze the drops. (50 chars)

**Genre (registry):** frost-trail territory capture arcade

**Accent:** `#6aa9d0` (rime blue)

**Category:** GAMES_ARCADE

## Trend and evidence

- **Trend:** territory capture by trail. You steer a point that leaves a line behind it. Close the
  line back onto ground you already hold and the space it encloses becomes yours. While the line is
  open it is the thing you can lose.
- **Evidence:** scout report `data/scout/2026-12-12.md`, trend #1 and the scout's first pick. A
  trail-capture title sits in the 12-03 US top free snapshot and on Apple's year-end free games
  list (secondary source). Two grow-by-absorbing titles are in the same top free list, so "watch
  your area grow" sessions are popular right now. There is only one chart snapshot, so confidence
  is low to medium and the evidence is directional.
- **Genre spacing:** the last 6 games are find-and-stow (Stowpod), sprinkler logic (Dewplot),
  tipping-chute flow (Brimtilt), balloon-lift idle (Billowby), radial shell match (Whirlwhelk) and
  fuse-route timing (Wickwalk). None of them claims area. Trend #2 (absorb-and-grow) was the
  runner-up; trend #3 (unjam) sits too close to Burrowbank and Stowpod.
- **What we take and what we leave:** we take the verb (lay a line out, close it, watch the area
  fill) and the visible risk of an open line. We leave out everything else the trend's chart games
  share: there are **no rival players, no arena, no coloured player blobs, no skins, no
  leaderboards against bots**. It is a single-player game against the weather.
- **Checked against Wickwalk (our other line game):** in Wickwalk you draw a fuse ahead of a
  spark and the length of the line is time. In Fernlace there is no drawing ahead: the line is the
  trail of a frost tip you steer like a cursor, the point is **enclosing space**, and the danger is
  water drops crossing the open line. Different verb, different goal, different fail.

## The pitch

Dawn, a very cold morning, seen from inside a window. Frost has already crept in around the edge
of the glass. You are the frost: one bright crystal tip that grows a fine feathered thread wherever
you steer it. Lead the thread out across the clear glass and back onto frost, and the pocket you cut
off freezes over in a rush of fern-shaped ice. But the glass is wet. Warm drops bead up and run down
it, and if one touches your thread while it is still open, the thread melts. Trap a drop inside a
pocket instead, and it freezes into a glittering ice bead worth a lot of points. Freeze most of the
glass before the drops wear you down, and the next morning begins, colder and wetter.

## The rules (shown to the player, one line each, on the title card)

1. Drag anywhere to steer the frost tip.
2. Off the frost, the tip spins a thread. Bring it back to frost to close it.
3. Closed pockets freeze. The biggest open space always stays clear.
4. A drop touching your open thread melts it. Three melts and the morning is lost.
5. Trap drops in a pocket to freeze them for big points.

## The twist (what makes it its own game)

1. **The enemy is gravity, not rivals.** The only hazards are water drops, and they behave like
   water: they bead up near the top of the clear glass, run downhill, slide sideways along any frost
   ledge they land on, collect in low pockets and **merge into fatter, faster drops** when they
   touch. Reading where the water will run is the skill.
2. **Fat drops thaw frost.** A drop of size 3 or more melts the frost it rests against, eating back
   into your claimed area and even tunnelling down through thin frost walls. Leaving drops alone is
   never free, which keeps the player moving.
3. **Lassoing.** Touching your own open thread also closes it, so you can throw a small loop
   anywhere on the glass and freeze an island of frost in mid-air, around a drop if you are quick.
   Islands become new safe ground and new anchors for the next thread. Catching several drops in one
   close multiplies their points.
4. **"The smaller side freezes."** After any close, every pocket of clear glass that is cut off from
   the biggest open space freezes. One clear rule, no colour regions to read.
5. **Mornings, not an arena.** Each morning is a fresh pane with a coverage target. Reach it and the
   frost locks, the sun burns it off, and the next morning starts with more and faster drops.

A player would describe it as "the frost game where you lasso raindrops", not as a version of an
area-grab arena game.

## Words used in the game

- **Morning:** one round (Morning 1, 2, 3...). Fresh glass each time.
- **Frost:** claimed area. **Glass:** unclaimed area.
- **Rim:** the frost border round the edge of the glass at the start of every morning. It never
  thaws, so the tip always has somewhere safe.
- **Thread:** the open line the tip lays on glass.
- **Chill:** a life. Three per run, shown as three small frost stars.
- **Bead:** a frozen drop.

## Controls

- **Relative drag, like a trackpad.** Touch anywhere and drag. The tip moves by the same offset as
  the finger times **1.2**, capped at **300 units/s**, so the thumb never covers the tip. The tip's
  target is `tipAtTouchStart + (finger - fingerAtTouchStart) * 1.2`, clamped to the board, and the
  tip chases that target at the speed cap.
- **Lift** and the tip stops where it is. Stopping on frost is safe. Stopping out on the glass is
  allowed but risky, because the open thread stays exposed.
- There is no second control. No buttons during play except a small pause (two fog-wiped bars,
  top-left).
- Mouse: click-drag behaves the same.
- Haptics (`GameKit.buzz()`): short on every freeze, double on a melt, long on morning clear.

## Layout (portrait, one screen)

- **Board units:** the glass is **360 units wide**; its height fills the safe area below the HUD
  (typically 620 to 700 units). Scale to fit width with `GameKit.fitCanvas()`.
- **HUD band (top, 56 units):** a strip of thick fog on the top of the glass. Score centre, morning
  number left (after the pause bars), chills right. All HUD text is "finger-written" in the fog
  (see Art).
- **Coverage gauge:** a thin horizontal line under the HUD band, frosting from left to right as
  coverage grows, with a small `#6aa9d0` notch at the target percentage. When the line passes the
  notch the morning is won.
- Nothing else on screen. No arena border graphics, no minimap.

## Board model

- **Grid:** cell = **4 units**, so 90 columns; rows = `floor(boardHeight / 4)`. Each cell is one of
  `RIM`, `FROST`, `GLASS`, `THREAD`. Frozen drops (beads) are cosmetic, stored as a list.
- **Rim:** the outer **3 cells** on every side start as `RIM`. `RIM` counts as frost for movement
  and closing but never thaws and does not count towards coverage.
- **Coverage** = `FROST cells / (all cells - RIM cells)`.
- **Thread rasterising:** each frame, step the tip's grid cell from the previous cell to the new
  one with **4-connected** steps (no diagonal jumps), so a thread always seals the flood fill. Every
  `GLASS` cell the tip enters becomes `THREAD`.
- **Closing:** a close happens when the tip, while a thread is open, enters (a) any `RIM` or
  `FROST` cell, or (b) a `THREAD` cell that is **more than 8 cells back** along the current thread
  (the last 8 are ignored so wiggles and reversals do not self-close). On a close:
  1. All `THREAD` cells become `FROST`.
  2. Flood fill (4-connected) all `GLASS` cells into connected pockets.
  3. The **largest** pocket stays `GLASS`. Every other pocket becomes `FROST`.
  4. Any drop whose centre lies in a pocket that froze becomes a bead (scored, see below).
  5. Animate the freeze (see Motion). Logic is instant; only the reveal is animated.
- **Thread start:** the tip leaving frost onto glass starts a thread. Remember the last frost cell
  it left from as the **anchor** (for respawn after a melt). If thaw leaves the tip standing on
  glass, a thread starts right there with the anchor at the nearest frost cell.

## Drops (the only hazard)

- **Size** 1 to 5. Radius = `4 + 2.5 * size` units (6.5 to 16.5).
- **Spawning:** a drop beads up on a random `GLASS` point in the **top 35% of the open glass**
  (by row), at least **60 units** from the tip and from every thread cell. It shows for **0.8 s** as
  a faint fog ring that swells into the drop; during that time it is harmless and does not move.
  If no legal point exists, skip that spawn.
- **Movement** (per frame, continuous position, collisions against the grid):
  - If the cells under the drop's bottom edge are glass, it **falls** at fall speed with a slow
    sideways wobble (`vx = 14 * sin(t * 2.1 + seed)` units/s).
  - If frost (or rim) is under it, it **runs** sideways along the ledge at run speed in its current
    direction (start direction: random). If it meets frost to the side, it reverses. When the ledge
    ends, it falls again.
  - Drops never enter frost. A drop boxed into a gap narrower than itself stays put and quivers.
- **Merging:** two drops whose circles overlap merge into one at their size-weighted average
  position, size = sum (capped at 5). Pop of a few spray dots. Speed rises with size:
  `speed * (1 + 0.15 * (size - 1))`.
- **Thaw:** a drop of **size 3** thaws every `FROST` cell (never `RIM`, never beads) within
  `radius + 4` units of its centre once every **0.30 s**; **size 4 or 5** every **0.15 s**. Thawed
  cells become `GLASS`. This is how fat drops eat into claimed area and sink through thin walls.
- **Streaks:** each drop leaves a clear wet streak that fades over 2 s (cosmetic only).

## Melts, chills and the fail state

- If any drop's circle touches a `THREAD` cell, or touches the tip while the tip is off frost, the
  thread **melts**: all `THREAD` cells revert to `GLASS` (animate as the thread beading up and
  dribbling away over 0.4 s), the player loses **1 chill**, and the tip pops back to its anchor
  (nearest frost cell if the anchor thawed) with **1.2 s** of safety (tip blinks; drops pass
  through the tip but a new thread can still be melted after the safety ends).
- **Run over** when the third chill is lost. Show: final score, best score, morning reached, beads
  frozen. Tap to play again.
- Clearing a morning restores **1 chill** (max 3).
- Best score persists with `GameKit.best()` / `GameKit.saveBest(n)`.

## Scoring (n = morning number)

| Event | Points |
|---|---|
| Each glass cell that freezes (thread cells included) | `1 * n` |
| "Big freeze": a single close that freezes 10% or more of the glass | `+300 * n` |
| Each drop frozen into a bead | `60 * size * n` |
| Lasso multiplier: drops caught in one close | bead points x (number caught), max x4 |
| Morning cleared | `+1000 * n` |
| Overshoot: each whole percent of coverage above target on the clearing close | `+25 * n` |

A full glass is roughly 13,000 to 15,000 cells, so a first morning is worth about 10,000 to
14,000 points, and bead play is what separates good scores from great ones. Score pops show as
small finger-written numbers that fade upward.

## Difficulty curve (n = morning number)

| Morning | Target coverage | Spawn every (s) | Max drops | Start drops | Fall (u/s) | Run (u/s) | Starts with |
|---|---|---|---|---|---|---|---|
| 1 | 70% | 2.80 | 4 | 2 | 55 | 44 | plain rim |
| 2 | 72% | 2.46 | 5 | 3 | 65 | 52 | plain rim |
| 3 | 74% | 2.17 | 6 | 3 | 75 | 60 | one size-2 drop |
| 4 | 76% | 1.91 | 7 | 4 | 85 | 68 | one size-3 drop (thaws) |
| 5 | 78% | 1.68 | 8 | 4 | 95 | 76 | two size-2 drops |
| 6+ | 80% | max(0.9, 2.8 * 0.88^(n-1)) | min(12, 3 + n) | min(6, 1 + n) | min(150, 55 + 10(n-1)) | 0.8 x fall | one size-3 + two size-2 |

- **Within a morning:** after **40 s** on the same morning, spawn interval x0.8 ("the room warms");
  after **75 s**, x0.65 and new drops spawn at size 2. Stalling gets expensive.
- **Tip:** speed cap 300 u/s, constant across the run. The tip does not speed up; the water does.
- **Target pacing:** a new player clears Morning 1 in about 50 to 70 s and loses the run around
  Morning 3 or 4 (3+ minutes). A good player gets to Morning 7 or 8 (8+ minutes).
- **Morning change:** 1.6 s transition (see Motion); then the grid resets to rim only, the tip
  starts at the bottom centre of the rim, and the start drops bead up.

## Demo autopilot (`window.__game.demo(on)`)

`window.__game = { state: () => ({ mode, score }), demo(on) }` with modes `title | play | paused |
over`. The demo should play well enough that store screenshots show a half-frozen pane, some beads
and a good score:

- Each step, pick a target: the lowest drop that sits within 90 units of frost (it has usually run
  down into a pocket). Plan a box or loop around it: leave frost perpendicular to the edge, go 30
  units past the drop, run across, and come back to frost, about 3 to 5 straight segments.
- Before each segment, reject it if any drop is predicted (straight-line, 0.6 s ahead) to come
  within 30 units of the segment; pick the next candidate, or if there is none, cut a thin strip
  (40 units deep) along the frost edge furthest from all drops.
- Steer by moving the tip target directly (skip touch simulation).

## Art direction: frost on dawn glass, a macro photograph

Nothing like our earlier games. Bank Shot is neon. Lantern Drift is a dark purple night lake with an
orange glow. Burrowbank is sunny paper-cut sand. Wheelthrown is moss and terracotta clay.
Griddlewise is a cobalt-tile screen print. Glasswright is jewel-coloured stained glass with lead
lines and limestone. Sow Far is a pink and green risograph zine. Simmerstone is a pastel felt
diorama. Tintrot is outlined tin toys on walnut. Gulpwort is a coral sticker sheet. Glideleaf is a
gouache picture book. Wickwalk is chalk on slate. Whirlwhelk is black lacquer and gold. Billowby is
a sepia engraving on parchment. Brimtilt is a flat modernist poster on mustard. Stowpod is a 1970s
space-age cabin. Dewplot is a marker plan on vellum.

Fernlace looks like **a close-up photograph of frost growing on a cold windowpane at first light**:
shallow depth of field, a soft defocused dawn outside, and razor-fine white ice in focus on the
glass. It is our first "photographic" look, our first game built around **blur and depth of
field**, and our first almost-monochrome palette (whites and cool greys over a soft warm/cool
background). There are **no outlines, no flat colour fills, no paper, no texture of any craft
medium, no characters**. Distinct from Glasswright on purpose: **no colour in the glass, no lead
lines, no window frame, no arch**. The glass fills the screen edge to edge, so it reads as frost,
not as "a window".

**Must not look like an area-grab arena game:** never flat coloured territory blobs, never a
coloured player square with a coloured trail, never a grid floor, never multiple player colours.
Claimed area is translucent, feathered white ice; unclaimed area is clear glass with the blurred
dawn behind it.

### Palette

| Use | Hex |
|---|---|
| Dawn outside, top (blurred sky) | `#f3c7a2` |
| Dawn outside, middle (haze) | `#c4c4cc` |
| Dawn outside, bottom (snow in shade) | `#6d8297` |
| Blurred tree line (very soft, lower third) | `#4f6378` |
| Bokeh discs (18 to 30% alpha) | `#ffe8cc`, `#fff6ea` |
| Glass fog film (6% white over clear glass) | `#ffffff` |
| Frost body (85% opacity, background glows through) | `#e9f3f8` |
| Frost fern quills and highlights | `#f7fbff` |
| Frost cool shading, inside feather troughs | `#9cc4da` |
| Rime edge (frost meets glass) | `#ffffff` |
| Thread core | `#ffffff` |
| Thread and tip cold glow (30%) | `#a9dcf2` |
| Tip core / accent / coverage notch | `#6aa9d0` |
| Drop rim (40%) | `#3d4f63` |
| Drop body (refraction: top of drop dark, bottom light) | `#50657c` to `#ffe3c6` |
| Beads (frozen drops) | `#dff4ff`, sparkle `#ffffff` |
| Melt flash (brief, warm) | `#ffb48a` |
| Fog band (HUD, 55% over glass) | `#e8eef3` |
| Shadow under finger-written text | `#1e2a38` at 25% |

### Shapes

- **Background:** a vertical three-stop gradient (top, middle, bottom above), a very soft dark band
  of blurred tree shapes across the lower third, and 10 to 14 bokeh discs (radius 20 to 60 units)
  that drift extremely slowly. Pre-render this layer once to an offscreen canvas (draw with
  `ctx.filter = 'blur(12px)'` or large soft radial gradients).
- **Frost:** pre-render one full-board **fern texture** offscreen at load: procedurally grown
  feathers (a stem, then side quills at +/-60 degrees every 4 to 6 units, each quill with smaller
  barbs, 3 levels deep, thin white strokes 0.6 to 1.5 px at device scale) spreading from many seed
  points, over the frost body colour. Claimed cells reveal this texture through a mask canvas, so
  frozen pockets look like real fern frost, not filled shapes. Add sparse bright sparkle points
  (1 px) that twinkle slowly.
- **Rime edge:** the boundary between frost and glass gets a bright white line with tiny needle
  crystals (2 to 5 units) bristling out onto the glass, so every edge looks crystalline, not
  pixelated. Smooth the cell staircase (marching squares or a blur pass on the mask) so edges never
  look blocky.
- **Thread:** a 2 px white core with short side needles every 6 units at +/-60 degrees (like a
  single frost quill) and a soft `#a9dcf2` glow. It glitters as it grows.
- **Tip:** a six-armed ice star, 7 units radius, each arm with two little barbs, `#6aa9d0` core
  dot, slowly rotating. A faint twinkle every second.
- **Drops:** glossy lenses. Body is a vertical gradient that is **upside-down** relative to the sky
  (dark on top, warm light at the bottom) like real refraction, a thin darker rim, a white specular
  highlight upper-left, a small warm caustic crescent at the bottom, and a soft shadow offset 2 units
  down-right. They stretch slightly (5 to 10%) in the direction they move.
- **Beads:** small round ice spheres with a six-point sparkle, left in the frost as a record of
  every drop caught.
- **HUD type, "finger-written in the fog":** the top band is thick fog. Score, morning and the
  title are drawn as if wiped with a fingertip: use the system rounded font
  (`ui-rounded, system-ui, sans-serif`, weight 700) as a **mask that clears the fog**, so the
  letters show the brighter, sharper background through them, with soft 2 px edges, a faint dark
  shadow for contrast, and an occasional tiny drip running down from a letter. Numbers that change
  are re-wiped (old number fogs back over 0.3 s). Chills are three small frost stars; a lost chill
  melts into a drip that runs down the band. No other fonts, no boxes, no panels.
- **Title card:** "Fernlace" finger-written large in the fog across the middle of a fully fogged
  pane, the five rules small below it, "tap to begin" wiped in last. The frost tip draws a small
  loop around the title while it waits.

### Motion

- **Freeze:** when pockets freeze, frost grows **outward from the closing thread** across each
  pocket over 0.5 to 0.8 s (reveal the mask by BFS distance from the thread), with a white shimmer
  sweeping along the growth front. Big freezes add a soft white flash (10% alpha, 0.2 s).
- **Bead:** a trapped drop clouds over white from the outside in (0.3 s), then a six-point sparkle
  pops and the score number floats up.
- **Melt:** the touched point flashes warm `#ffb48a`, the thread breaks into tiny beads that slide
  down 20 units and vanish (0.4 s), the tip blinks back to its anchor.
- **Thaw:** frost cells near a fat drop go glossy and dissolve into glass with a slight darkening
  ring, so the player sees the ice being eaten.
- **Morning clear:** the frost locks with a bright sweep top to bottom, then warm light rises from
  the bottom and the frost **sublimates** away (fades to clear in 1.0 s), the fog band wipes a new
  morning number. Total 1.6 s.
- **Ambient:** bokeh drifts, sparkles twinkle, drops wobble. Everything slow and hushed. 60 fps,
  delta time.

## Sound (optional, WebAudio via `GameKit.sound`, silent until the first tap)

- Thread growing: a very faint high tick every 12 units (pitch rises with thread length).
- Freeze: a crackle (short filtered noise burst) and a soft glassy chord; bigger freezes ring
  longer.
- Bead: one bright bell-like ping, rising a step for each extra drop in the same close.
- Merge: low "plip". Melt: soft hiss plus a falling two-note sigh.
- Morning clear: a slow rising three-note chime. Run over: one low muted tone.
- All synthesised, no samples.

## Scope check (one evening)

One screen, one verb (drag to steer), a grid flood fill, simple drop physics, three render layers
(pre-rendered background, masked pre-rendered frost texture, live drops/thread/tip/HUD). No
levels to author: mornings are generated from the table above.

## Review note

Tap to start, then drag anywhere to steer the frost tip. Lead its thread across the clear glass and
back onto frost to freeze the enclosed area, and avoid the running water drops, which melt an open
thread; three melts end the run.
