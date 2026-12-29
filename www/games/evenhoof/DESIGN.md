# Evenhoof

**Tagline:** Pick a card. Pick a side. Level the plank. (42 chars)

**Genre (registry):** seesaw-balance card solitaire

**Accent:** `#a4332a` (barn red)

**Category:** GAMES_CARD

**Slug / bundle:** `evenhoof` / `com.thomaslucido.evenhoof`

## Trend and evidence

- **Trend:** card solitaire with a twist. Scout report `data/scout/2026-12-28.md`, trend #2, one of its
  two best fresh lanes.
- **Strength: medium-low.** Two solitaire titles are in Apple's 2026 annual US top free top 10 (per the
  scout) and both appear in our only chart snapshot, `data/trends/2026-12-03.json`. One snapshot, 25
  days old, cannot show movement. We chose the lane because it is new to us and has a steady audience.
- **Why not tile pairs?** Its evidence is a little better, but the choice each turn is still "find two
  alike". Here two alike is the weakest play.
- **Spacing:** no card game and no balancing game in our catalogue. **Pitchposy**, the last game, also
  has one supply that serves as lives. Here the supply is never thrown: it is a timer (the goat) and
  the price of a bad balance.

## Name check (2026-12-28)

- `nameClash()` from `scripts/validate.mjs` against every title in `data/trends/`: no clash.
- Web searches `"Evenhoof" game app store` and `"Evenhoof" OR "Even Hoof" iPhone Android Steam game
  barnyard`: no app or game of that name.
- Dropped: **Teeterstead** (several apps are named Teeter).

## The pitch

A cupboard door opens on a farmyard of painted cards. Each is an animal with a weight. Send them, one
at a time, to either end of a seesaw. When it comes level they hop off and you score, and the longer you
kept them up there, the more they are worth. Meanwhile a goat is eating your apple tree.

## The rules (the title screen shows them as five short beats, one at a time)

1. Send an uncovered card to the left or right end.
2. Make both ends weigh the same to score.
3. More animals on the plank score far more.
4. The goat eats apples. Level 3 or more to grow some.
5. A bare tree ends the run.

## The twist

1. **Every card asks "which side?"** There is no pile to build on and no suit or sequence to follow. The
   game state is one number, the difference between the two ends. A 7 on the light side and a 7 on the
   heavy side are different moves.
2. **Matching too soon is the mistake.** Two equal cards always level the plank, but pay almost nothing
   and grow no apples, so the goat gains on you. Good play keeps the plank *nearly* level for as long as
   the seats last and then lands it.

## Closest existing games

- **Equilibrians** (iOS): small creatures of different weights placed on a seesaw to balance it, in 50
  set levels. No cards, tableau, run or score chase.
- **Balanced** (itch.io, desktop jam game): a card game about keeping a scale in equilibrium.
- **Weight Balance Challenge** (iOS): a card strategy game about balancing weights.

Known only from search summaries; their pages could not be opened tonight, so we have not seen how they
play. Evenhoof's own mix is a solitaire tableau you uncover, exact levelling with a growing payoff,
four seats an end, and apples as clock and price. Do not copy anything from these three.

## Words used in the game

**Card**, **plank**, **end**, **seat**, **apples**, **yard** (one deal), **LEVEL!**, **CLEAN YARD**,
**THE TREE IS BARE** (game over). Never "bet", "chips", "hand", "deal in" or any casino word.

## The cards

| Weight | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Animal | mouse | hen | cat | goose | dog | sheep | pig | cow | horse |

No suits. A weight may appear any number of times in a yard.

- **Sleeping card** (from yard 3): face down, painted with a closed eye and a flower. It turns face up as
  soon as nothing covers it, and stays up even if a card is taken back over it.
- **Ribbon card** (one per yard from yard 2, always a covered card): has a mustard ribbon. A levelled
  plank that includes it scores **double** and grows **1 extra apple**.

## Playing a card

A card is **free** when no card overlaps it. Playing a free card of weight `w` to an end that has a seat
changes the difference `d` (left total minus right total) by `+w` or `-w`.

- **Seats:** 4 at each end. Where an animal sits does not matter, only the totals.
- **Too heavy:** if the play would make `|d| > 9`, the end bangs on the ground, the card jumps back and
  apples fall: **2** the first time, then 3, 4 and so on. This count resets when the plank empties.
- **No seat:** the card hops back at no cost.
- **Level:** `d = 0` with at least two animals. They hop off at once and pay (table below). This is
  automatic, even if the player hoped to go on.

