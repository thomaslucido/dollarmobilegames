# Dewplot

**Tagline:** Place sprinklers. Wet every square. Beat the sun. (49 chars)

**Genre (registry):** sprinkler-coverage logic puzzle

**Accent:** `#3e9b57` (green marker, the watered lawn)

**Category:** GAMES_PUZZLE

## Trend and evidence

- **Trend:** logic deduction puzzles (scout report `data/scout/2026-12-07.md`, trend #1 and the
  scout's strongest candidate). A small grid, a few clues, one right answer, and the "aha" of
  ruling cells in or out.
- **Evidence:** a cat-themed logic grid puzzle is **#3 top free** in US iPhone Games on the
  2026-12-03 snapshot (`data/trends/2026-12-03.json`), and Sensor Tower (secondary summary) reports
  it reaching #1 by US downloads in Q3 2026. A classic number-place title and a number-match title
  are also in the same top free list. One snapshot only, so chart movement is not measured:
  **medium confidence** on the direction.
- **Genre spacing:** the last 6 games are a zero-gravity stow-and-find arcade (Stowpod), a
  tipping-chute paint flow puzzle (Brimtilt), a balloon-lift idle builder (Billowby), a radial
  shell match (Whirlwhelk), a fuse-route timing puzzle (Wickwalk) and a falling-leaf word glide
  (Glideleaf). None is a deduction puzzle. We have never built one.
- **Clear of the charting game:** that game is a one-per-row, one-per-column, one-per-colour-region
  placement puzzle where pieces may not touch, with hearts for wrong guesses. Dewplot has **none of
  that**: no colour regions, no one-per-row or one-per-column rule, no "may not touch" rule, no
  hearts, no animals, no number-place grid. Dewplot is about **coverage by line of sight**: each
  sprinkler waters its whole row and column until something blocks it, and every square of lawn
  must end up wet. The pressure is a sun clock across an endless run of gardens, not a level list.
- **Clear of our own games:** Burrowbank asked whether a bird had a clear line out, then removed it
  (arcade, no deduction). Dewplot places things, and the lines are what they cover. Glasswright
  placed shaped pieces to fill a window; Dewplot has no pieces, only single sprinklers whose
  places are forced by logic. Griddlewise sorted; Dewplot never sorts or swaps.
- **What we take and what we leave:** we take the trend's pleasures (a clean grid, clues that
  force moves, one right answer, a satisfying finish). We leave the regions, the animals, the
  hearts and the static level list. Dewplot is one endless run on one screen, gardens growing from
  5 x 5 to 8 x 8, against the sun.

## Name check

- `Dewplot`: "dew" (water on grass) + "plot" (a garden plot, and the plan you draw for it).
- Validator `nameClash` (same code as `scripts/validate.mjs`) returns **null** against all titles in
  `data/trends/2026-12-03.json`. No shared word, pun or sound-alike. Nothing about cats, and
  nothing that echoes "-doku", "sudoku", "-oku" or any number-place naming.
- Web: `"Dewplot" game app store` and `"Dewplot" game` found **no app or game** by that name
  (closest hits were unrelated: *The Dew*, a Steam story puzzle; *DewDrops*, a student jam game).
- First pick `Sprinklot` was **rejected**: the searches turned up *Sprinkle*, an existing
  water-spraying puzzle game on mobile, and *Sprnkls*, an existing match-3 app. Too close.

## The pitch

You are drawing up the watering plan for a row of little gardens, and the sun is already up. Each
garden is a square grid of dry, straw-coloured lawn with a few hedges and numbered stepping stones
dotted about. Tap a square of lawn to set a sprinkler there. It soaks its own square and sprays
along its row and column, in all four directions, until it hits a hedge, a stone or the garden
wall. The squares it reaches turn green. Get every square of lawn green, without two sprinklers
spraying each other and with each stone touching exactly as many sprinklers as its number, and the
plan is approved. The next garden slides in, a bit bigger. The sun clock keeps running; solving
gardens buys back time. When the clock runs out, the lawn goes to straw and the run is over.

## The rules (shown to the player, one line each)

1. Tap the grass to place a sprinkler. Tap it again to take it away.
2. A sprinkler waters its own square and sprays up, down, left and right until a hedge, a stone or
   the edge stops it.
