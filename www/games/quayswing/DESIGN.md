# Quayswing

**Tagline:** Swing the cargo. Open the hook. Fill every boat. (48 chars)

**Genre (registry):** crane-hook cargo release physics

**Accent:** `#1f7a8c` (harbour petrol)

**Category:** GAMES_ARCADE

**Slug / bundle:** `quayswing` / `com.thomaslucido.quayswing`

## Trend and evidence

- **Trend:** physics release. You let go of something and physics does the rest: it falls,
  swings or tumbles, and the satisfaction is watching it settle where you meant it to.
- **Evidence:** scout report `data/scout/2026-12-19.md`, trend #2 and the scout's first pick for a
  fresh lane. In the 2026-12-03 US snapshot, several physics release/drop titles sit in the top
  free Games chart between #29 and #96 (one also at #59 grossing). Puzzle is the biggest downloaded
  genre per the scout's Prioridata result. One snapshot only, so confidence is low to medium and
  the evidence is directional.
- **Why this trend and not tile-pair matching (trend #3):** Whirlwhelk (11-23) is already a match
  puzzle, and every pair-match idea we sketched still read as "tap two alike". Physics release has
  **no** overlap with any of our 19 games: nothing in the catalogue swings a load or releases one.
- **Genre and verb spacing:** the last 6 games are ink absorb-and-grow (Mottlemere, steer), frost
  territory capture (Fernlace, trace a loop), sprinkler logic (Dewplot, place), zero-gravity
  find-and-stow (Stowpod, spot and tap), tipping-chute flow (Brimtilt, tap to tip) and balloon idle
  builder (Billowby, tap to upgrade). Quayswing's verb is **hold to load the crane hook, let go to
  open it**, and the game is about **pendulum timing and counting**, not finding, placing or
  steering.
- **Kept clear of the trend's chart games (orchestrator send-back, 12-19):** the first draft cut
  ropes with a swipe, which is the signature verb of a charting physics game. That verb is gone.
  Nothing is ever cut, sliced or swiped. There is one hook on one travelling crane trolley, you
  build the payload yourself by holding, and release is a crane operator opening a hook. No
  hand-made levels, no candy, no creature to feed, no slicing shapes, no stars-per-level, no
  castles to smash, no coins, no sand.
- **Checked against Stowpod (also "cargo-ish"):** Stowpod is spotting one exact floating item in a
  zero-g heap and tapping it into a locker. Here you never search for anything: the load is on your
  hook, and the skill is **when** you let go and **how many** you hook on first. Different verb,
  goal, fail state and look.

## The pitch

A timber crane beam reaches out over a little harbour, and a trolley runs back and forth along it.
From the trolley hangs a cargo hook, and the crew keeps hooking crates, sacks and barrels onto it,
one under another, so the chain of cargo swings and sways and creeps toward the water. Rowing boats
bob past below, each flying a coloured flag and with room for a few loads. **Tap** to open the hook
and the whole chain falls with the swing it had. **Hold** and the crew hooks on more, faster; let go
and they all fall together for a big bonus. But a boat only holds so much, anything that misses or
bounces off a full boat goes into the sea, and a chain left hanging too long dips its bottom load in
the water. Lose five loads and the harbour master closes the quay.

## The rules (shown to the player, one line each, on the title card)

1. TAP TO OPEN THE HOOK. THE CARGO FALLS.
2. LAND IT IN A PASSING BOAT.
3. HOLD TO HOOK ON MORE. LET GO TO SEND THEM ALL.
4. MATCH THE BOAT'S FLAG FOR DOUBLE.
5. LOSE FIVE LOADS AND THE QUAY CLOSES.

## The twist (what makes it its own game)

1. **You build the payload.** Holding makes the crew hook on another load every 0.4 s, so the chain
   gets longer, heavier and lower while you decide. A chain of four that lands all four multiplies
   the score by four.
2. **Count before you let go.** Each boat shows its empty spaces as pips on the hull. Send more
   loads than it has room for and the extras bounce off the full deck into the sea. The best
   players hold for exactly the boat's room, then let go.
3. **The crane never waits.** The trolley keeps travelling and the crew keeps hooking on loads by
   themselves (slowly), so a chain you ignore creeps toward the water and soaks. Boats that leave
   with nothing aboard cost a ring. This self-pressure replaces levels.
4. **Momentum is aim.** You do not aim anything. The trolley's travel and the chain's swing do.
   Long chains swing slowly, short ones quickly; letting go at the end of an arc throws the load
   sideways into a boat that is still rowing in. That is the skill ceiling.

## Words used in the game

- **hook**: the crane hook. **open**: release. **load**: one piece of cargo (crate, sack, barrel,
  fish basket). **chain**: everything hanging from the hook. **cable**: the line from trolley to
  hook. **trolley**: the carriage running along the beam.
- **boat**, **flag** (the pennant), **room** (empty spaces), **full manifest** (a boat filled
  entirely in its own colour).
- **rings**: lives, drawn as five life rings on the beam. **lost**: a load in the sea.
- **QUAY CLOSED**: game over. Never "die", "kill", "fail", "cut" or "snip".

## Controls

- **Press anywhere and hold:** the crew hooks on loads. The first one comes 0.25 s after the press
  starts, then one every **0.4 s** while held. Each one lands on the hook with a ratchet clack and
  the whole chain lowers by one load.
- **Let go:** the hook's jaws spring open and the whole chain falls. A quick tap (shorter than
  0.25 s) opens the hook without adding anything.