| Animals on the plank | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| Points (10 x n x n) | 40 | 90 | 160 | 250 | 360 | 490 | 640 |
| Apples grown | 0 | 1 | 2 | 3 | 4 | 4 | 4 |

- **Stuck:** no free card can go to either end, or no cards are left, and the plank is not level. It
  wobbles for 1.2 s (the player may still take the last card back), then **the tree pays**: apples equal
  to the difference, **5 at most**. The animals leave for 5 points each and grow nothing.
- **Pay early:** tapping the tree does the same at any time the plank is not level, but only if at least
  one apple would remain. It takes **two taps**: the first shows "Tap again to pay 4 apples" for 3.5 s, the
  second pays (not within 0.3 s, so a double tap is safe). Playing, taking back or pausing cancels it. The
  offer first appears after the sixth card a new player ever plays.
- **Take back:** a small button returns the last card played to its place, free, one step only. Not
  after the plank has emptied. Apples lost to a bang stay lost.
- **Yard finished:** when no cards are left and the plank is empty. If the last group levelled by itself,
  it is a **clean yard**: 3 apples and `50 x yard` points. The next yard is dealt 1.15 s later, so the last
  level can be seen; the goat waits.
- **Apples:** start with 12, maximum 20.

## Fairness: how every deal is built

**Promise:** every yard can be cleared from its starting position with every plank levelled, no apples
paid to settle and no bangs. The solution is made first and the cards are dealt from it.

1. Take the layout's `N` positions. Draw group sizes from the bag `3, 3, 4, 4, 4, 5, 5, 6` until they add
   up to exactly `N`; if they overshoot, start the draw again.
2. For each group of `k`, choose `k - 1` random weights from 1 to 9. The first goes to a random end.
   Each later one goes to the light end 72% of the time, otherwise to a random end. The last weight is
   `|d|`, on the light end. Throw the group away and retry if at any point `|d| > 9`, an end has more
   than 4, or `d` reaches 0 before the last card.
3. Walk through all groups in order. For each card pick a random position that is currently free, give
   it that weight, and remove it. This fixes the deal and records the solution as (position, end) pairs.
4. Then mark sleeping cards and the ribbon. Replay the solution through the real rules as a check. If it
   ever fails (it should not), deal again.

The finished game replays every deal through its own `step()` before showing it. 30,000 deals from the
shipped generator (5,000 per layout) were also replayed in an outside test with no failure.

**Never dead-ended.** From any position with `|d| <= 9`, a free card on the light end is never too heavy,
so the only way to be stuck is full seats or no cards left, and then the tree pays. A wrong turn can lose
the clean solution, but it cannot freeze the yard. Sleeping cards mean the player cannot always see the
solution; the store text promises only that one exists.

## Layouts

`x` is in half-cards from 0 to 12 (card centre = `39 + 26x` u). A later row lies in front. A card is
covered by a card in the **next** row with `|x1 - x2| < 2`: rows are spaced so that only neighbouring rows
touch, and what looks free must be free.

| # | Name | Rows, back to front | Cards | Free at start |
|---|---|---|---|---|
| 1 | Fence | 1 3 5 7 9 11 / same / same | 18 | 6 |
| 2 | Hayloft | 0 2 4 6 8 10 12 / 1 3 5 7 9 11 / 0 2 4 8 10 12 | 19 | 6 |
| 3 | Gate | 0 2 4 6 8 10 12 / 0 2 4 8 10 12 / 0 2 10 12 / 0 2 6 10 12 | 22 | 8 |
| 4 | Ridge | 2 4 6 8 10 / 1 3 5 7 9 11 / 0 2 4 6 8 10 12 / 1 3 5 7 9 11 | 24 | 6 |
| 5 | Wings | 0 2 4 6 8 10 12 / same / 1 3 9 11 / 0 2 4 8 10 12 | 24 | 7 |
| 6 | Market | 0 2 4 6 8 10 12 / 1 3 5 7 9 11 / 0 2 4 6 8 10 12 / 1 3 5 7 9 11 | 26 | 6 |

Yards 1 to 6 use them in order. From yard 7 pick at random from 2 to 6, never the same twice running.

## Difficulty curve

| Yard | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 9 | 10 | 12 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Seconds per apple eaten | 8.8 | 8.0 | 7.2 | 6.4 | 5.6 | 4.8 | 3.2 | 2.4 | 2.25 | 1.95 | 1.5 |
| Chance a covered card sleeps | 0 | 0 | 12% | 24% | 36% | 48% | 50% | 50% | 50% | 50% | 50% |

- `goat(y) = 8.8 - 0.8 (y - 1)` to yard 9, then `2.4 - 0.15 (y - 9)` to yard 15, then
  `max(0.8, 1.5 - 0.05 (y - 15))`.