3. Every square of grass must be watered.
4. Two sprinklers must never spray each other.
5. A stone's number is how many sprinklers touch its sides (not corners).
6. (From garden 4) Keep the cactus dry: no spray may reach it.

## The twist (what makes it its own game)

1. **The board shows the logic.** Dry squares are straw, wet squares are green. You always see
   exactly what is left to cover, and every placement visibly paints a cross of green.
2. **The sun clock.** One continuous clock for the whole run. Solving a garden adds time, bigger
   gardens add more, breaking a rule costs time. It is a race of clear thinking, not of guessing.
3. **Keep the cactus dry.** From garden 4, potted cacti sit on the lawn. They must stay dry, so no
   sprinkler may stand anywhere in a cactus's row or column runs. One cactus can rule out a whole
   cross of squares at once, which is the key to the hardest gardens.
4. **Rule breaks are visible and fair.** You are never judged against a hidden answer. You lose
   time only when you break a rule that is plain on the board (a clash, a stone over its number, a
   wet cactus). Wrong-but-legal sprinklers cost nothing except the time you spend finding out.
5. **Clean plans pay.** A garden solved with no rule break grows a clean streak that multiplies
   every later garden's score until you slip.

A player would describe it as "the one where you place sprinklers to water every square of a lawn
before the sun dries it out", not as a version of any other game.

## Controls

One finger, portrait. Works the same with a mouse.

- **Tap** a grass square: place a sprinkler. Tap a sprinkler: remove it. That is the core verb.
- **Press and hold** a grass square for **0.30 s** (or right-click): toggle a **stake**, a small
  pencil cross meaning "no sprinkler here". Stakes are only notes; they never affect rules or
  scoring. Tapping a staked square places a sprinkler and clears the stake. A hold shows a growing
  pencil ring so the player knows it is working; moving more than 12 px cancels the hold.
- Tapping a hedge, stone or cactus does nothing (the cactus gives a tiny 2 px wobble).
- Hit areas are the whole cell. Minimum cell size is 42 px; boards are capped at 8 x 8 for this.
- Input is ignored for 0.45 s while a solved garden slides out and the next slides in.
- Tap the card to start, retry or resume.

## Layout (portrait)

All x positions are fractions of the play width `W`, y positions fractions of the height `H`. On
screens wider than `0.58 H`, centre a play column `0.58 H` wide and fill the sides with vellum and
the drafting grid.

| Zone | Where |
|---|---|
| HUD | top safe area to `0.12 H`. Plot label top left after the 60 x 60 px Back button gap (`PLOT 05` and `7 x 7` under it); score top right, `BEST 2140` under it |
| Sun clock (scale bar) | `0.135 H` to `0.175 H`, from `0.10 W` to `0.94 W`, sun icon at the left end `0.05 W` |
| Board | square, side `S = min(0.92 W, 0.60 H)`, centred horizontally, top at `0.21 H` |
| Rule strip | `0.21 H + S + 0.025 H`, one line of hint text centred, 14 px (tips on gardens 1 and 4, otherwise the current rule-break message, otherwise empty) |
| North arrow | bottom left, `(0.10 W, 0.92 H)`, 0.06 W tall, pure decoration |
| Title block | bottom right, `0.52 W` to `0.94 W`, `0.88 H` to `0.95 H`: a ruled box with `DEWPLOT`, `SHEET 05`, `CLEAN X3` (streak) |

## Board model

- Grid `n x n`, cells are one of: **grass** (must end wet), **hedge** (blocks spray, no number),
  **stone** (blocks spray, shows a number 0 to 4), **cactus** (from garden 4; does not block
  spray; may not hold a sprinkler; must stay dry).
- A sprinkler on grass `c` wets `c` and every cell reached by walking up, down, left and right from
  `c` until the next hedge or stone or the edge. A cactus on that walk does **not** stop it (it gets
  wet, which is a rule break). This set is the sprinkler's **view**.
- **Clash:** a sprinkler is in another sprinkler's view.
- **Stone over:** a stone has more sprinklers on its 4 orthogonal neighbours than its number.
- **Wet cactus:** a cactus is in any sprinkler's view.
- **Solved:** no clash, no stone over, no wet cactus, every stone exactly at its number, and every
  grass cell wet. Checked after every tap. Any valid solution counts (the generator guarantees
  there is only one, but the check is by rules, never by comparing to a stored answer).

## Puzzle generator