- After the hook opens it is empty for **0.6 s**, then the crew hooks on one load (a chain always
  has at least one). Presses while the hook is empty are held over: if the finger is still down
  when the load arrives, holding starts from there.
- Mouse: click and hold works the same. Pause: top-left pause mark (right of the web Back zone) and
  on app background via GameKit.
- First 15 s of the first run: a small pixel hint under the beam, "TAP TO OPEN THE HOOK", then
  "HOLD TO HOOK ON MORE" after the first drop.

## World and pixel grid

- The game is real pixel art. Render the world into a small offscreen canvas of **W x H world
  pixels**, then draw it to the screen canvas scaled by an integer **k** with
  `imageSmoothingEnabled = false`.
- `k = max(2, round(devicePixelWidth / 192))`, `W = ceil(devicePixelWidth / k)`,
  `H = ceil(devicePixelHeight / k)`. On a 390-pt phone at 3x: k = 6, W = 195, H about 422.
  All numbers below are world pixels.
- Positions are snapped to whole pixels when drawn; physics runs in floats.
- `safeTop = ceil(safeAreaTopCss * dpr / k)`.

## Layout (portrait, one screen)

- **HUD** (from `safeTop + 2`): score centred in the 5x7 pixel font at 2x; `BEST 1240` under it in
  the 3x5 font. Five **life rings** (7x7 sprites, white with red quarters) at the right.
- **Crane beam:** top edge at `beamY = safeTop + 28`, 5 px thick (plum outline, light, mid, dark
  wood, outline), spanning the whole width. At the left edge a **stone quay pillar** (x 0 to 9)
  runs from the beam down into the sea, with a diagonal timber brace and a lamp.
- **Trolley:** an iron carriage 9x4 px riding on the beam's underside, two wheel pixels on the beam.
  **NEXT rack:** the next 3 loads the crew will hook on are shown as 5x5 icons on a little shelf
  that rides on the beam beside the trolley, so the player can plan colours.
- **Cable:** 22 px from trolley to the hook (3 segments). **Hook:** 5x4 iron sprite with two jaws.
- **Waterline:** `yw = H - 92`. Sea fills everything below. **Two boat lanes:** back lane (deck
  line at `yw - 6`) and front lane (deck line at `yw - 2`, drawn in front, opens at 90 s).
- Nothing in the lower sea but water, reflections and splashes, so the thumb can rest there.

## Trolley, chain and physics (Verlet)

