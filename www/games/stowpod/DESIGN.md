# Stowpod

**Tagline:** Find it floating. Tap to stow. Don't let the pod fill. (54 chars)

**Genre (registry):** zero-gravity stow-and-find arcade

**Accent:** `#e8731c` (tangerine, the lit locker windows and the middle stripe)

**Category:** GAMES_CASUAL

## Trend and evidence

- **Trend:** tidy-up / room-sort object finding (scout report `data/scout/2026-12-05.md`, trend
  #1 and the scout's strongest candidate). Look over a cluttered scene, pick out the right items,
  and put each one where it belongs until the mess is gone.
- **Evidence:** a tidy-up title is **#1 top free** in US iPhone Games on the 2026-12-03 chart
  snapshot (`data/trends/2026-12-03.json`), released 11-18. Two more tidying titles are in the same
  top free list. AppMagic (via search summary) counts **20+ room-sort / tidy titles launched in
  November 2026** and calls tidying a likely next trend. One snapshot only, so chart movement is
  not measured: **medium confidence** on the direction.
- **Genre spacing:** the last 6 games are a tipping-chute paint flow puzzle (Brimtilt), a
  balloon-lift idle builder (Billowby), a radial shell match (Whirlwhelk), a fuse-route timing
  puzzle (Wickwalk), a falling-leaf word glide (Glideleaf) and a flytrap snap arcade (Gulpwort).
  None is an object-finding game. We have never built one.
- **Clear of our own games:** Gulpwort taps things that **move along a fixed path** and the test
  is timing. Stowpod's test is **seeing**: picking one exact object out of a drifting heap, then
  tapping it at leisure. Griddlewise sorts stacks by flavour on a still board; Stowpod has no
  stacks, no columns and no swaps. Whirlwhelk matches three alike; Stowpod never matches anything
  to anything on the board, only to a locker's request.
- **Clear of the charting games:** no rooms, no houses, no baskets, no furniture, no drag-to-bin,
  no levels to "finish", no cleaning, no cats. The scene is a weightless capsule in orbit, the
  clutter **moves on its own**, and there is a real fail state (the pod fills up). The look is a
  1970s space-age interior, not a cosy flat-shaded home. The name shares no word or sound with any
  title in `data/trends/` (checked with the validator's `nameClash`).
- **What we take and what we leave:** we take the trend's pleasures (a satisfying "found it!", a
  visible pile going down, quick calm-ish sessions). We leave the static rooms, the level list and
  the no-fail calm. Stowpod is one endless run on one screen, about scanning under pressure.

## Name check

- `Stowpod`: "stow" (what you do) + "pod" (where you are). No shared word, pun or sound-alike with
  any of the 299 titles in `data/trends/2026-12-03.json` (validator `nameClash` returns null).
- Web: `"Stowpod" game app store` and `"Stowpod" iPhone game` found no app or game by that name
  (closest hits were an unrelated social app "Storipod" and a Shopify app "Stowfly").
- First pick `Tumblestow` was **rejected**: the search turned up *Tumblestone*, an existing
  puzzle game on the App Store, which is a sound-alike.

## The pitch

A cosy little 1970s orbital pod has been jolted, and everything aboard came loose. Socks,
wrenches, bananas, cassette tapes and rubber ducks drift slowly round the cabin, spinning, sliding
behind each other, bouncing softly off the padded walls. Three stow lockers along the floor each
light up with **one exact thing** they want back. Spot it in the drifting heap, tap it, and it
zips into its locker. But the ceiling vent keeps puffing out more loose stuff, faster and faster.
When the pod holds 40 loose things, it is jammed and the run is over.

## The twist (what makes it its own game)

1. **Nothing holds still.** In zero gravity the clutter drifts, tumbles and slides behind other
   things. The thing you saw a second ago is somewhere else now. Finding is a moving target, not a
   static hidden-object picture.
2. **Lockers ask for exactly one thing.** Not a category: *that* orange-striped sock, not the teal
   one. As the run goes on, look-alike colour variants of the same object fill the pod.
3. **The mess never stops coming.** A vent keeps adding loose things. You are not finishing a
   room; you are keeping ahead of the heap. Get it down to 6 and the pod is **Shipshape** for a
   bonus and a short breather.
4. **Thruster burns.** From 90 s, the pod fires its thrusters now and then. A lamp warns you, then
   everything aboard lurches to one wall in a heap and bounces back out, reshuffled.
5. **The magnet.** Now and then a horseshoe magnet floats in. Tap it and every metal thing in the
   pod (wrenches, spoons, scissors, keys) clangs into the scrap tin at once.

A player would describe it as "the one where everything floats around a space pod and you have to
spot the exact sock the locker wants", not as a version of any other game.

## Controls

One finger, portrait, taps only. Works the same with a mouse.

- **Tap a floating item:** if it matches any lit locker's request (same type **and** colour), it
  zips into that locker. That is the only verb.
- **Hit test:** an item is under the finger if the tap is within its hit radius
  (`0.5 x item size + 10 px`). If several items are under the finger, **a matching item always
  wins** over a non-matching one, then the front layer over the back, then the nearest centre.
  This keeps overlaps fair.
- **Wrong tap** (the finger is on an item, but nothing under it matches): the item gets a little
  shove away from the finger and spins faster, the streak resets, and the vent immediately puffs
  **one extra item** ("you knocked something loose"). This stops tap-spamming.
- **Tap on empty space:** nothing happens. No penalty.
- **Tap the magnet:** it pulls in every metal item (see below).
- Tap the card to start, retry or resume.

## Layout (portrait)

Fractions of the play width `W` and height `H`. On screens wider than `0.5 H`, centre a play
column `0.5 H` wide and fill the sides with the padded wall.

| Zone | Where |
|---|---|
| HUD | top safe area to `0.10 H`. Score top right, `best` under it, streak badge to its left. Leave the 60 x 60 px Back button gap at top left |
| Load gauge | a row of 40 small rounded pips across `0.105 H` to `0.125 H`, inset `0.05 W`. One pip per loose item |
| Pod cabin | a rounded rectangle from `0.14 H` to `0.79 H`, inset `0.03 W`, corner radius `0.12 W`. The items live inside this, inset 4 px |
| Vent | a round grille at top centre of the cabin, `(0.5 W, 0.16 H)`, radius `0.055 W`. New items puff out here |
| Portholes | two decorative portholes on the cabin wall, at `(0.16 W, 0.34 H)` and `(0.84 W, 0.58 H)`, radius `0.09 W`, drawn **behind** the items |
| Alarm lamp | a small dome at the cabin top right `(0.86 W, 0.165 H)`: off, amber when a burn is coming, red when the load is 32+ |
| Triple stripe | three bands (gold, tangerine, brown) running across the bottom of the cabin, `0.79 H` to `0.82 H` |
| Stow wall | `0.82 H` to `0.96 H`: three lockers side by side, each `0.29 W` wide with `0.025 W` gaps |
| Scrap tin | a small tin at the right end of the stripe; only animates when the magnet fires |

## Items

16 item types, each drawn in code as a simple chunky silhouette (see Art direction), with up to 3
colour variants. **Item size** is `0.13 W` across the longest side in the front layer.

| # | Item | Metal | Colour variants (first is the default) |
|---|---|---|---|
| 1 | Tube sock (striped cuff) | | tangerine stripes, teal stripes, brown stripes |
| 2 | Wrench | yes | teal, tangerine, cream |
| 3 | Banana | | gold, avocado (unripe), brown-spotted |
| 4 | Toothbrush | | tangerine, teal, pink |
| 5 | Pencil | | gold, avocado, rust |
| 6 | Headphones | | brown, tangerine, teal |
| 7 | Rubber duck | | gold, pink, teal |
| 8 | Book | | rust, avocado, teal |
| 9 | Juice pouch with straw | | tangerine, pink, avocado |
| 10 | Spoon | yes | cream, gold, teal |
| 11 | Scissors | yes | tangerine, teal, pink |
| 12 | Key | yes | gold, cream, rust |
| 13 | Mitten | | rust, teal, gold |
| 14 | Cassette tape | | brown, tangerine, cream |
| 15 | Yo-yo | | pink, gold, avocado |
| 16 | Sprout in a pot | | rust pot, teal pot, gold pot |

- Every request is a **type + colour** pair. The locker window shows that item, full size, in
  its colour, on a lit plate.
- **Depth:** each item is either **front** (scale 1.0, drawn on top) or **back** (scale 0.82,
  mixed 18% toward the wall colour, drawn under the front items). Back items can still be tapped.

## Drift physics (simple, no item-to-item collisions)

- Each item has a position, a velocity, an angle and a spin. Items **overlap freely** (they are at
  different depths). Only the cabin walls are solid.
- **Walls:** bounce with restitution `0.85` off the rounded cabin rectangle (treat each item as a
  circle of radius `0.5 x size`).
- **Drift speed:** each item keeps a target speed `s(t)` in a random direction. Every frame,
  speed eases toward `s(t)` at 1.5 per second, so shoves and burns fade back to a calm drift.
  Every 3 to 6 s each item turns its heading by up to ±40°.
- **Spin:** uniform in `±spin(t)` rad/s, kept per item.
- **Puff in:** a new item leaves the vent at a random downward angle (±60° from straight down) at
  `3 x s(t)`, scale-pops 0 to 1 over 0.2 s, with a cream puff cloud (4 discs, 0.4 s).
- **Stow:** the tapped item flies to its locker window along a short arc in **0.28 s**, shrinking
  to 60%, spinning one turn. It counts as stowed (and leaves the load) on the tap, not on arrival.

## Requests

- Three lockers, each with **one** request at a time. The three requests are always **different
  types**.
- **Pick a request** from items that are loose in the pod right now (never from an item mid-zip).
  Weight each candidate type + colour pair by `count^1.5` (so the commonest things get asked for
  first and the heap really goes down), and add `x1.5` if any copy of it is in the back layer
  after 120 s (keep the hunt honest).
- After a stow, that locker's door clunks shut, then a new request lights up after **0.35 s**.
- If a request's item somehow leaves the pod (the magnet took the last metal one), the locker
  flicks to a new request at once, no penalty.
- If there are fewer than 3 distinct loose types, the spare locker stays dark until one arrives.
- **No timers on requests.** The pressure is the load, not a clock on each locker.

## Scoring, fail state, best

- **Stow:** `10 x multiplier` points.
- **Streak:** a stow within **3.0 s** of the previous stow adds 1 to the streak; a slower stow
  sets it to 1; a wrong tap sets it to 0. Multiplier: x1 at 0 to 2, x2 at 3 to 5, x3 at 6 to 9,
  x4 at 10 to 14, x5 at 15+.
- **Back-layer find:** +5 extra (not multiplied). Small, but it rewards looking deep.
- **Shipshape:** when the load drops to **6 or fewer**, +150 points, a "SHIPSHAPE" banner, and the
  vent rests for **3 s**. It can trigger again only after the load has been back above 12.
- **Magnet:** +5 per metal item pulled in (not multiplied, streak unchanged).
- **Load:** the number of loose items in the pod, shown as the 40-pip gauge. Pips are gold up to
  24, tangerine from 25 to 31, red from 32. At 32+ the alarm lamp turns red and pulses, and
  `GameKit.buzz()` fires once each time the load crosses up through 32.
- **Fail state:** the load reaches **40**. Everything in the pod drifts slowly toward the screen
  (scales up 1.25x over 0.8 s), the vent grille pops off, and the end card slides up: **"THE POD
  IS FULL"**. It shows score, best, time (m:ss), items stowed, best streak, magnets caught and
  Shipshapes.
- **Best score** persists with `GameKit.best()` / `GameKit.saveBest(n)`. A new best gets a
  tangerine starburst behind the score on the card.
- Score is shown as a plain number with thin-space thousands (`4 260`).

## Difficulty curve (t = seconds into the run)

- **Start:** 14 items already loose, from 6 types, one colour each, all front layer.
- **Vent interval:** `p(t) = max(0.90, 2.40 - 0.0075 t)` seconds per item, then after 240 s
  `max(0.65, 0.90 - 0.0008 (t - 240))`. **Minimum clutter:** while the load is under 10, the
  interval is `0.6 x p(t)`, so the pod never looks empty for long.
- **Drift speed:** `s(t) = min(0.10, 0.04 + 0.00025 t)` W/s.
- **Spin:** `spin(t) = min(1.0, 0.3 + 0.003 t)` rad/s.

| t | vent (s/item) | drift (W/s) | types | colours | back layer | new things |
|---|---|---|---|---|---|---|
| 0 s | 2.40 | 0.040 | 6 | 1 each | 0% | sock, wrench, banana, duck, book, cassette |
| 30 s | 2.18 | 0.048 | 8 | 1 each | 30% | pencil, headphones; back layer begins |
| 60 s | 1.95 | 0.055 | 10 | 3 types get a 2nd colour | 30% | spoon, mitten; **magnet** every 40 ± 5 s |
| 90 s | 1.73 | 0.063 | 12 | 3 types with 2 | 35% | juice pouch, key; **thruster burns** every 24 ± 4 s |
| 120 s | 1.50 | 0.070 | 14 | 6 types with 2 | 45% | scissors, toothbrush |
| 150 s | 1.28 | 0.078 | 16 | 6 with 2, 2 with 3 | 45% | yo-yo, sprout |
| 180 s | 1.05 | 0.085 | 16 | all have 2, 4 with 3 | 50% | |
| 240 s | 0.90 | 0.10 | 16 | all have 2, 8 with 3 | 50% | slow creep after this |

- Colours and back layer apply to **new** puffs; items already loose keep theirs.
- **Thruster burn:** telegraph **1.5 s** (alarm lamp amber, a chunky arrow on the wall pointing
  to the side the heap will slide to, a rising hum). Then for **1.0 s** every item accelerates at
  `1.2 W/s²` toward that side (left, right, top or bottom), piles up against the wall, and bounces
  back out. The cabin shakes ±3 px. Taps work throughout. Burns never land within 4 s of a magnet.
- **Magnet:** floats in from the vent like any item, drifts at `0.6 x s(t)`, glows with a soft
  pulsing tangerine ring so it is easy to see. Stays until tapped or 14 s pass (then it drifts out
  through the vent). Only one at a time. It does not count toward the load.
- **Capacity check (why it lasts 3+ minutes):** at the start a player sees 3 targets in about 14
  items of 6 types and stows one every ~1.2 s (0.8/s) against 0.42 items/s from the vent, so the
  heap shrinks and early Shipshapes teach the bonus. At 120 s there are about 20 type + colour
  pairs and half the stuff is in the back; an average player stows about 0.55/s against 0.67/s
  puffed in, plus a magnet every 40 s (about -0.1/s), so the load creeps up slowly. After 180 s
  the vent outpaces anyone but the sharpest eyes. A new player jams at **about 3 to 4 minutes**; a
  strong player passes 5 to 6 minutes.
- **Expected scores:** first run 1 000 to 2 500. A good run 6 000+.
- **Tuning knobs** for QA if runs are far from 3 to 5 minutes: the vent slope (0.0075), the vent
  floor (0.90), the jam load (40), the streak window (3.0 s) and the back-layer share.

## Demo autopilot (`window.__game.demo(on)`)

`demo(true)` starts a run if on the title or over card, and an autopilot plays it. `demo(false)`
hands control back. It taps through the same input function a finger uses, so the screen shows
real play. Expose `window.__game = { state: () => ({ mode, score }), demo }` with mode one of
`title | play | paused | over`.

- **Look time:** after each stow, wait a random `0.45 to 0.80 s` ("finding it"), then tap the
  matching loose item that is nearest the previous tap, preferring the front layer. Aim at the
  item's position **at the moment of the tap** (it moves).
- **Human slips:** 3% of taps go to a same-type, wrong-colour item if one exists (a believable
  wrong tap), so the screen shows the penalty now and then.
- **Magnet:** tap it 0.8 s after it appears.
- **Show the hand:** every demo tap draws a brown fingertip ring (radius 18 px, fades in 0.3 s).
- It should survive **4+ minutes** with a score over 3 000, so screenshots show a busy pod, a
  partly filled gauge, colour variants and a streak of x3 or more.
- For store screenshots, `demo(true)` may silently fast-forward the run to about 150 s (like
  Brimtilt), so the first frame already shows all 16 types, back-layer items and a real score.

## Art direction: a 1970s space-age cabin

Nothing like our earlier games. Bank Shot is neon. Lantern Drift is a purple night lake.
Burrowbank is sunny paper-cut sand. Wheelthrown is moss and terracotta clay. Griddlewise is a
cobalt-tile screen print. Glasswright is limestone and jewel glass. Sow Far is a pink and green
risograph zine. Simmerstone is a pastel felt diorama. Tintrot is tin toys with heavy black
outlines on walnut. Gulpwort is a coral sticker sheet. Glideleaf is a gouache picture book.
Wickwalk is chalk on slate. Whirlwhelk is black lacquer and gold. Billowby is a sepia engraving on
parchment. Brimtilt is a flat modernist poster on mustard.

Stowpod looks like **the inside of a 1970s space-age capsule, drawn like a period illustration**:
cream quilted vinyl wall panels, chunky rounded moulded-plastic shapes, the classic **gold /
tangerine / chocolate triple stripe**, avocado and teal accents, round portholes onto a deep
violet sky with the blue curve of the Earth. It is our first space setting, our first game with
the 70s stripe palette and our first with thin **chocolate-brown** (never black) outlines. Every
item is a flat fill with **one darker same-hue shade band** on its lower-right edge (two-tone cel
shading) and a **3 px chocolate outline**. Corners are always generously rounded. No gradients
except the porthole sky, no glow except the magnet ring, no paper grain, no halftone, no gloss
stroke, no die-cut white borders, no black.

| Use | Hex |
|---|---|
| Cream wall (cabin background) | `#f2e6cc` |
| Quilt seams (rounded rectangles, 64 px grid, 3 px) | `#e2d0aa` |
| Outer hull / side fill beyond the cabin | `#e6d6b4` |
| Chocolate (outlines, text, locker doors, porthole rings) | `#4b2a1a` |
| Gold (stripe top band, gauge pips, lit plate) | `#eaa628` |
| Tangerine (accent: middle stripe, lit locker glow, streak badge) | `#e8731c` |
| Avocado | `#7c8a1f` |
| Teal | `#2f9e9a` |
| Rust | `#a8321e` |
| Dusty pink | `#e09a87` |
| Item cream (socks, spoons, keys) | `#fbf3df` |
| Porthole bezel | `#d8c39a` |
| Space (porthole glass, two stops) | `#23193b` to `#352657` |
| Earth limb / atmosphere line | `#3f7fb5` / `#9cc6e4` |
| Load pips: empty / 25-31 / 32+ | `#e2d0aa` / `#e8731c` / `#c8321e` |
| Back-layer haze (18% mix toward) | `#f2e6cc` |

- **Shade band:** each item colour has a shade at about 78% lightness of the base (for example
  tangerine `#e8731c` shades to `#b9561a`). Draw it as a clipped offset copy of the silhouette,
  so it reads as moulded plastic, not a gradient.
- **Cabin:** cream quilted panels; the cabin edge is a 10 px chocolate rounded rectangle with a
  4 px gold inner line. The vent is a chocolate disc with cream slots that spin a little when it
  puffs. Portholes are chocolate rings with 8 bolts, a bezel, violet space, a few cream stars and
  a slow-turning Earth curve (rotates 360° every 4 minutes).
- **Lockers:** chocolate doors with rounded corners and a round window (`0.20 W` across). An idle
  window is dark (`#352657`). A lit window has a gold plate with a soft tangerine ring and the
  requested item drawn on it. On a stow, the door clunks shut (drops 4 px and back), the window
  goes dark, and a small tally of stows under each locker ticks up.
- **Motion:**
  - Drift and spin are always on, slow and dreamy at the start.
  - Stow zip: a short arc into the window, a puff of three cream discs at the window.
  - Wrong tap: the item jerks 10 px away, a chocolate "bonk" star flashes on it for 0.2 s, and
    the vent coughs out one extra item.
  - Streak: the badge (tangerine pill with `x3` in cream) bounces 12% on each step up.
  - Shipshape: the triple stripe sweeps across the cabin left to right in 0.5 s behind the
    banner.
  - Burn: arrow on the wall, cabin shake, a tangerine flame flicker outside the porthole.
  - Magnet: everything metal snaps in a fan of quick curves to the scrap tin with a clang.
- **Type:** **heavy lowercase grotesque with a stepped triple shadow**, a new voice for us
  (earlier games use rounded sans, heavy italic serif, condensed caps, slab serif, old-style caps,
  humanist lowercase, wide grotesque, sticker lettering, geometric sans, chalk, Didone,
  copperplate and monospace). Use `"Helvetica Neue", Helvetica, Arial, sans-serif`, weight 800 to
  900, **lowercase**, tracking -0.02 em. Big words (title, banners, score) get three offset
  copies behind them, 3 px down-right each, in gold, tangerine and chocolate, like a 70s record
  sleeve. Small labels (best, load, stats) are plain chocolate at 12 px, weight 700, lowercase.
  Score at 36 px, tabular numerals.
- **HUD:** score top right with the stepped shadow, `best 4 260` under it, the streak pill to its
  left (hidden at x1). The load gauge under the HUD with the word `load` at its left end.
- **Title screen:** the pod drifts on its own (demo autopilot, slowed) behind a cream rounded
  panel at the top: `stowpod` in 64 px stepped-shadow lettering, the triple stripe under it, and
  `tap to start` at the bottom in 14 px.
- **Cards:** cream panel with a chocolate border and the triple stripe across the top, heading in
  stepped-shadow lettering, stats in two plain columns, `tap to fly again` at the foot.

## Sound (optional, WebAudio via `GameKit.sound`, silent until the first tap)

- Stow: a soft rounded "bloop" (sine 520 Hz sliding to 780 Hz, 0.09 s), pitch stepping up one
  note per streak level.
- Locker shut: a low clunk (square 140 Hz, 0.04 s).
- Wrong tap: a dull "bonk" (triangle 160 Hz, 0.12 s) and a short puff of noise from the vent.
- Vent puff: a very soft noise burst (0.05 s), never more than 3 per second.
- Shipshape: three rising notes (C, E, G sine).
- Burn: a rising hum over the 1.5 s warning, then a low rumble.
- Magnet: a twangy rising sweep, then a metal clang (two detuned square blips).
- Load 32+: a gentle two-tone chime each time it crosses up through 32. Jam: a falling sweep.
- No music.

## Review note

Tap to start. Items float around a space pod; tap the item shown in a lit locker window (same
object and colour) to stow it. The vent keeps adding items, and the game ends when 40 are loose.