Every garden is generated at run time, with a unique solution that can be found by logic alone.
Seed with `Math.random`; no stored puzzles.

1. **Blocks.** Start all grass. Place `round(d x n^2)` blocks (density `d` from the curve) in
   **180-degree rotationally symmetric pairs** (the centre cell alone when `n` is odd), so gardens
   look designed. Reject a layout with any row or column made entirely of blocks.
2. **Cacti** (count `k` from the curve): pick `k` random grass cells, at least 2 apart (Chebyshev
   distance). Mark every grass cell in each cactus's view (computed as if the cactus were a
   sprinkler) as **forbidden**.
3. **Solution.** Shuffle the grass cells that are neither cactus nor forbidden. Walk them; place a
   sprinkler on any cell that is not yet wet (an unwet cell is never seen by another sprinkler, so
   this never clashes). Then every non-cactus grass cell must be wet, and no cactus may be wet;
   otherwise restart from step 1.
4. **Numbers.** Give every block its count of orthogonally adjacent solution sprinklers. At this
   point every block is a stone.
5. **Thin the clues.** In random order, try turning each stone into a plain hedge. Keep the change
   only if the logic solver (below, at the garden's level) still solves the whole garden. Stop once
   the share of blocks still showing a number has dropped to the curve's **clue keep** value (keep
   = 0 means remove every number the solver can spare).
6. **Accept** only if the logic solver at the garden's level solves the final garden, and the
   garden needs at least `n - 1` sprinklers. Otherwise restart.
7. **Budget:** generate the next garden while the current one is being played, in slices of at
   most 6 ms per frame. If 400 attempts fail, take the last solved candidate with all numbers kept
   (this should never happen at these sizes; log it in debug builds).

### Logic solver (also used by the demo)

State per grass cell: `unknown`, `sprinkler`, `empty`. Cactus cells are fixed `empty`. Apply rules
to a fixed point:

- **R1 view:** a cell in any sprinkler's view becomes `empty`.
- **R2 cactus:** every cell in a cactus's view becomes `empty` (done once at the start).
- **R3 stone full:** a stone with sprinklers = number: its unknown neighbours become `empty`.
- **R4 stone needs all:** sprinklers + unknown neighbours = number: those unknowns become
  `sprinkler`.
- **R5 last way to water:** a dry grass cell whose candidates (itself if unknown, plus the unknown
  cells in its view) number exactly one: that candidate becomes `sprinkler`.
- **Contradiction:** a dry cell with zero candidates, a stone over its number, or a stone that
  cannot reach its number.

**Level 1** = R1 to R5. **Level 2** = level 1, plus one-step trial: for an unknown cell, assume
`sprinkler`, run level 1; on contradiction it is `empty`. Assume `empty`, run level 1; on
contradiction it is `sprinkler`. Repeat until no change. Every rule is a sound deduction, so a
garden the solver completes has exactly one solution. The solver also records the **order** in
which cells were decided; the demo uses it.

## Scoring, clock, fail state, best

- **Sun clock:** starts at **90 s**, capped at **120 s**. It drains at `1.0 x` real time times the
  drain multiplier from the curve. Garden 1's clock does not start until the first tap of the run.
  The clock pauses during the 0.8 s "approved" stamp and slide.
- **Solve a garden:** clock `+ bonus` seconds (curve), and score
  `garden = (10 x grass cells + 5 x max(0, par - seconds taken)) x mult`, rounded.
- **Rule break:** when a tap creates one or more **new** rule breaks (clash, stone over, wet cactus):
  clock **-4 s** once for that tap, a red `-4` flies off the sun clock, and the garden is no longer
  clean. Breaks that stay on the board are not charged again; removing sprinklers is always free.
- **Clean streak:** `mult = 1 + 0.25 x clean`, where `clean` is the number of consecutive clean
  gardens solved before this one, capped at 8 (so x3.0). Solving a clean garden adds 1 to `clean`;
  solving a garden with any rule break scores at `x1` and resets `clean` to 0.
- **Par** (seconds): 5 x 5: 25, 6 x 6: 35, 7 x 7: 50, 8 x 8: 65.
- **Fail state:** the clock reaches 0. The sun icon swells, every dry grass cell browns to
  `#b89a5c` in a 0.6 s wave from the top, then the end card: **"THE LAWN WENT TO STRAW"**.
  It shows score, best, gardens solved, clean gardens, longest clean streak, time (m:ss), and a
  row of tiny thumbnails (up to 12) of the gardens you solved, drawn as green squares and dark
  blocks.