- **Trolley motion:** runs between `x = 18` and `x = W - 14`. It picks a random target at least 40
  px away, accelerates at 120 px/s^2 up to `v_tr`, eases to a stop at the target, pauses 0.3 to
  0.8 s, then picks another. These starts and stops are what set the chain swinging.
- **Chain:** the trolley point is pinned (moved by the trolley). Cable, then the hook node, then
  each load as one node at its hanging point (top centre); its sprite hangs below that point,
  rotated to the angle of the link above it. Loads hang one under another from short iron
  shackle chains: **18 px** per link, 3 segments of 6 px, drawn as 1 px dotted iron
  (`#3b3140`, every other pixel).
- Integration: gravity `g = 320 px/s^2`, velocity damping 0.996 per 1/60 s, wind acceleration on
  every node, 6 constraint iterations, fixed 1/120 s substeps.
- **Idle sway:** a sine acceleration of 6 px/s^2 (period 3 s) keeps the chain from ever being
  perfectly still.
- **Hooking on a load:** insert a new load node just under the hook; the link from hook to new load
  grows from 2 px to 18 px over 0.2 s, so the rest of the chain visibly lowers. The new load's type
  comes off the front of the NEXT rack; the rack refills with a random active type (never more than
  3 of a type in a row).
- **Crew on their own:** with no finger down, the crew still hooks on one load every `T_auto` (table
  below).
- **Soaking:** if a hanging load's sprite bottom reaches `yw + 1`, it soaks: it comes off the
  chain, sinks with a splash and costs a ring. The chain stays on the hook.
- **Opening the hook:** the whole chain becomes a free piece. Its nodes keep their current
  velocities (that is the throw) and its internal links, so it falls as a floppy chain. The game
  remembers its load count `n` for the chain bonus. Free loads tumble: sprite rotation follows
  their link if they still have one, else spins at `vx * 0.02` rad per frame.

## Boats

