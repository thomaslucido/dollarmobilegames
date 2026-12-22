# Tuskwhisker

**Tagline:** One small mouse. One ballroom of nervous elephants. (51 chars)

**Genre (registry):** turn-based elephant stampede tactics

**Accent:** `#a3195b` (ballroom magenta)

**Category:** GAMES_STRATEGY

**Slug / bundle:** `tuskwhisker` / `com.thomaslucido.tuskwhisker`

## Trend and evidence

- **Trend:** short turn-based tactics on a small grid. You move one piece, everything on the board
  answers, and you can see what it will do before you commit.
- **Source:** scout report `data/scout/2026-12-21.md`, trend #4.
- **How strong is the evidence? Weak, and we should say so.** We hold one chart snapshot,
  `data/trends/2026-12-03.json`, which was 18 days old on build night. One snapshot cannot show
  that anything is rising. The scout rated this trend the weakest-evidenced of its five.
- **What the snapshot does show** (our own query, US iPhone, 2026-12-03). The Paid chart is the one
  our games would sit in, and turn-based thinking games are well represented on it: Balatro #7,
  Slay the Spire #13, Ticket to Ride #40, Shattered Pixel Dungeon #48, Catan Classic #70, Wingspan
  #73, Root #79, Baba Is You #92. Chess.com is #6 free and #42 grossing. Most of these are years
  old, so they show steady demand from people who pay for games, not a new wave.
- **Why not the scout's first picks:** tile-pair matching kept coming out as "tap two alike", which
  is what several charting titles already are. Lob aiming uses the pull-back-and-release gesture
  that Bank Shot already owns. Twist-to-unscrew sits close to the charting screw puzzles.
- **Spacing from our own games:** none of our 20 games is turn-based tactics. The last six are crane
  physics, ink absorb-and-grow, frost territory, sprinkler logic, find-and-stow and paint flow.
  Dewplot also has a square grid, but it is a static deduction puzzle: nothing on it moves.

## Name check (2026-12-21)