- **Best score** persists with `GameKit.best()` / `GameKit.saveBest(n)`. A new best gets a
  red-pencil ring drawn round the score on the card and `NEW BEST` lettered beside it.

## Difficulty curve (g = garden number in the run)

| g | Size | Block density `d` | Cacti `k` | Clue keep | Solver | Clock bonus | Drain x |
|---|---|---|---|---|---|---|---|
| 1 | 5 x 5 | 0.20 | 0 | 1.00 (all) | L1 | +20 s | 1.00 |
| 2 | 5 x 5 | 0.20 | 0 | 0.75 | L1 | +20 s | 1.00 |
| 3 | 6 x 6 | 0.19 | 0 | 0.65 | L1 | +30 s | 1.00 |
| 4 | 6 x 6 | 0.18 | 1 | 0.55 | L1 | +30 s | 1.00 |
| 5 | 7 x 7 | 0.18 | 1 | 0.45 | L1 | +42 s | 1.10 |
| 6 | 7 x 7 | 0.17 | 1 | 0.35 | L2 | +42 s | 1.10 |
| 7 | 7 x 7 | 0.17 | 2 | 0.25 | L2 | +42 s | 1.15 |
| 8 | 8 x 8 | 0.16 | 2 | 0.20 | L2 | +55 s | 1.15 |
| 9+ | 8 x 8 | 0.15 | 2 (3 every 3rd) | 0 | L2 | `max(30, 55 - 2 (g - 8))` s | `min(1.6, 1.15 + 0.05 (g - 8))` |

- **Teaching:** garden 1 shows the rules 1 to 5 one at a time in the rule strip, each staying until
  the player does the thing it describes (or 6 s). Garden 4 shows rule 6 and draws a pencil ring
  round the cactus for 2 s. Tips show on the first run only (stored with the best score key plus
  `-tips`); a `?` in the title block replays them.
- **Why it lasts 3+ minutes:** estimated novice solve times are 25, 20, 35, 40, 55, 60 s for
  gardens 1 to 6. Clock: 90 → 85 → 85 → 80 → 70 → 52 → about -14, so a first run ends in garden 6
  at about **3.5 to 4 minutes**. A strong player (10, 8, 15, 18, 25, 28, 32, 40, then about 45 s per
  8 x 8) banks time to the 120 s cap early, then loses about 10 to 25 s per garden from garden 11,
  so good runs reach gardens 13 to 16 at **9 to 12 minutes**.
- **Expected scores:** first run 1,200 to 2,500. A good run 8,000+.
- **Tuning knobs** for QA if runs are far from 3 to 5 minutes for a first-timer: start clock (90),
  clock bonuses, the drain multiplier, the rule-break cost (4 s) and the clue keep values.
- **Generator knob:** if 8 x 8 gardens are accepted too rarely (open lawns with few blocks can be
  ambiguous), raise their block density by up to 0.04 before touching anything else.

## Demo autopilot (`window.__game.demo(on)`)

Expose `window.__game = { state: () => ({ mode, score }), demo }` with mode one of
`title | play | paused | over`. `demo(true)` starts a run if on the title or over card, and the
autopilot plays through the same input function a finger uses.

- It places sprinklers in the **logic solver's decision order**, one tap every **0.45 s ± 0.15 s**,
  skipping `empty` decisions except that it drops a stake on about 1 in 4 of them (hold gesture),
  so it looks like a person reasoning. It never breaks a rule.
- **Screenshot fast-forward:** `demo(true)` at the start of a run silently solves gardens 1 to 5 as
  clean gardens with plausible times (score and streak computed as normal) and opens garden 6, so
  store shots show a 7 x 7 garden with a cactus, part watered, a streak of x2.25 and a score over
  1,500. `demo(false)` hands control back.
- Every demo tap draws a graphite fingertip ring (radius 18 px, fades in 0.3 s).

## Art direction: a landscape architect's marker plan on drafting vellum