- A boat is a 1 px plum-outlined hull of cream planks with a red stripe, a tiny rower (2x3 px head
  and oars that sweep every 0.6 s) and a pennant on a stern mast in its **flag colour** (one of the
  active load colours, chosen at random, never the same as the other boat's).
- **Deck width** `dw` (the catching opening) = 42 px at 0 s, shrinking linearly to 34 px at 150 s.
  Hull is `dw + 6` wide.
- **Room** (capacity): random integer in `[3, capMax]`. Shown as that many square pips along the
  hull stripe: hollow when empty, filled with the load's colour as loads land.
- **Movement:** enters from a random side at `v_boat`, rows across, and turns around at the far
  edge (sprite flips, 0.4 s pause). It leaves when full (rows out to the nearer edge at 2x speed
  with a horn toot), or after **5 crossings**: partly filled, it leaves quietly with no bonus;
  **empty, it costs a ring** ("BOAT LEFT EMPTY"). A new boat enters the lane 1.2 s later.
- **Bob:** boats ride up and down `A_bob * sin(2 pi t / 2.2 + phase)` px, plus waves drawn to match.
- **Catching:** a free load whose sprite bottom crosses the deck line moving downward, with its
  centre inside the deck opening (`|x - bx| < dw/2 - 2`), lands if the boat has room: it is removed
  from physics, its links break (anything still linked above keeps falling), and it is drawn stacked
  on the deck (rows of 3, 3 px overlap). A load that hits the hull edges (within 4 px outside the
  opening) bounces: `vy *= -0.3`, `vx` pushed 30 px/s outward. A load that reaches a **full** deck
  bounces off the stacked cargo: `vy *= -0.35`, `vx += +/-45` away from centre. Loads still on the
  hook never land; they pass behind boats.
- A load that reaches `yw` outside every boat splashes and is **lost** (-1 ring).

## Loads

| Load | Sprite | Colour | From |
|---|---|---|---|
| Crate | 11x11, square, light diagonal brace plank | red `#e04b3a`, shade `#a8302a`, plank `#f48a6c` | start |
| Sack | 11x11 bag, tied neck at top, rounded bottom | mustard `#e6b33a`, shade `#b07f1f` | start |
| Barrel | 10x12, rounded ends, two dark hoops | blue `#3d5ccf`, shade `#2a3f96`, hoops `#4f2b22` | start |
| Fish basket | 12x10 woven basket, two silver tails poke out | green `#5aa83c`, shade `#3c7a26`, tails `#cfd8dc` | 90 s |

Each sprite has a 1 px plum outline `#2a1b2e` and an iron shackle pixel at its top centre. Shapes
differ so colour is never the only cue. Bake 16 rotation variants of each sprite at load time
(rotate with smoothing off into small canvases) and pick the nearest, so tilted loads stay crisp.

## Scoring

- Each landed load: **10**, or **20** if it matches the boat's flag.
- **Chain bonus:** when a released chain of `n >= 2` loads is fully resolved and **all n landed**
  (in any boats), its loads' points are multiplied by `n`. Show `x3!` in big pixel type at the boat.
  (Three matching crates in one release: 3 x 20 x 3 = 180.)
- **Boat sails full:** +25. **Full manifest** (every load in it matched its flag): +75 more and
  **+1 ring** (max 5), with a little pennant-waving animation.
- **Every second boat sent off full** (any colours) also gives **+1 ring** (max 5). The title card
  says so under the rules: "EVERY SECOND FULL BOAT GIVES A RING BACK."
- Lost load or boat left empty: no score change, -1 ring.
- Best score is saved with `GameKit.saveBest`. Floating score numbers rise 12 px and fade in 0.8 s,
  in the 3x5 font, colour of the load.

## Difficulty curve (t = seconds of play)

| t | trolley `v_tr` (px/s) | crew `T_auto` (s) | `v_boat` (px/s) | `capMax` | deck `dw` | boats | wind gust peak (px/s^2) | `A_bob` (px) | load types |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 22 | 14 | 16 | 4 | 42 | 1 | none | 1 | 3 |
| 30 | 25.6 | 13 | 20 | 4 | 40 | 1 | 15 | 1.5 | 3 |
| 60 | 29.2 | 12 | 23 | 5 | 39 | 1 | 26 | 2 | 3 |
| 90 | 32.8 | 11 | 27 | 5 | 37 | 2 | 36 | 2.5 | 4 |
| 120 | 36.4 | 10 | 30 | 6 | 36 | 2 | 47 | 3 | 4 |
| 150 | 40 | 9 | 34 | 6 | 34 | 2 | 57 | 3.5 | 4 |
| 200 | 45 | 7.3 | 40 | 6 | 34 | 2 | 70 | 4 | 4 |
| 240+ | 45 | 6, then -0.01/s down to 3 | 40 | 6 | 34 | 2 | 70, gusts twice as often | 4 | 4 |

- **Retuned after build-night playtests (QA variant A, 12-19).** The first curve (crew every 4 s
  falling to 1.4 s, trolley up to 60 px/s, 36 to 28 px decks, boats leaving after 3 crossings) ended
  a casual bot's run in a median 82 s, so the crew, trolley, decks and boat stay were all eased.
- Formulas: `v_tr = min(45, 22 + 0.12 t)`, `T_auto = max(5, 14 - t / 30)` until 240 s, then
  `max(3, 6 - 0.01 (t - 240))` (the squall ramp carries on from the 6 s the curve has reached, no jump),
  `v_boat = min(40, 16 + 0.12 t)`, `dw = max(34, 42 - 8 t / 150)`, `A_bob = min(4, 1 + t / 60)`,
  gust peak `min(70, 15 + 0.35 (t - 30))` from 30 s. Hold rate stays 0.4 s per load throughout.
- **Gusts:** one every 7 to 12 s (3.5 to 6 s after 240 s), random direction, 1.8 s long with a
  smooth sine envelope. **Telegraph:** 1 s before, white wind streaks (6 px dashes) drift across the
  sky and every pennant flips to point downwind. Wind pushes hanging and falling loads alike.
- **Pressure:** from hook to water is about 250 px, roughly 13 loads. At `T_auto` 4 s a neglected
  chain soaks in under a minute; at 1.4 s, in about 18 s. Faster boats, a swingier trolley and
  narrower decks make every release harder, and a second boat lane at 90 s doubles the choices.
- Target: a new player lasts **3 to 4 minutes**, a good player 6 to 8. Builder: tune `T_auto` and
  `v_tr` only if playtests miss that.

## Time of day (the run's progress, shown by the sky)

The palette shifts through five phases, crossfading over 4 s by swapping dithered rows (never a
smooth gradient):

| Phase | t | Sky bands (top, middle, low) | Sea, deep sea, crest |
|---|---|---|---|
| Morning | 0-60 | `#ffe2b0`, `#ffc79a`, `#f7a28a` | `#1f7a8c`, `#165a6b`, `#6fc0bd` |
| Noon | 60-120 | `#fff1c9`, `#d9efd8`, `#b5e0d6` | `#1f7a8c`, `#165a6b`, `#8fd6cf` |
| Golden | 120-180 | `#ffd27a`, `#ffb35c`, `#f2885a` | `#24687a`, `#184f5e`, `#ffd27a` |
| Dusk | 180-240 | `#f0a7a0`, `#d07a8c`, `#8a5a7a` | `#1b4a5c`, `#123747`, `#e7a0b4` (quay lamp lights up: 2x2 `#ffe08a` pixels on the pillar) |
| Squall | 240+ | `#b9c4b8`, `#8fa39c`, `#6c8580` | `#2d5a5a`, `#1f4242`, `#cfe3dc` (diagonal 1x3 rain streaks `#dfe8e4`) |

## Art direction: a pixel-art harbour diorama

Nothing like our earlier games. Bank Shot is neon. Lantern Drift is a purple night lake.
Burrowbank is sunny paper-cut sand. Wheelthrown is moss and terracotta clay. Griddlewise is a
cobalt-tile screen print. Glasswright is limestone and jewel glass. Sow Far is a pink and green
risograph zine. Simmerstone is a pastel felt diorama. Tintrot is outlined tin toys on walnut.
Gulpwort is a coral sticker sheet. Glideleaf is a gouache picture book. Wickwalk is chalk on slate.
Whirlwhelk is black lacquer and gold. Billowby is a sepia engraving on parchment. Brimtilt is a flat
modernist poster on mustard. Stowpod is a 1970s space-age cabin. Dewplot is a marker plan on
vellum. Fernlace is a photograph of frost on glass. Mottlemere is ink marbling on Prussian blue.

Quayswing is our **first pixel-art game**. Everything is drawn on a coarse grid of big square
pixels (about 6 screen points each), with a **strict limited palette** (the tables here and nothing
else), **1 px deep-plum outlines** `#2a1b2e` on every object (never black), and **no gradients and
no anti-aliasing anywhere**: sky bands meet in checkerboard **dither rows**, water is flat bands
with 2-pixel crest dashes, light is a single highlight pixel. Wood is two tones and a dark grain
pixel. Motion is pixel-honest: positions snap to whole pixels, sprites rotate in 16 baked steps.
Mood: a cheerful, breezy harbour shift that slides from morning to a squall.

| Use | Hex |
|---|---|
| Outline (all sprites, UI panels) | `#2a1b2e` |
| Crane wood light / mid / dark | `#b0703f` / `#8a4f30` / `#4f2b22` |
| Cable (1 px Bresenham line) | `#7a4e2c` |
| Iron: trolley, hook, shackle chains, bolts | `#3b3140` |
| Quay stone, stone shade, mortar | `#a89a8a`, `#7d7064`, `#5e5349` |
| Boat planks, red stripe | `#f4efe4`, `#e04b3a` |
| Rower oilskin | `#e6b33a` |
| Foam, splash pixels, hook clack sparks | `#f4efe4`, `#ffffff`, `#fff6dc` |
| Life ring (white, red quarters) | `#ffffff`, `#e04b3a` |
| Sun disc (morning to golden, sits on the horizon at the right) | `#fff3d6` |
| HUD text, with a 1 px drop shadow | `#2a1b2e` on sky, `#fff6dc` on sea; shadow 1 px down in the band's darker colour |

- **Type treatment:** our own blocky pixel font drawn from a glyph table in code (no font files): a
  **5x7** face for the title, score and big call-outs (drawn at 2x or 3x), and a **3x5** face for
  small labels. All caps. The title screen hangs the word QUAYSWING as nine little **wooden letter
  signs on hooks** from the beam, swaying; tapping to start opens every hook and the letters fall
  into the harbour with splashes.
- **Hook opening:** the two jaws flip open over 2 frames with 4 white clack sparks, then close again
  as the next load arrives.
- **Holding:** a small ratchet pawl on the trolley ticks with each load hooked on, and the NEXT rack
  slides one step.
- **Splash:** 6 to 10 white and crest pixels thrown up in an arc, then two expanding 1 px foam ring
  lines on the water for 0.5 s.
- **Landed load:** the boat dips 2 px and springs back; a matching load pops a 3-frame sparkle.
- **QUAY CLOSED:** a wooden sign comes down from the beam on two hooks with "QUAY CLOSED", score,
  best, and "TAP TO GO AGAIN" in the pixel font. It swings once and settles.
- No glow, no blur, no gloss, no halftone, no paper, no texture, no black.

## Sound (optional, WebAudio via `GameKit.sound(freq, dur, type, vol)`, silent until the first tap)

- Load hooked on: ratchet clack (square 900 Hz, 0.025 s, vol 0.035), pitch steps up a semitone for
  each load in the chain.
- Hook opens: iron clank (triangle 330 Hz 0.05 s, then square 1400 Hz 0.03 s).
- Land: wooden thunk (triangle 170 Hz, 0.08 s); a matching load adds a sine 660 Hz ping. Chain bonus
  plays one rising note per load (523, 659, 784, 1047).
- Splash / lost: low sawtooth 110 Hz 0.15 s, then sine 80 Hz 0.2 s.
- Boat sails full: horn toot, square 220 Hz 0.18 s then 330 Hz 0.25 s. Full manifest adds a
  three-note jingle.
- Gust telegraph: sine 70 Hz, 0.6 s, very quiet.
- Haptics: `buzz('light')` when the hook opens, `'medium'` on a lost load, `'heavy'` on QUAY CLOSED.

## Demo autopilot (`window.__game.demo(on)`)

Pick the boat with room `r > 0` nearest the trolley (prefer one whose flag matches the most loads
on the hook and in the NEXT rack). Let `want = min(r, 3)`. If the chain has fewer than `want` loads
and its bottom is more than 40 px above `yw`, hold. Otherwise, each frame predict where the chain's
bottom load lands if the hook opens now: `t_f = sqrt(2 (deckY - y) / g)`,
`x_land = x + vx t_f + 0.5 a_wind t_f^2`, and the boat's x at `t_f`. If
`|x_land - boatX(t_f)| < dw/2 - 5`, let go. The demo shows a small pixel finger-press ring at the
bottom of the screen while it holds, so store shots read as real play. It should survive past 3
minutes and build a four-digit score.

`window.__game = { state: () => ({ mode, score }), demo(on) }`, mode in `title | play | paused |
over`.

## Scope check (one evening)

One screen, one input (press, hold, let go), one chain on one hook, one physics system (Verlet
points and distance links, about 80 lines), axis-aligned boxes for catching. No levels to author:
the whole curve is the tables above. The pixel look keeps art cheap: a dozen small sprites drawn
from string maps, one glyph table, flat bands for sky and sea. At most about 14 loads x 3 segments
plus falling chains, well under 150 nodes, fine at 60 fps.

## Review note

Quayswing is a one-finger arcade game: a crane trolley swings a chain of cargo over a harbour, you
tap to open the hook so the cargo falls into the rowing boats passing below, and you hold first to
hook on more loads for a bigger bonus. Matching a boat's flag colour scores double, and the run ends
after five loads are lost in the sea or boats leave empty.