- `nameClash()` from `scripts/validate.mjs`, run against every title in `data/trends/`: no clash.
- Web search `"Tuskwhisker" game app store`: no app or game of that name.
- Web search `"Tuskwhisker" OR "Tusk Whisker" mobile game elephant mouse`: no app or game of that
  name. Other mouse-and-elephant games turned up (an itch.io party game called "mouse frightens
  elephant", a tabletop game, a jumping game). None was described as a turn-based stampede game.

## The pitch

The elephants are throwing a ball in the grand hotel, and you are the mouse who lives there and would
like some sleep. You are tiny. They are terrified of you. Step beside an elephant and it bolts
straight away from you across the dance floor. Aim it at a doorway and it is gone. Aim it at another
elephant and the panic passes on, and that one bolts too. The hotel's peacock stewards are coming to
catch you, one step for each of yours, and nothing clears a peacock like an elephant at full speed.

## The rules (shown to the player, one line each, on the title card)

1. Tap a side to step. Everyone moves when you do.
2. Step beside an elephant and it bolts away from you.
3. Send elephants out of the doors. Bowl over the peacocks.
4. Lose all three cheeses and it is bedtime.

## The twist (what makes it its own game)

1. **You have no attack. You are the scary thing.** The only way to affect the board is where you
   stand. The side you approach from is your aim.
2. **Panic passes on.** A bolting elephant that runs into another stops, and the other bolts in the
   same direction. One step can send out an elephant the mouse never touched.
3. **One charge does both jobs.** The same bolt that scores an elephant can clear the peacock who was
   about to catch you, so the best move is usually attack and escape at once.
4. **You cannot help scaring them.** Every elephant next to your new square bolts, including ones you
   were only trying to walk past. Crossing a crowded floor is a puzzle in itself.

## Controls

- **Tap:** the mouse steps one square toward the tap (up, down, left or right). Use the larger of the
  horizontal and vertical distances from the mouse to the tap. If that square is blocked and the tap
  was more than 1.5 squares away, try the other axis. If neither works, the mouse shakes its head
  (0.15 s) and **no turn is used**.
- **Tap the mouse itself** (within half a square): it **squeaks**. It stays put and scares its
  neighbours. This uses a turn.
- **Press and hold (0.18 s or more):** shows a preview of the step toward your finger: a ghost mouse,
  gold dashed charge lines, and a faded ghost where each elephant will stop. Slide to change the
  direction. Release to do it; slide up into the HUD and release to cancel.
- Taps anywhere below the HUD count, not only on the board. One tap is buffered during animation. A
  quick second tap on the square the mouse has just reached repeats the step; it does not squeak.
- "Try the other axis" applies only if the tap is more than half a square off on that axis, so a tap
  dead ahead at a pillar never sends the mouse sideways.
- **Flick:** a quick swipe of 26 px or more also steps, in the direction of the swipe. On the web
  preview the arrow keys and space work too.
- Pause: button at the top left, right of the web Back zone (at the left edge in the app, where there
  is no Back button), and automatically on background. The pause card repeats the four rules.

## Layout (portrait, one screen)

- `cell = floor(min((W - 36) / 7, (H - safeTop - safeBottom - 250) / 9))`. On 390x844 that is 50 px,
  so the floor is 350 x 450.
- **HUD** (top 64 px below the safe area): score in the centre, best beneath it, three cheese wedges
  (lives) at the right.
- **Lift dial** (next 60 px): a half-circle floor indicator with a gold needle and the floor number.
  Its rim fills as elephants leave. The floor number sits to its left and the number to go to its
  right, in Deco numerals, so both stay large enough to read. On tall phones the dial grows.
- **Dance floor:** 7 columns (x 0 to 6) by 9 rows (y 0 to 8, top to bottom), centred, framed by an
  18 px wall with 12 doorways cut into it.
- **Below the floor:** a one-line hint or event caption, then empty carpet for the thumb.

## Board and turn order

Only the mouse, elephants, peacocks and pillars occupy squares, one per square. The game is fully
deterministic within a turn. Put all of this in a pure `step(state, action)` that works on a cloned
state: the game, the preview, the danger marks and the demo all call the same function.

1. **The mouse** steps to an empty square, or squeaks.
2. **Scare.** Check its four neighbours in the order up, right, down, left. Each elephant found
   there charges directly away from the mouse.
3. **Charge** in direction d. Set the charge's count to 1, then repeat:
   - next square empty: move into it;
   - **doorway** on this edge, facing d: the elephant leaves (scores);
   - **wall or pillar:** it bumps and bounces back one square, if that square is empty;
   - **peacock:** the peacock flaps away (scores) and the elephant keeps going. Exception: an
     old peacock (below) stops a lone elephant;
   - **elephant:** this one stops, and the one it hit charges in direction d. Add 1 to the count.
4. **Floor cleared?** If the quota is met, go to the next floor now. The peacocks do not move.
5. **Peacocks** step, in order of arrival. One that enters the mouse's square makes a catch.
6. **Arrivals:** peacock, then elephant (below).

The bounce matters. It keeps elephants off the wall squares, so none can get stuck where the mouse
cannot get behind it, and the outer ring stays open as the mouse's corridor. Do not remove it.

### Doors and pillars

Doors by floor, repeating every 4 floors (top and bottom list columns, left and right list rows):

| Set | Top | Bottom | Left | Right |
|---|---|---|---|---|
| A | 1, 3, 5 | 1, 3, 5 | 2, 4, 6 | 2, 4, 6 |
| B | 2, 3, 4 | 2, 3, 4 | 1, 4, 7 | 1, 4, 7 |
| C | 1, 2, 4 | 2, 4, 5 | 1, 3, 6 | 2, 5, 7 |
| D | 1, 5 | 1, 5 | 3, 4, 5 | 3, 4, 5 |

Pillars as (x, y), repeating every 6 floors: none; (3,4); (2,4) (4,4); (1,2) (5,2) (1,6) (5,6);
(3,2) (3,6); (2,2) (4,6).

### Elephants

- A floor opens with `E` elephants on random empty interior squares (never on the outer ring), at
  least 2 squares from the mouse. The mouse starts at (3,7). On **floor 1 only**, place one at
  (3,5) with nothing above it in column 3, so stepping up once sends it out of the top door.
- One more arrives every `A` turns. A spotlight circle marks its square one turn ahead. If that
  square is taken when it arrives, choose another. If fewer than 3 are on the floor, one extra comes.
- **Crowding:** if an elephant is due and 14 are already on the floor, the party is too loud to bear.
  You lose a cheese, and the 7 who have been there longest leave without scoring. From 11 upward,
  the count shows in the caption: "12 of 14 on the floor".

### Peacocks

They enter through a doorway at least 3 squares from the mouse. A crest and a beak peep round the
door one turn ahead. If the doorway square is occupied, they wait.

| Peacock | From | Moves |
|---|---|---|
| **Steward** (blue) | floor 1 | 1 square up, down, left or right, by the shortest open path |
| **Waiter** (white, tray) | floor 3 | 1 square diagonally |
| **Old peacock** (tail fanned) | floor 5 | like a steward, on alternate turns. A lone elephant stops short of him; a charge with a count of 2 or more bowls him over |

- Mix: floors 1-2 all stewards; floors 3-4 45% waiters; from floor 5, 20% old, 25% waiters.
- If no path is open, step to the free square that most reduces the distance to the mouse.
- **Preening:** every peacock skips every 4th turn after it arrives, head tucked under a wing. The
  pose shows for the whole turn before, so players can plan on it. It is also a needed rule: mouse
  and steward both move one square a turn, so without a skipped beat a steward on the wrong colour
  of square could follow the mouse forever and never catch it.
- **Danger marks:** each turn, test all five of the mouse's actions with `step()`. Any that would end
  in a catch gets a crimson feather-eye mark on its square.

### Being caught

The peacock scoops the mouse up, all peacocks strut off, and you lose one cheese (0.9 s). The mouse is
put back on the same square, and no new peacock appears for at least 4 turns. At zero cheeses the run
is over.

## Scoring

- Within one turn, the first elephant out or peacock bowled over is worth **10**, the second **20**,
  the third **30**, and so on. Four in one step is 100.
- Floor cleared: **+50** and one cheese back (maximum 3).
- Best score through `GameKit.saveBest`. The end card also shows floor reached and best single step.

## Difficulty curve (n = floor)

| Lever | Formula | n=1 | 2 | 3 | 5 | 7 | 10 | 13 |
|---|---|---|---|---|---|---|---|---|
| Elephants to send out | min(30, 12 + 2(n-1)) | 12 | 14 | 16 | 20 | 24 | 30 | 30 |
| Opening elephants `E` | min(7, 5 + floor((n-1)/2)) | 5 | 5 | 6 | 7 | 7 | 7 | 7 |
| Turns between elephants `A` | max(2, round(4 - 0.3(n-1))) | 4 | 4 | 3 | 3 | 2 | 2 | 2 |
| Turns between peacocks `S` | max(4, round(10 - (n-1))) | 10 | 9 | 8 | 6 | 4 | 4 | 4 |
| Most peacocks at once `M` | min(7, floor(1 + 0.8(n-1))) | 1 | 1 | 2 | 4 | 5 | 7 | 7 |

The first peacock on each floor is announced on turn 5. If `M` are already on the floor, the next one
is announced as soon as there is room.

### Simulated before the final peacock tuning

**The shipped game uses the shorter-run peacock numbers in the difficulty table above.** The table
below was measured with the earlier, gentler ones (`S = max(5, round(14 - 0.7(n-1)))`,
`M = min(7, floor(1 + 0.5(n-1)))`), which made a good run about 19 minutes. The change cut the
2-ahead bot's median from 636 turns to about 330 (roughly 10 minutes) and left the 1-ahead bots
almost unchanged.

Bots play the real `rules.js`. Turns are simulated. Times are turns multiplied by an assumed pace, so
treat them as estimates until people play it.

| Player | Runs | Turns, median (10th to 90th percentile) | Floor / score, median | Assumed pace | Estimated time, median |
|---|---|---|---|---|---|
| Random taps, as in `playtest.mjs` | 3000 | 50 (42 to 63) | 1 / 70 | 0.38 s per tap | 20 s |
| Looks 1 move ahead, 30% random moves | 400 | 214 (116 to 260) | 4 / 720 | 1.6 s | 5 min 40 s |
| Looks 1 move ahead, 12% random moves | 400 | 255 (202 to 516) | 4 / 820 | 1.6 s | 6 min 50 s |
| Looks 2 moves ahead, 5% random moves | 150 | 636 (230 to 922) | 10 / 3,090 | 1.8 s | 19 min |
| Looks 3 moves ahead, 1% random moves | 24 | over 900 (519 to 900, capped at 900) | 15 / 5,230 | 1.8 s | 27 min or more |

- **These replace the pre-build figures, which were too short.** The design simulation never cleared
  its "caught" flag, so after the first catch its bots judged every move equally bad and wandered.
  With that one line fixed, the old simulation agrees with this table.
- So runs are longer than first planned (the design aimed at about 3 minutes for a competent new
  player and 6 for a good one). Whether that is too long is a question for people, not bots.
- The game waits for the player, so nobody loses by thinking. Only turns bring pressure.
- If real play runs long, lower `S` and raise `M` first. If it runs short, raise `S`. Keep the
  preening rule.

## First-run hints

Captions under the floor, each shown until done once: "Step up. See what happens." / "Hold to look
before you step." (turn 4) / "A peacock! Put an elephant between you." (first peacock) / "Tap yourself
to squeak." (first time the mouse has a blocked side).

One-time captions also introduce what the rules card does not cover: white waiters move on the
diagonal, the old peacock takes two elephants, a preening peacock skips his turn.

## Demo autopilot (`window.__game.demo(on)`)

Every 0.5 s, search 3 turns ahead with `step()` on clones (no arrivals inside the search). Take the
action with the best value, where a position's value is `0.3 * own + 0.7 * best child`, and `own` is:

- -1000 if caught, +100 if the floor is cleared, plus the score;
- minus 1.2 x the walking distance to the nearest square from which a scare would send an elephant
  out (count a charge that passes through others as 1.4 steps nearer);
- minus 8 / distance for each peacock, and minus 0.5 for each elephant on the floor.

In the simulation this bot reached about floor 11 in a median run. Show the hold
preview for about 0.3 s before each demo move so store shots explain the game. The search is spread over
frames, one candidate move per frame, so it never causes a hitch.

`demo(true)` first plays the opening floors out of sight (same rules, same bot looking 2 ahead, 5 ms a
frame, under a second) and joins the run on floor 5 or 6 with 15 to 20 elephants to go, at least 8 on
the floor and two kinds of peacock. That way store shots show a party in full swing.
`demo(true, true)` starts from floor 1 instead.

`window.__game = { state: () => ({ mode, score }), demo(on) }`, mode in `title | play | paused |
over`. Any tap on the title starts the game. Any tap on the end card restarts, from 0.5 s after it
appears.

## Art direction: an Art Deco grand hotel, 1928

Our other games are, in order: neon, night lake, paper-cut, matte clay, cobalt screen print, stained
glass, riso zine, felt, tin toys, sticker sheet, gouache, chalk, black lacquer, sepia engraving,
modernist poster, 1970s cabin, vellum plan, frost photograph, marbled ink, pixel art. None is Art
Deco and none uses magenta with jade and gold.

Everything is symmetrical, stepped and fanned: ziggurat doorways, sunburst rays, scallops, triple
parallel lines. Fills are flat, outlines are deep aubergine, metal is one flat gold. The room is
formal and the animals are not, and that contrast is the joke. Nearest neighbours to steer away from:
Brimtilt (no bare geometric shapes, no mustard ground) and Whirlwhelk (no black, no metallic sheen).

### Palette

| Use | Hex |
|---|---|
| Wall and page ground / its scallop pattern | `#a3195b` / `#8c1250` |
| Outline and dark text (never black) | `#2c2350` |
| Gold trim, HUD numerals, door rims | `#f2b632` |
| Marble squares, light / dark | `#fbf3e2` / `#f3dfd3` |
| Floor inlay lines | `#e3bfae` |
| Jade beyond the doors / sunburst rays | `#2bb3a6` / `#5fd0bf` |
| Elephant body / ears, far legs | `#8494bd` / `#6f7fa8` |
| Inner ears, mouse ears and tail | `#f08aa0` |
| Mouse, tusks, shirt fronts | `#fffaf0` |
| Evening wear: hats / bands, sashes, bow ties | `#4a3580` / `#f47b20` |
| Steward body / tail | `#1f5fd0` / `#138a6b` |
| Danger mark | `#d3203a` |

Later floors change the wall ground, its scallops and the carpet: magenta, plum `#5b2a86`, deep jade
`#0f7468`, then repeat. The band behind the score stays magenta. The marble stays light so pieces
always read.

### Shapes

- **Elephant:** drawn in front, side and back views, filling its square: small round body, big head,
  big ears. Idle elephants turn to watch the mouse; a scared one turns its back and runs.
  Four outfits, for looks only: top hat, feather headband, bow tie, pearls.
- **Mouse:** about 60% of a square, cream, large pink ears, on a gold ring so it is never lost in a crowd.
- **Peacocks:** a slim teardrop body with a crest and long train. The old one's open fan is a full
  half-circle of feather eyes, wider than his square. The waiter is white and holds a tray.
  Silhouette alone must tell the three apart.
- **Doorways:** stepped gold frames with jade sunburst behind. **Pillars:** round marble columns seen
  from above, with a gold scalloped capital.

### Motion

- Mouse step: a 0.12 s hop. Elephant scare: 0.08 s with eyes wide, ears out and all four feet off the
  floor, then a charge at 22 squares per second with dust puffs. A pass-on squashes both for 0.05 s.
- Bump: 3 px wall shake and a tumbling hat. A bowled-over peacock flaps up and off the screen,
  shedding three feathers. It is never hurt.
- A whole turn, long stampedes included, resolves within 0.6 s. Speed charges up if needed.
- Idle: elephants sway to a slow waltz beat (0.7 s), trunks swinging.
- Floor cleared: lift doors in gold and jade slide shut, the needle swings, they open (1.1 s).
- End card: the ballroom lights dim to plum, and the mouse is tucked into a matchbox bed. "Bedtime."

### Type

- **Title and numerals:** our own Deco capitals, drawn as strokes from a small glyph table: tall,
  narrow, low-waisted, a thick stroke with a thin parallel one. TUSK over WHISKER, in gold.
- **Everything else:** `"Avenir Next Condensed", "Avenir Next", "Gill Sans", sans-serif`, demi-bold,
  sentence case, cream on magenta. 15 px minimum.

## Sound (optional, WebAudio via `GameKit.sound`, silent until the first tap)

- Step: sine 1200 Hz, 0.03 s. Squeak: sine 1800 then 2300 Hz, 0.05 s each.
- Scare: sawtooth trumpet, 330 then 494 Hz, 0.12 s; each pass-on goes up a tone.
- Out of a door: triangle 523, 659, 784 Hz for the first, second and third in a turn.
- Bump: triangle 90 Hz, 0.12 s. Peacock bowled over: square 700 falling to 500 Hz, quiet.
- Caught: triangle 392, 330, 262 Hz. Floor cleared: a lift bell, sine 1047 Hz, 0.5 s.
- Haptics: `light` on a scare, `medium` on a pass-on or bump, `heavy` when caught.

## Scope check (one evening)

One screen, one verb, one 63-square board and one pure `step()` of roughly 120 lines. No physics and
no hand-made levels: floors come from the two short tables above. Most of the evening should go on
the elephants, because the scare has to be funny.

## Review note

Tuskwhisker is a turn-based strategy game on one small grid. Tap to the side of the mouse to step that
way; elephants beside the mouse run directly away from it. Send them out of the doorways and avoid the
peacocks, which take one step after each of yours. The run ends when all three cheeses are lost.