- `sleep(y) = min(0.5, 0.12 (y - 2))` from yard 3.
- The goat's first bite of a run comes 4 s later than usual. Its clock stops while a yard is dealt,
  when paused and in the background, but **not** while the player thinks or drags.

**Why it ends.** A perfect 24-card yard grows at most 20 apples (four planks of six, the ribbon and the
clean-yard bonus). In yard 15 the goat eats 20 in 30 s, so breaking even needs a faultless card every
1.25 s, and it keeps getting faster until that is 0.67 s.

### Simulated run lengths (1,000 runs each, headless model of these rules)

| Player model | Time per card | 10% / median / 90% | Longest | Median yard | Median score |
|---|---|---|---|---|---|
| Clumsy: 25% random plays, looks 1 ahead | 5.0 s | 1:24 / 1:56 / 3:09 | 6:08 | 2 | 550 |
| First-timer: 18% random, looks 2 ahead | 4.0 s | 1:50 / 4:01 / 6:38 | 9:47 | 3 | 2,775 |
| Regular: 8% random, looks 2 ahead | 3.0 s | 3:15 / 5:51 / 7:54 | 9:41 | 6 | 5,815 |
| Strong: 4% random, looks 3 ahead | 2.3 s | 6:40 / 7:37 / 8:21 | 9:46 | 9 | 13,045 |
| Near-perfect: 1% random, looks 4 ahead | 1.7 s | 6:13 / 7:03 / 7:56 | 8:40 | 11 | 17,505 |
| Tapping like `scripts/playtest.mjs` (10,000 runs) | | 0:19 / 0:36 / 1:04 | | | |

- **These are bots with assumed speeds and error rates, not people.** The model leaves out taking cards
  back and paying early, which should help real players, and bangs by the non-random bots.
- **No input at all:** the tree is bare after 1:50 (`4 + 12 x 8.8` s).
- **Playtest risk:** in 1,000 fast-forwarded runs of the finished game, tapped through the real touch code,
  2.3% lasted past 88 s (median 37 s, 90% 63 s), so the 90 s check may rarely fail. Rerun once before changing anything. This figure depends on the touch rules below (nearest free card
  within 70 u, and the whole lower part of the screen counting as an end). Keep them.
- **If real first runs are short,** slow the goat in yards 1 to 3 first. Do not raise the starting apples
  or lower the bang cost, because random play would then outlast the playtest.

## Layout (portrait, one screen)

- Units (u): `scale = min(W / 390, (H - insets) / 724)`, 390 u wide column centred, world height `Hw = H / scale`.
  On wide screens the painted ground continues to both sides. `T` and `B` are the safe insets in u.
- **HUD:** `T` to `T + 48`. Pause at left (right of the web Back zone), score in the centre with best
  below it, `YARD 3` at right.
- **Apple tree:** `T + 48` to `T + 160`. A long painted branch with 20 apple places in two rows, the apple
  count in large figures at its left, and the goat at its right end.
- **Tableau:** between `T + 168` and `Hw - B - 310`, centred vertically. Cards are 50 x 78 u, rows 50 to
  64 u apart depending on the height available (51 u on 375 x 667), so the number and most of the animal of a covered card stay visible.
- **Plank area:** the bottom `310 u + B`. Ground line at `Hw - B - 66`, pivot 60 u above it.
  The plank is 20 u thick and carries each seated animal's weight in 15 u figures. Plank
  half-length 178 u, seats 34, 74, 114 and 154 u from the pivot. Seated animals fit in 38 x 50 u.
- **Tilt:** `1.9 degrees x d`, heavy end down. At 9 the end just touches the ground, so "too heavy"
  looks like what it is.
- **Totals:** each end's total in 24 u figures on the ground below it. On the light side a cream tag
  floats above the animals: **"needs 4"**. This is the most important readout in the game.
- **Take back:** 44 u round button at bottom left, dimmed when unavailable.

## Controls

- **Drag or flick:** press a free card and move it. Released in the plank area, it goes to the end it is
  over (left or right of the pivot). Released higher up after at least 24 u of sideways travel, it goes
  the way it was flicked. Otherwise it returns, still selected.
- **Tap, tap:** tap a card to select it (it lifts 6 u), then tap anywhere in the left or right half of the
  plank area. Tapping another card changes the selection. A press up to 0.5 s without moving is a tap.
- **Generous touch:** a press in the tableau picks the nearest free card within 70 u of its edge. A press
  directly on a covered card still does this.