Nothing like our earlier games. Bank Shot is neon. Lantern Drift is a purple night lake.
Burrowbank is sunny paper-cut sand. Wheelthrown is moss and terracotta clay. Griddlewise is a
cobalt-tile screen print. Glasswright is limestone and jewel glass. Sow Far is a pink and green
risograph zine. Simmerstone is a pastel felt diorama. Tintrot is outlined tin toys on walnut.
Gulpwort is a coral sticker sheet. Glideleaf is a gouache picture book. Wickwalk is chalk on slate.
Whirlwhelk is black lacquer and gold. Billowby is a sepia engraving on parchment. Brimtilt is a flat
modernist poster on mustard. Stowpod is a 1970s space-age cabin.

Dewplot looks like **a garden designer's plan drawing, rendered with alcohol markers on cool
drafting vellum**, seen straight from above. A faint pale-blue drafting grid under everything,
crisp **graphite** linework, and colour laid on in **streaky translucent marker strokes**: you can
see each stroke, and where two overlap the colour is darker. Hedges are drawn with the plan symbol
for shrubs (scalloped circles) with the architect's **45-degree grey cast shadow** to the lower
right. Corrections are made in **red pencil**. Plan-sheet furniture frames the screen: a scale bar
(the sun clock), a north arrow and a ruled title block. It is our first top-down plan view, our
first cool grey-white ground and our first marker-rendered look. No black outlines, no gloss, no
glow, no paper-cut, no felt, no chalk texture, no halftone, no hatching, no gradients except the
marker streaks themselves.

| Use | Hex |
|---|---|
| Vellum (background) | `#e8edee` |
| Under-sheet (edge of the next sheet, slide-in) | `#d5dcde` |
| Drafting grid (8 mm squares ≈ 24 px, 1 px, 35%) | `#8fb3c4` |
| Graphite (board lines, type, sprinkler rings, north arrow) | `#3c4247` |
| Light pencil (stakes, guide lines, secondary text) | `#7d858a` |
| Straw marker (dry grass), its streaks | `#dcc88f`, `#cfb877` |
| Grass marker (wet grass), its overlap streaks (accent) | `#5fb168`, `#3e9b57` |
| Spray cyan marker (spray lines, sprinkler quadrants, clock fill) | `#2fa8d0` |
| Spray mist (soft wash under fresh spray, 0.4 s) | `#bfe4ef` |
| Hedge dark, hedge lobe highlight | `#2f5d40`, `#477a55` |
| Cast shadow (hedges, stones, cactus pots, the sheet) | `#b8c1c3` |
| Stone (concrete marker), its edge | `#c3c5bf`, `#8e928c` |
| Cactus pot, cactus, spines | `#c96f4a`, `#6f9440`, `#f2eee2` |
| Sun (clock icon) | `#f2c84b` |
| Red pencil (rule breaks, low clock, stamp, new best) | `#d23b32` |
| Burnt straw (fail wave) | `#b89a5c` |

- **Marker fill:** every coloured cell is a base fill at 85% opacity plus 3 to 4 diagonal strokes
  (45°, width `0.32` of the cell, round caps, 30% opacity, in the streak colour), slightly
  overshooting and undershooting the cell by 1 to 3 px at random so it looks hand-rendered. Stroke
  jitter is fixed per cell (seeded), never flickering.
- **Board:** graphite outer line 2.5 px, cell lines 1 px at 55%. A cast shadow of the whole sheet
  (6 px down-right in `#b8c1c3`) sits under the board.
- **Sprinkler:** the irrigation plan symbol: a vellum disc (radius `0.30` cell) with a 2 px graphite
  ring and two opposite quadrants filled spray cyan, slowly rotating (one turn per 3 s) while the
  garden is unsolved.
- **Spray lines:** from each sprinkler, a 2 px spray-cyan dashed line (dash 5, gap 5) along the
  centre of its row and column to the end of its view, with the dash offset moving outward at
  30 px/s so the water visibly flows. Small open cyan arcs (droplet ticks) every other cell.
- **Hedges:** 5 to 7 overlapping scalloped lobes forming a near-round shrub filling 86% of the cell,
  hedge dark with a lighter lobe highlight upper-left, cast shadow offset `0.08` cell down-right.
- **Stones:** a rounded square (radius `0.12` cell, 78% of the cell) in concrete marker with its
  edge line and a cast shadow. The number is lettered in graphite in the centre at `0.5` cell
  height. When a stone has exactly its number, a small graphite tick appears at its top right.
