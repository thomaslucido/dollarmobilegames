# Pitchposy

**Tagline:** Set the top of the arc. Drop a flower in every vase. (52 chars)

**Genre (registry):** arc-lob flower tossing

**Accent:** `#6fa392` (celadon glaze)

**Category:** GAMES_ARCADE

**Slug / bundle:** `pitchposy` / `com.thomaslucido.pitchposy`

## Trend and evidence

- **Trend:** artillery-style lob aiming. You shape an arc, let go, and watch it come down.
- **Source:** scout report `data/scout/2026-12-26.md`, trend #3, one of its two "best fresh lanes".
- **How strong is the evidence? Weak.** We hold one chart snapshot, `data/trends/2026-12-03.json`,
  23 days old on build night. One snapshot cannot show anything rising. The scout calls this signal
  weak: a few aiming and cannon titles in the US top free Games chart, none in the top 25. We chose
  the lane because it adds a verb the studio does not have, not because the chart demands it.
- **Why not tile-pair matching?** Its evidence is better (one title at #9 free), but the lane is
  crowded and every version we sketched was still "tap two alike". A paid app needs a clearer idea.
- **Spacing from our own games:** the last six are elephant tactics, crane cargo, ink absorb-and-grow,
  frost territory, sprinkler logic and find-and-stow. **Bank Shot** is the one to stay clear of: it is
  slingshot golf, where you pull back and release. Pitchposy has no pull-back, no power meter and no
  angle. **Quayswing** also drops things into containers, but there you time a swing; here you place
  a point and picture a curve.

## Name check (2026-12-26)

- `nameClash()` from `scripts/validate.mjs`, against every title in `data/trends/`: no clash.
- Web search `"Pitchposy" game app store`: no app or game of that name.
- Web search `"Pitch Posy" OR "Pitchposy" OR "Pitch a Posy" video game flowers vase`: none found.
- Rejected on the way: **Lumpington** (one letter from an existing iOS game), **Wontoss** (a dumpling
  tossing game exists) and **Lobbelia** (an existing iOS RPG has nearly the same name). The dumpling
  and sugar-lump themes went with them, because games with those themes exist.
- Web search for games about lobbing flowers into vases: many flower *sorting* games, and one itch.io
  comment about a game where you aim and fire flowers. No match for this design. A web search is not
  proof that none exists.

## The pitch

On a celadon plate lives a painted pangolin with a very good tail. Blue and white vases stand about
on rocks, ride on tortoises and balance on herons, and all of them are empty. Touch the sky to choose
the highest point of the throw, let go, and the pangolin flicks a flower up through that exact point
and down the other side. The higher it goes, the wider it blooms and the more it scores. The paint is
draining out of every vase, though, and one that turns white cracks.

The idea has an old cousin: pitch-pot, a party game of tossing arrows into a tall vase.

## The rules (shown to the player, one line each, on the title card)

1. Touch the sky to set the top of the throw. Let go.
2. Fill each vase before its paint drains away.
3. Higher throws bloom wider and score more.
4. A full vase gives its flowers back, plus one.
5. No flowers left ends the run.

## The twist (what makes it its own game)

1. **You place the peak, not the power.** The flower always passes through the exact point you
   choose. All the skill is in picturing the way down. On level ground the fall mirrors the rise; a
   vase up on a rock is met sooner, so you have to bend the picture.
2. **The brush runs dry.** On plate 1 the whole curve is painted for you. Each plate paints less of
   the fall, and from plate 5 only the rise. The player is taught, then trusted.
3. **Height is the bet.** High throws bloom fully and score triple. They also hang in the air longer,
   which matters when the vase is walking.
4. **One basket is everything.** Flowers are ammunition, lives and reward. Accuracy keeps you alive.

## Words used in the game

**Flower**, **basket** (flowers left), **vase**, **plate** (a level), **gold vase** (ends a plate),
**cracked** (time ran out), **BASKET EMPTY** (game over). Never "ammo", "shoot", "kill" or "die".

## Coordinates and layout (portrait, one screen)

- World units (u). `scale = min(W / 390, H / 760)`. The 390 u wide play area is centred; on wide
  screens the painted ground and glaze simply continue to both sides.
- **Table line** `y = 0` sits `90 u + safeBottom` above the bottom of the screen. All heights below
  are measured **up** from it. Extra screen height becomes more sky above.
- **HUD** in the top 64 u under the safe area: pause at the top left (right of the web Back zone),
  score in the centre with best under it, `PLATE 4` and six vase pips (five blue, one gold) at right.
- **Pangolin:** left, x 6 to 90, standing on the table. **Launch point** `X0 = 44, Y0 = 40`, the tip
  of its raised tail.
- **Basket:** below the table line at the left, a wide woven tray showing every remaining flower as an
  actual bud (up to 15) with a large number beside it. This is the most important readout: at 4 or
  fewer the number turns red and pulses.
- **Five columns** of ground, each 52 u wide, from x = 120 to 380 (centres 146, 198, 250, 302, 354).
  Each has a height from the plate layout and holds at most one vase.

### Plate layouts (column heights, left to right; repeat every 6 plates)

| Plate | Heights | Scene |
|---|---|---|
| 1 | 0, 0, 50, 50, 110 | rock steps and a pine |
| 2 | 0, 80, 80, 0, 0 | a flat-topped boulder |
| 3 | 50, 0, 0, 100, 100 | a pool between banks |
| 4 | 120, 120, 40, 40, 0 | a cliff going down |
| 5 | 0, 40, 140, 140, 50 | a tall crag |
| 6 | 100, 0, 0, 150, 150 | two crags and a stream |

These were checked by script with a still vase on every other column (a tall heron next door can block a
low vase for a moment; its bobbing or a steeper throw clears it). Every column can be reached, with a
window for the peak at least 14 u wide at peak height 520 (at least 10 u at height 430), even with the
narrowest vase. **Do not change heights without repeating that check.**

## Controls

- **Press** anywhere below the HUD: a gold ring shows the peak, with the rise painted from the tail.
  For touch, the ring sits **44 u above the finger** so it is never hidden. For a mouse it is at the
  pointer.
- **Drag** to adjust. **Release** to throw. A quick tap throws straight away at that point.
- **Clamp the peak:** x from 56 to 270; height from 80 to 540.
- **Cancel:** drag down below the table line and release (the ring fades to show it). This applies
  only to a press that began above the line.
- **Reload:** 0.5 s after each throw, and at most **3 flowers** in the air. Aiming is allowed during
  the reload; a release during it is held and thrown when ready (one held throw only).
- Pause also happens on background. The game-over screen ignores input for 0.6 s, then a tap restarts.

## The throw

- Gravity `G = 1400 u/s^2`. Fixed step 1/120 s for everything.
- For a peak at `(ax, h)`: `tUp = sqrt(2 (h - Y0) / G)`, `vx = (ax - X0) / tUp`, `vy = G tUp`.
- A vase rim at height `y` is met at `x = ax + (ax - X0) * sqrt((h - y) / (h - Y0))`.
- Physics treats the flower as one point P with radius 6. On the way up the bud leads and P is the
  bud. In the 0.16 s around the peak it opens and flips over. On the way down the **cut stem** leads
  and P is the stem's end, with the bloom trailing. The stem goes into the vase; the bloom stays out.

### What is painted while aiming

- The full rise, always, as a tapered white-slip brush stroke.
- The first part of the fall, as a fraction of its time from the peak to the table:
  plate 1 **100%**, plate 2 **60%**, plate 3 **35%**, plate 4 **15%**, plate 5 onward **0%**.
- A faint plumb line from the ring to the ground, always, to help judge the mirror.
- **The last throw's whole curve** stays as a pale dry stroke until the next flower lands, so a miss
  teaches the correction.

### Height and bloom (decided by peak height above the launch point, `h - Y0`)

| Band | Range | Flower | Points |
|---|---|---|---|
| Low | under 190 | small half-open bud | x1 |
| Middle | 190 to 359 | open five-petal bloom | x2 |
| High | 360 and up | full many-petalled peony | x3 |

Two thin cloud lines cross the sky at the band edges with a small `x2` and `x3` at the left. The ring
shows the current multiplier beside it.

## Landing (checked in this order each step)

1. **Kite:** P within 24 u of a kite centre: the flower snags and is lost.
2. **Vase mouth** (falling only): P crosses the rim height this step with `|dx| <= mouth/2 + 1`. It is
   in. In the outer 4 u (`|dx| > mouth/2 - 3`) it is a **lip shot**: a clink, and it counts, but only
   as x1. Compare against the rim's height in the previous step, because herons move.
3. **Vase side** (falling only): P is under the rim by up to 46 u with `|dx| < mouth/2 + 6`: lost.
   Rising flowers pass in front of vases.
4. **Ground:** P is inside a column and below its height + 6, or below the table, or x > 400: lost.

A lost flower bursts into loose petals. **Any vase counts**, whichever one you meant. A flower that
arrives where a vase was just filled or cracked is simply lost, so count before you throw.

## Vases

- **Wants 1, 2 or 3 flowers,** shown as that many round dots on its belly. Dots turn gold as flowers
  arrive, and the actual flowers stand in the vase, in the form they bloomed.
- **Paint is the timer.** The blue pattern drains from the top down as time runs out. In the last 3 s
  the vase rattles. All white: it cracks into clean pieces and **2 flowers** wither from the basket
  (never below 0).
- **Full:** the blue floods back, the vase rings, and it is lifted off by a painted cloud. Its flowers
  return to the basket **plus one** (basket maximum 15).
- **Three carriers:**

| Carrier | Rim height above its column | Movement |
|---|---|---|
| Rock (still) | 56 | none |
| Tortoise | 76 | walks to and fro between the centres of two neighbouring columns of equal height, constant speed, turns at each end; occupies both columns |
| Heron | 100 | balances the vase on its head; height goes up and down by 28, sine |

- **Arrival:** a random free column (tortoise: a random free equal pair; if there is none, use a still
  vase). A replacement comes 0.8 s after a vase leaves. If no column is free, retry every 0.3 s. A new
  vase fades in over 0.2 s but is live at once.

## Plates

- A plate is **5 ordinary vases, then the gold vase**. When the fifth is filled, any other vases on
  the plate bow out at no cost. One second later the gold vase arrives **alone**.
- The gold vase wants one more than the usual roll (maximum 3), can be on any carrier, and gives its
  flowers back **plus three**. If it cracks, it costs 2 as usual and another gold vase comes.
- Filling it finishes the plate. Flowers still in the air go back to the basket. For 1.2 s the old
  scene is wiped away left to right and the next is painted in behind it. The basket carries over.
- Cracked vases do not count toward the five.

## Difficulty curve (p = plate number, from 1)

| p | Vases at once | Paint time (s) | Extra per flower wanted after the first (s) | Mouth (u) | Wants 1 / 2 / 3 | Tortoise | Heron | Kites | Fall painted |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 19.0 | 3.00 | 46 | 100 / 0 / 0% | 0 | 0 | 0 | 100% |
| 2 | 2 | 17.9 | 2.88 | 45 | 60 / 40 / 0% | 0 | 0 | 0 | 60% |
| 3 | 2 | 16.8 | 2.76 | 44 | 60 / 40 / 0% | 30% | 0 | 0 | 35% |
| 4 | 2 | 15.7 | 2.64 | 43 | 30 / 50 / 20% | 30% | 20% | 0 | 15% |
| 5 | 2 | 14.6 | 2.52 | 42 | 30 / 50 / 20% | 30% | 20% | 1 | 0 |
| 6 | 3 | 13.5 | 2.40 | 41 | 30 / 50 / 20% | 40% | 20% | 1 | 0 |
| 8 | 3 | 11.3 | 2.16 | 39 | 15 / 50 / 35% | 40% | 30% | 1 | 0 |
| 10 | 3 | 9.1 | 1.92 | 37 | 15 / 50 / 35% | 40% | 30% | 2 | 0 |
| 15 | 3 | 7.85 | 1.32 | 34 | 10 / 40 / 50% | 40% | 30% | 2 | 0 |
| 25 | 3 | 5.35 | 1.00 | 34 | 10 / 40 / 50% | 40% | 30% | 2 | 0 |

- `paint(p) = 19 - 1.1 (p - 1)` up to plate 10, then `max(2, 9.1 - 0.25 (p - 10))`.
- `extra(p) = max(1, 3 - 0.12 (p - 1))`. A vase's time is `paint + extra * (wants - 1)`.
- `mouth(p) = max(34, 46 - (p - 1))`. The drawn lip is exactly this wide.
- Vases at once: 1 on plate 1, 2 on plates 2 to 5, 3 from plate 6; always 1 for the gold vase.
- Wants change at plates 2, 4, 7 and 11. Tortoises 30% on plates 3 to 5, 40% from 6. Herons 20% on
  plates 4 to 6, 30% from 7. Otherwise a still vase.
- Tortoise speed `min(46, 16 + 2.5 (p - 3))` u/s. Heron period `max(2.4, 4.2 - 0.12 (p - 4))` s.
- **Kites** (1 from plate 5, 2 from plate 9): centre x random 110 to 190, height random 230 to 300 for
  the first and 400 to 450 for the second. Each drifts 40 u either side on a 7 s sine, random phase.
  They are placed when the plate begins and stay.
- **Start:** 12 flowers. Maximum 15.

**Why it always ends.** A vase wanting `n` flowers breaks even at an accuracy of `n / (n + 1)`: 50%
for one, 67% for two, 75% for three. Later plates want more, so the bar rises by itself, and the paint
time keeps shrinking until nobody can keep up.

### Simulated run lengths (400 runs each, headless model of these exact rules)

| Player model | Hit rate | 10% / median / 90% | Median plate | Median score |
|---|---|---|---|---|
| Clumsy first-timer | 67% | 2:21 / 2:59 / 3:38 | 6 | 2,500 |
| First-timer | 73% | 2:38 / 3:23 / 4:08 | 8 | 3,830 |
| Regular | 80% | 3:28 / 4:34 / 5:42 | 14 | 7,720 |
| Strong | 86% | 5:54 / 7:08 / 8:08 | 26 | 17,010 |
| Near-perfect | 89% | 7:02 / 7:47 / 8:28 | 33 | 22,270 |
| Random tapping | 7% | 0:09 / 0:11 / 0:14 | 1 | 40 |

No run passed 10 minutes. These are bots with assumed aiming error and reaction time, **not people**.
If real first runs come in short, raise the starting basket to 14 first and leave the curve alone.
With no input at all a run ends at about 1:58.

## Fail state

The run ends when the basket is at 0 **and** no flower is in the air. A last flower that fills a vase
refills the basket and saves the run, so wait for it to land. Then the pangolin turns its empty basket
upside down and the end card shows BASKET EMPTY, score, best, plate reached, vases filled and "Tap to
play again". Save with `GameKit.saveBest(score)`.

## Scoring

- Each flower in a vase: **10 x its height multiplier** (lip shot: always x1).
- Each vase filled: **20 x the flowers it wanted**. Gold vase: **40 x**.
- No points are ever taken away. Example: a three-flower vase filled with three high throws is
  30 + 30 + 30 + 60 = 150.

## Teaching (first run only, one line above the basket)

1. Until the first throw: "Touch the sky. That is the top of the throw." A ring pulses at (100, 330).
2. After the first miss: "The fall mirrors the rise. Your last throw is still painted."
3. Start of plate 2: "The brush is running dry. Picture the rest."
4. First cracked vase: "No paint left. Watch the blue."

## Art direction: painted porcelain, celadon and cobalt

Our earlier looks are neon, night lake, paper-cut, matte clay, cobalt tile, stained glass, riso zine,
felt, tin toys, stickers, gouache, chalk, black lacquer, sepia engraving, modernist poster, 1970s
cabin, vellum plan, frost photograph, marbled ink, pixel art and Art Deco. None is ceramic painting
and none has a pale green ground.

The whole screen is **the surface of a glazed celadon plate**. The glaze is a flat, pale grey-green
with a net of fine crackle. The scenery is painted in cobalt washes and white slip. The vases are the
brightest things on screen: white porcelain with cobalt patterns, so they stand out at a glance. Red
belongs only to flowers, kites and warnings. The mood is calm and dry-witted.

Nearest neighbours to steer away from: Griddlewise (no blue ground, no tile grid), Simmerstone (no
stitches, no pastels), Tuskwhisker (no gold frames, no symmetry) and Billowby (no hatching, no
parchment).

### Palette

| Use | Hex |
|---|---|
| Celadon glaze (ground) | `#a9cfbd` |
| Crackle lines, plumb line | `#86b39f` |
| Foreground glaze, below the table | `#8dbba6` |
| Accent, deep celadon | `#6fa392` |
| Cobalt (all outlines, patterns, text) | `#1f3a8a` |
| Darkest cobalt (vase mouth, eyes) | `#0f2057` |
| Cobalt wash (rocks, pines, scenery) | `#8fa9dc`, at 35 to 60% |
| Porcelain and white slip (vases, strokes, clouds) | `#fbfcf7` |
| Iron red (blooms, kites, warnings), its line | `#cf3a26`, `#a3261a` |
| Bloom inner petals | `#e2543a`, `#f27f5e` |
| Second bloom colour: yolk, its line | `#eab64a`, `#b57f1d` |
| Third bloom colour: shell pink, its line | `#f3b3a6`, `#c4685a` |
| Gold (peak ring, filled dots, gold vase) | `#eab64a` |
| Leaves and stems | `#2f6b4f`, `#3d8263` |

Each flower is red, yolk or pink at random. This is only decoration.

### Drawing

- **Brush line:** every painted line is a filled shape that swells in the middle and tapers at both
  ends, 1.5 to 6 u wide. No uniform strokes except vase outlines (3 u cobalt).
- **Wash:** a flat translucent fill with a slightly darker 2 u rim, as if the pigment pooled.
- **Crackle:** about 40 irregular polygons, drawn once per plate to an offscreen canvas along with the
  scenery. Only vases, animals, flowers, kites and strokes are drawn every frame.
- **Ground columns:** rocks with uneven sides but **flat tops exactly at the column height**, with a
  darker cobalt line along the top so the edge is easy to judge. Side bumps stay within 2 u.
- **Vases:** wide lip, narrow neck, round belly no wider than the lip, 40 to 56 u tall. Four patterns:
  fish-scale arcs, leaf petals, wave bands, dots and rings. Patterns are clipped to the paint level.
  Gold vases have a gold lip, neck and foot.
- **Pangolin:** a low arch of overlapping cobalt scales with white edges, small pointed snout, one
  dark eye, a red scarf. The tail curls up and over. It bends back while aiming (further for higher
  peaks) and whips forward on release. It blinks, watches the flower, and nods at a filled vase.
- **Tortoise:** a domed shell with a hexagon pattern and a patient face. **Heron:** one long white
  brushstroke, a black-blue crest, one leg raised.
- **Kites:** iron-red diamonds with a white cross and a waving tail. The body is about 40 u across, to
  match its 24 u catch circle.
- **Lettering:** the title is drawn in code with a broad-nib pen: letters as centre lines, line width
  from 3 to 12 u depending on stroke direction, in cobalt on a white slip cartouche, with one falling
  peony as the dot of the `i`. All other text is `Cochin, "Iowan Old Style", Palatino, serif`, bold,
  cobalt; score 40 u, basket number 34 u, nothing under 15 u.
- **Title screen:** the pangolin and one large vase holding a peony, the title above, the five rules
  below, best score, and "Tap to begin". The start tap does not throw a flower.

### Motion

- Landing: the vase dips 3 u and springs back in 0.2 s; two water drops hop out.
- Filled: blue floods up in 0.25 s, then the cloud lifts the vase away in 0.6 s. Returned flowers fly
  back to the basket one by one, 0.06 s apart. **The count updates at once**, whatever the animation
  is doing, and the column is free at once.
- High throw landing: 8 petals drift down.
- Miss: 5 petals and a small cobalt smudge that fades in 1 s.
- Cracked: 6 to 8 white pieces drop and fade in 0.5 s. No screen shake.
- Respect reduced motion: no petals, and the plate change is a 0.3 s fade.

## Sound (optional, through `GameKit.sound`, silent until the first tap)

- Throw: soft whoosh, triangle 220 Hz, 0.08 s.
- Landing: a porcelain ping, sine, 0.25 s, at 1047, 1319 or 1568 Hz for the 1st, 2nd or 3rd flower.
- Lip shot: a quick double tick at 2093 Hz. Filled: 1568 then 2093 Hz. Gold: 1047, 1319, 1568, 2093.
- Miss: triangle 160 Hz, 0.1 s, quiet. Cracked: three square ticks at 900, 700, 500 Hz, very quiet.
- Haptics: light on landing, medium on filled, heavy on cracked and on game over.

## Demo autopilot (`__game.demo(on)`)

Run the game as a pure `step(state, dt, action)` so the demo and any test can use the same rules.

1. Whenever a throw is ready, list the vases that still need a flower after counting those already in
   the air toward them. Sort by paint time left, least first.
2. For each, try 12 peak heights spread from 300 to 520 (and at least 50 above the rim). For each
   height, find when the flower would reach the rim, where the rim will be then (repeat 4 times for
   moving vases), and solve `ax = X0 + (x - X0) / (1 + sqrt((h - y) / (h - Y0)))`.
3. Simulate that throw against kites, other vases and the ground. Use the first one that goes in. Show
   the ring moving there for 0.5 to 1 s, then release. If nothing works, wait 0.15 s and try again.
4. When `demo(true)` is called in the first 3 s of a run, first play plates 1 to 4 instantly by
   running the same autopilot through `step`, then continue in real time from the start of plate 5.
   The score is therefore one the autopilot really earned. If that hidden run ends early, repeat it.

In the model this autopilot lasts 6.5 minutes or more in 98% of runs and always reached plate 5. Any
touch by the player during the demo is ignored until `demo(false)`.

`window.__game = { state: () => ({ mode, score }), demo }`, with mode `title | play | paused | over`.

## Scope

One screen, one gesture, one projectile, three carriers, one hazard, six lists of five numbers. The
hard parts are the brush drawing and the pangolin. If time runs short, cut in this order: the fourth
vase pattern, water drops, the scene wipe (use a fade). Never cut the last-throw stroke or the
draining paint: the game cannot be read without them.

## Review note

Touch the sky to choose the highest point of a throw and let go. The pangolin tosses a flower through
that point; land it in a vase. Fill vases before their blue paint drains. The run ends when the basket
of flowers is empty.