- **Preview:** while a card is selected or held, a ghost seat at each end shows the result on a
  cream tag: `LEVEL` in spruce, the new difference in brown, `TOO HEAVY` in barn red with a cross, or `FULL`.
  A held card carries its own tag. A levelling tag also shows the points, `LEVEL +160`, so the worth of waiting is visible.
- Selection clears after every play. Input is never blocked by an animation: rules apply at once and the
  drawing catches up.
- **Pause:** the cupboard doors close over the tableau, so pausing gives no free thinking time. It offers
  Carry on, Start over and Sound on or off.
- The game-over screen ignores input for 0.6 s, then a tap anywhere restarts. The start tap plays nothing.

## Teaching (first run only, one line above the plank)

1. Start: "Send any uncovered card to either end." A hand drifts from a free card to the left end.
2. After the first card: "Now make the other end weigh the same."
3. After the first level of 2: "Level! Three or more animals grow apples."
4. First time an end has 3 animals: "Four seats an end. Plan the last one."
5. First bang: "Too heavy. That shakes the tree."
6. First goat bite: "The goat eats an apple every few seconds."
7. First ribbon yard: "The ribbon card doubles the plank it is on."
8. First card to wake: "Sleeping cards wake when nothing covers them."

Lines 1 and 2 stay up, with the hand showing a real move, until the player has done them. In every run,
being stuck shows "Stuck! The tree pays 4 to level it." A new line waits until the one before it has been up for 2.2 s.

## Art direction: a painted farmhouse cupboard

Used already: neon, night lake, paper-cut, clay, cobalt tile, stained glass, riso zine, felt, tin toys,
stickers, gouache, chalk, lacquer, engraving, modernist poster, 1970s cabin, vellum plan, frost
photograph, ink marbling, pixel art, Art Deco and celadon porcelain. None is folk furniture painting and
none has a red ground.

The screen is **the door of an old painted cupboard**. Everything is built from one brush mark, the
**comma stroke**: a fat teardrop that ends in a point. Petals, leaves, feathers, wool, tails and manes are
all comma strokes on simple flat bodies. The motifs are our own; do not copy a named regional pattern or a
carved toy horse. The mood is warm, sturdy and slightly comic.

Stay clear of: Glideleaf (no dry brush, no sky), Gulpwort (no white borders or offset shadows), Tintrot (no
black outlines or shine), Pitchposy (no crackle, no blue-on-white) and Simmerstone (no stitches). **No
casino cues:** no green baize, suit symbols, gold coins, card backs with lattice, or sparkle bursts.

### Palette

| Use | Hex |
|---|---|
| Barn red (ground, accent) | `#a4332a` |
| Sun disc and lighter panels on red | `#bb4a36` |
| Door frame, shadows on red | `#7f231d` |
| Cream (cards, text on red, goose, sheep) | `#f6ead0` |
| Card edge, sleeping-card ground | `#dcc79c`, `#2f5d86` |
| Spruce (meadow, tree, LEVEL) | `#1f4d43` |
| Leaf green | `#3f7a5f` |
| Mustard (plank, ribbon, hen) | `#e6ab3c` |
| Farm blue (pivot, feathers, cow) | `#2f5d86` |
| Pink (pig, blossom), its shade | `#f2a79b`, `#d97f75` |
| Dark brown (numbers, eyes, hooves) | `#2b1d1a` |
| Cat, dog, light blue for mouse and cow (so they read on every ground) | `#e58f3a`, `#c98f5e`, `#7fa9c9` |
| Apples | `#c8372b` on the cream tree panel |

The apple tree sits on a **cream arched panel**, because red apples would vanish on the red ground.
From yard 4 the ground is spruce (`#1f4d43`, meadow `#3f7a5f`), from yard 7 farm blue (`#244a6b`, pivot
mustard), then it cycles every three yards. Cards, tree panel and plank never change.

### Drawing

- **Cards:** cream boards with 7 u corners, a 2 u edge and a flat 2 u shadow. Weight at top left in 24 u
  bold figures, animal below in side view on a flat round patch (red, spruce, blue or mustard,
  whichever contrasts), so the cream goose and sheep never sit on bare cream. Covered cards get a 36% brown wash, so free
  cards are the brightest things in the tableau. The number, never colour alone, carries the rule.
- **Animals:** flat body, one flower or a few comma strokes, dot eye. Silhouettes must differ at 38 u: mouse
  round ears and long tail, hen comb, cat upright with raised tail, goose long neck, dog floppy ear, sheep a
  cloud of strokes, pig snout and curl, cow horns, horse arched neck and mane. Size grows with weight.
  Draw each once to an offscreen canvas.