- **Cactus:** a terracotta pot rim (circle, 70% of the cell) seen from above, with a round green
  cactus inside drawn as a 6-pointed ribbed star and tiny spine dots. When wet, the cactus droops
  (scales to 85% and tilts 12°) and gets a red-pencil ring.
- **Stake:** a light-pencil cross, 30% of the cell, slightly uneven.
- **Rule breaks** are **redlined**: a wobbly red-pencil ring round each offending sprinkler, stone
  or cactus, and for a clash the spray line between the two sprinklers turns red. The rule strip
  says which rule, for example `TWO SPRINKLERS SPRAY EACH OTHER`.
- **Motion:**
  - Place: the sprinkler symbol pops in (scale 0.6 → 1.08 → 1.0 over 0.18 s); spray travels out
    along all four directions at **16 cells/s**, and each cell it reaches is "marked" green with a
    0.12 s marker swipe (the strokes draw in left to right), under a brief mist wash.
  - Remove: the symbol shrinks out in 0.12 s; cells no longer watered fade back to straw in 0.2 s.
  - Solve: the spray lines pulse once, a red `APPROVED` stamp (ruled box, rotated -8°) thumps onto
    the board (scale 1.4 → 1.0, 0.18 s), points count up in the title block, then the sheet slides
    up and off as the next garden's sheet slides up from below (0.45 s, ease in-out).
  - Clock: the cyan fill shortens smoothly. Under 15 s it turns red pencil and the sun icon pulses
    once a second; under 5 s it pulses twice a second.
- **Type: drafting lettering-guide strokes.** A new voice for us (earlier games use rounded sans,
  heavy italic serif, condensed caps, slab serif, old-style caps, humanist lowercase, wide
  grotesque, sticker lettering, geometric sans, chalk script, Didone, copperplate, monospace and a
  heavy lowercase grotesque). All text is drawn in code as **single-stroke lettering** like a
  draftsman's lettering template: uppercase A to Z, digits 0 to 9 and `+ - x : . , / ? !` defined as
  polylines and arcs on a 4-wide by 6-high unit grid, stroked with round caps and joins at a stroke
  width of `0.11 em`, upright, letter spacing `0.35 em`. No font files and no system font for
  visible text. Score at 34 px in graphite; labels at 11 to 13 px; stone numbers at half a cell.
  Big words (title, card headings, the stamp) are **drawn on stroke by stroke** (each stroke
  animates over 0.04 s) the first time they appear, like someone lettering them.
- **HUD:** `PLOT 05` and `7 X 7` top left (after the Back gap), score top right, `BEST 2140`
  under it. The sun clock below as a drafting **scale bar**: alternating graphite and vellum blocks
  every 10 s with tick labels `0 30 60 90 120` under it; the remaining time fills over it in spray
  cyan. The sun icon (yellow marker disc, 8 short graphite rays) at the left end.
- **Title screen:** a garden being solved by the demo autopilot (slowed to 0.8 s per tap) under a
  vellum sheet panel at the top: `DEWPLOT` lettered on stroke by stroke at 52 px, a ruled line
  under it, `A WATERING PLAN AGAINST THE SUN` at 12 px, and `TAP TO WATER` at the foot in 14 px.
- **Cards:** a vellum sheet with a ruled title-block border, heading lettered on, stats in two
  columns with ruled lines between rows, the garden thumbnails, and `TAP TO DRAW A NEW PLAN` at
  the foot. Pause card: `PAUSED`, `TAP TO GO ON`.

## Sound (optional, WebAudio via `GameKit.sound`, silent until the first tap)

- Place: a soft "tsk-tsk-tsk" (three short filtered noise ticks, 0.03 s each, 60 ms apart) like a
  sprinkler head turning.
- Remove: one pencil tick (noise, 0.02 s, high-passed).
- Stake: a tiny pencil scratch (noise, 0.05 s, band-passed around 3 kHz).
- Rule break: a dull low "thup" (sine 120 Hz, 0.1 s).
- Solve: the stamp thump (sine 90 Hz, 0.08 s) then three rising sine notes (C, E, G), one step
  higher per clean streak level.
- Clock under 10 s: a soft wood tick each second. Out of time: a falling sine sweep.
- No music.

## Review note

Tap to start. Tap a grass square to place a sprinkler (tap it again to remove it) so that every
grass square is watered, no two sprinklers spray each other, and each stone touches as many
sprinklers as its number; the game ends when the sun clock at the top runs out.