- **Goat:** dark brown (`#5a3a2c`) so it stands out on the cream panel, with a beard, a sideways
  chewing jaw and complete self-confidence. It stretches toward the next apple as its clock runs, so the player can *see* the bite coming.
- **Plank:** mustard board with small red dots. **Pivot:** a blue wedge with a cream flower.
- **Lettering:** all numbers and headings use one brush alphabet drawn in code. `EVENHOOF` is in cream, with a small flower inside
  each `O`, sitting on a level plank. Other text is `"Avenir Next Condensed", "Arial Narrow", sans-serif`,
  bold, slightly letterspaced. Score 34 u, "needs" tag 20 u, nothing under 14 u.
- **Title screen:** the tree panel stays where it is in play, above the shut doors, and the goat works on it.
  The name is part of the seesaw: `EVEN` stands on one end of a full-width plank and `HOOF` on the other, so
  it reads straight only when the plank is level. Animals stand on the letters: pig 7 against goose 4 and
  hen 2, "needs 1", then a mouse makes it level. One caption of two short lines changes with the action, in
  a 14.4 s loop: pick a card and an end; make both ends weigh the same; more animals score more; the goat
  eats, level 3 or more to grow; a bare tree ends the run. No list of rules. "Tap to open" is the round
  flower latch on the door seam, and the best score is above the tree. The doors swing open on start.

### Motion

- A played card shrinks into its animal and hops to its seat in 0.22 s. The plank follows its new tilt as
  a damped spring (about 0.5 s, one small overshoot) and the riders lean against it.
- **Level:** the plank clicks flat, a line of comma strokes blooms along it from the middle outward, one
  flower per animal, and the riders hop off in turn. New apples swell on the branch. All in 0.7 s.
- Eight animals: the whole plank flowers and the words `FULL PLANK` appear. No extra rule.
- **Words over the plank** (LEVEL!, points, TOO HEAVY, NO SEAT) share their space with the preview tags, so
  choosing a card clears them at once; the score in the top bar also swells when it grows.
- **Bang:** the animal pops off the end and its card fades back in place, so nothing crosses the words. A 4 u dip of the plank and ground, 0.15 s. Apples drop from the tree and the goat looks pleased.
- **New yard:** doors close, open on the new layout, cards settle row by row. 1.2 s in total.
- Reduced motion: no overshoot, no dip, flowers fade in, doors cross-fade.

## Fail state

The run ends the moment the tree has 0 apples, for any reason: goat, bang or a payment. A level counts
first if both happen in the same step. The goat burps, the leaves drop, and the end card shows THE TREE IS
BARE, score, best, yard reached, longest plank and "Tap to play again". Save with
`GameKit.saveBest(score)` the moment the best is beaten, not only at the end, so leaving mid-run never loses
it. "New best score!" compares with the best at the start of the run. Runs the demo touched never save.

## Sound (optional, through `GameKit.sound`, silent until the first tap)

- Seat: a wooden knock, triangle, 330 Hz down to 180 Hz from weight 1 to 9, 0.07 s.
- Level: a short rising run of plucked notes in D, one per animal. 8 animals reach the octave.
- Goat bite: two quick square ticks, very quiet. Bang: triangle 90 Hz, 0.15 s. Tree pays: falling third.
- Haptics: light on seat, medium on level, heavy on bang and game over.

## Demo autopilot (`__game.demo(on)`)

Write the rules as a pure `step(state, dt, action)` and let the demo use it.

1. The demo plays the recorded solution of each yard, one card every 0.9 s, with a visible drag. It needs
   no search and never bangs or gets stuck. In 3,000 modelled demos the tree never fell below 12 apples, and
   the score on reaching yard 4 was about 3,300.
2. When `demo(true)` is called in the first 3 s of a run, first play yards 1 to 3 instantly through the same
   `step` at 1.6 s of game time per card, and yard 4 until its first plank is three cards from level, then
   continue in real time. It rests 1.05 s after each level. The score
   shown is therefore really earned.
3. Player touches are ignored until `demo(false)`.

`window.__game = { state: () => ({ mode, score }), demo }`, mode `title | play | paused | over`.

## Scope

One screen, one verb, six layouts, one number of state. The hard part is ten good animals. If time runs
short, cut in this order: ground colour changes, riders leaning, the goat's stretch (keep a small ring
timer instead). Never cut the "needs" tag, the preview, take back or the recorded solution.

## Review note

Drag or flick an uncovered card to the left or right end of the seesaw, or tap the card and then an end.
Make both ends weigh the same to score. Too heavy, stuck or slow costs apples, and the run ends when the
tree is bare.
