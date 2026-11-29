# Billowby

**Tagline:** Pump the balloons. Build the town. Spend it or sink. (52 chars)

**Genre (registry):** balloon-lift idle builder

**Accent:** `#8c4a7d` (Victorian mauve hand-tint)

**Category:** GAMES_SIMULATION

## Trend and evidence

- **Trend:** idle tap-to-upgrade builders (scout report `data/scout/2026-11-28.md`, trend #1 and
  the scout's strongest candidate). You earn a steady trickle, spend it on upgrades that raise the
  trickle, and watch a place grow.
- **Evidence:** AppMagic H1 2026 commentary has idle revenue growing while installs flatten;
  builder and sim titles sit in the October 2026 worldwide top-grossing lists (Sensor Tower,
  AppMagic). `data/trends/` is still empty, so this is **directional only** (low to medium
  confidence).
- **Genre spacing:** the last 6 games are a radial shell match puzzle, a fuse-route timing puzzle,
  a falling-leaf word glide, a flytrap snap arcade, a wind-up lane defense and a cozy hot spring
  tending sim. None is an idle builder. Sow Far (2 Nov) is our only idle-family game and is no
  longer in the last 6. Its verbs are jump on a lane and plant seeds into the course between runs.
  Billowby has no runner, no jumping, no planting and no between-run garden. You tap leaking
  balloons and spend coins on a floating deck, live, all on one screen.
- **What we take and what we leave:** we take the idle builder's pleasures: income that ticks up
  by itself, cheap early buys, rising costs, a town that visibly grows. We leave its passivity.
  Billowby is real-time, has a fail state and a best score, and the economy pushes back.

## The pitch

A Victorian hamlet is built on a wooden raft slung under hot gasbags, high above a sea of fog.
Cottages earn coins on their own. Coins buy more cottages, bigger gasbags and little wind pumps.
But the gasbags slowly sag, so you tap them to pump them plump. And every building, and every coin
in the purse, weighs the raft down. Keep the town up, keep the deck level, and grow the biggest
fortune you can before the fog takes it.

## The twist (what makes it its own game)

1. **Money has weight. Spend it or sink.** Unspent coins sit in the strongbox of the counting
   house in the middle of the deck, and every 50 coins weigh 1 stone. In other idle games you hoard
   for the next big buy. Here hoarding drags the town toward the fog, so saving up is a gamble.
2. **Growth is weight too.** A cottage earns coins, but it is heavy. A gasbag lifts, but earns
   nothing. Every buy is a choice between income and staying aloft.
3. **Where you build matters.** The deck tilts toward its heavy side. A big house on the left
   needs a gasbag on the left. Tip too far and the outermost building on the low side slides off
   into the fog.
4. **Throw the gold overboard.** In a pinch, tap the strongbox to toss half your purse over the
   side. The town bobs up. Your fortune (the score) keeps every coin you ever earned, but the
   coins you threw are gone for spending.

A player would describe it as "the floating balloon town where your money makes you sink", not as
a version of any other game.

## Controls

One finger, portrait, all taps. Works the same with a mouse.

- **Tap a gasbag:** one pump. It adds **14% fill** (capped at 100%). The bag swells, and a puff of
  stippled air pops from its valve. This is the moment-to-moment verb.
- **Tap a deck plot** (a building, an empty plot or a gasbag's wicker cradle on the deck): select
  it. The **build tray** at the bottom shows what you can do there, with prices:
  - Empty plot: **Cottage**, **Gasbag**, **Wind pump**.
  - Built plot: **Upgrade** (if below level 3) and **Pull down** (removes it, no refund).
  - Unaffordable chips are drawn faded, with the price still shown.
  - Tap a chip to buy. The tray stays open on that plot so you can upgrade again.
- **Tap the strongbox** on the counting-house porch: **toss ballast**. Half of the purse (at
  least 10 coins, if you have them) falls overboard. 1 s cooldown.
- **Wing:** when the deck has no empty plot, a "Wing" chip appears in the tray for any selected
  plot. It adds plots at both ends (see below). Buy once.
- A tap on a gasbag always pumps it, even while the tray is open (the tray stays on its plot). A
  tap on empty sky or fog closes the tray.
- Hit testing runs in the deck's tilted frame: inverse-rotate the touch around the deck centre.
  Gasbag hit area is the drawn envelope plus 8 px; if two overlap, the nearest centre wins.
- Tap the card to start, retry or resume.

## Layout (portrait)

| Zone | Where |
|---|---|
| HUD | top safe area to `0.12 H`. **Fortune** (the score) centred, best under it in small caps. The purse ribbon under that: `Purse 124 · 2.5 st` (coins on hand and their weight). Aneroid altimeter dial at the top right. The top-left 60 x 60 px stays clear for the web Back button |
| Sky | `0.12 H` to the fog |
| Deck | horizontal raft, width `0.84 W`, centred. Its screen height follows altitude: altitude 0 puts the deck at `0.80 H`, altitude 150 at `0.40 H`, linear between |
| Gasbags | above their plots; envelope bottom at deck top minus `0.06 H`, height `0.12 H` to `0.17 H` by level |
| Fog bank | billowing top edge at `0.82 H` to the bottom of the screen |
| Build tray | `0.86 H` to the bottom safe area, drawn over the fog, only when a plot is selected. A thin ink pointer line runs up to the selected plot |

- **Plots:** seven deck sections. The middle one (arm 0) is the fixed **counting house**. Plots
  are at arms -3, -2, -1, +1, +2, +3 (section width `0.12 W`). After the Wing, nine sections
  (arms -4 and +4 added), and the whole island draws at 0.86 scale so it still fits the screen.
- **Neighbours** (for wind pumps): the nearest plot on each side, skipping the counting house.
  So -1 and +1 are neighbours.

## The model

All weights and lifts are in **stone**. Arms are plot indexes (-4 to +4).

| Piece | Weight (L1/L2/L3) | Does | Build | Upgrade to L2, L3 |
|---|---|---|---|---|
| Deck | 8 (+2 for the Wing), at arm 0 | holds the town | - | Wing: 500 |
| Counting house | 4 + purse / 50, at arm 0 | holds the purse | - | - |
| Cottage | 3 / 5 / 8 | earns 1 / 2.5 / 5 coins per s | `15 x 1.35^n` | 40, 120 |
| Gasbag | 1 / 1.5 / 2 | lifts `cap x fill`, cap 9 / 15 / 24 | `20 x 1.35^n` | 50, 140 |
| Wind pump | 2 / 3 / 4 | adds 2.5 / 4 / 6 % fill per s to each neighbouring gasbag | `60 x 1.5^n` | 120, 260 |

- `n` is the number of that type already standing. Prices round to whole coins.
- **Rain** (see difficulty) adds 50% to the weight of cottages and pumps under the cloud.
- **Total weight** `W` = every piece's weight. **Total lift** `L` = sum of `cap x fill` over all
  gasbags, times the thin-air factor `f = 1 - 0.5 x clamp((alt - 90) / 60, 0, 1)`. So the town can
  bank altitude up to about 90 m, and above that the air thins and lift falls away.
- **Altitude:** start 60 m. Target speed `v* = clamp(0.5 x (L - W), -6, 6)` m/s. The actual speed
  eases toward it: `v += (v* - v) x min(1, 2 dt)`. `alt += v dt`. **Fail** at altitude 0.
- **Leak:** each gasbag loses `λ(t)` of its fill per second (see the difficulty curve). Bags
  under a rain cloud leak twice as fast.
- **Tilt:** torque `τ = Σ (weight_i - lift_i) x arm_i` over all plots, plus the gust push.
  Positive means right side down. Target tilt `θ* = clamp(1.5° x τ, -30°, 30°)`. The deck follows
  with a soft spring (critically damped, about 0.6 s to settle). The purse and the counting house
  sit at arm 0, so hoarding sinks the town but never tilts it.
- **Slide-off:** while `|θ| ≥ 18°`, a 1.2 s timer runs (it resets when tilt drops below 18°).
  When it fills, the outermost cottage or wind pump on the low side breaks loose, slides along the
  deck and drops into the fog. Gasbags never slide. The plot becomes empty. Then the timer restarts.
  From `|θ| ≥ 12°` the low-side buildings creak and shake 1 px, and the tilt marker in the HUD
  turns madder red.
- **Income** accrues every frame. Coins go to the purse and to the fortune. Each cottage sends a
  small ochre glint from its chimney to the strongbox about once per second (visual only).

### Starting town

- Arms -2 and +2: gasbag L2 at 90% fill.
- Arms -1 and +1: cottage L1.
- Arms -3 and +3: empty.
- Purse 20 coins. Altitude 60 m.
- Check: `W = 8 + 4 + 0.4 + 6 + 3 = 21.4`. `L = 2 x 15 x 0.9 = 27`. The town climbs gently at
  first. Break-even fill is about 71%, so at a 2%/s leak the player has about 10 s of grace before
  the first pumps are needed. Income is 2 coins/s, so the first buy comes in about 5 s.

## Scoring, fail state, best

- **Score = Fortune:** every coin ever earned in the run. Tossed coins and spent coins still
  count. It ticks up live in the HUD.
- **Fail state:** the deck reaches altitude 0. The fog closes over it with a hatched swirl, the
  gasbags sigh flat, and a broadside card reads **"Lost to the fog"**. It shows fortune, best,
  time aloft (m:ss), top altitude, biggest town (population: cottage L1 = 4, L2 = 10, L3 = 20
  people) and buildings lost overboard. Tap to play again.
- **Best score** persists with `GameKit.best()` / `GameKit.saveBest(n)`. A new best gets a mauve
  wax-seal stamp on the card.
- **Warnings:** under 20 m the altimeter needle and the fog top edge turn madder red, and the fog
  billows rise 6 px. Under 10 m `GameKit.buzz()` fires once per second.

## Difficulty curve (t = seconds aloft)

- **Leak:** `λ(t) = min(0.06, 0.020 + 0.00010 t)` of a bag's fill per second.
- **Gusts** (from 60 s): every `G(t) = max(9, 18 - 0.03 (t - 60))` s, plus or minus 2 s random.
  The weathervane on the counting house swings and ink wind streaks sweep in from one side for
  **1.5 s** of warning. Then the gust pushes for 3 s, adding torque `±(6 + 0.02 (t - 60))`
  (capped at 12) toward the downwind side. Wind pumps work at 2x during a gust.
- **Rain clouds** (from 120 s): every 25 s (20 s from 240 s) a dark stippled cloud drifts across
  over 8 s, from a random side, `1.6` sections wide. Under it, cottages and pumps weigh 50% more
  and gasbags leak 2x.
- **Prices** climb with the count of each type (the `1.35^n` and `1.5^n` above), so a big purse
  is needed later, and a big purse is heavy.

| t | leak per bag | new things |
|---|---|---|
| 0 s | 2.0%/s | starting town, 2 coins/s |
| 60 s | 2.6%/s | gusts every ~18 s, push 6 |
| 120 s | 3.2%/s | rain clouds every 25 s |
| 180 s | 3.8%/s | gusts every ~14 s, push 8.4 |
| 240 s | 4.4%/s | rain every 20 s, gusts push 9.6 |
| 300 s | 5.0%/s | gusts every ~11 s |
| 400 s | 6.0%/s (cap) | gusts every 9 s, push 12 (cap) |

- **Why it lasts 3+ minutes:** for the first minute two bags and a slow leak are calm and teach
  the loop: pump, buy, watch the purse weight. With six bags at 4%/s and no pumps, keeping them up
  takes about 1.7 taps per second, so wind pumps (and where you put them) become essential by
  about 3 minutes. Gusts and rain test the deck's balance, and the purse weight punishes saving for
  the Wing. A new player lasts **about 3 to 4 minutes**. A strong player passes 7.
- **Expected scores:** a first run 800 to 2,000 fortune. A good run 10,000+.
- **Tuning knobs** for QA if runs are far from 3 to 5 minutes: the leak slope (0.00010), coin
  weight (50 coins per stone), tap fill (14%) and the gust push.

## Demo autopilot (`window.__game.demo(on)`)

`demo(true)` starts a run if on the title or over card, and an autopilot plays it.
`demo(false)` hands control back. It plays through the same input functions a tap uses, so the
screen shows real play.

- **Ticks every 0.15 s,** at most 6 pumps per second.
- **Pump:** if any gasbag is under 75% fill (under 90% when altitude is under 30 m or the town is
  falling faster than 1 m/s), pump the lowest one. On a tilt over 6°, prefer bags on the low side.
- **Buy** at most once per 1.2 s, and only when altitude is over 25 m and the town is not falling
  faster than 1 m/s. Try every affordable action (build any type on any empty plot, upgrade any
  building, the Wing). Model each one at 85% bag fill: new lift margin `N' = L - W` and new
  torque `τ'`. Reject it if `N' < 3` or `|τ'| > 6`. Rate it
  `10 x income gained + 5 x lift gained (only if N' < 8) + 15 if it is a wind pump next to 2 bags
  - 2 x |τ'|`. Buy the best one if its rating is above 0.
- **Tilt fix:** if `|θ| > 12°` for over 1 s, build or upgrade a gasbag on the low side; if it
  cannot afford one, pull down the outermost low-side cottage.
- **Ballast:** if altitude is under 15 m, the town is falling and the purse has 40+ coins, tap
  the strongbox.
- **Show the hand:** every demo tap draws a soft ink fingertip ring (radius 18 px, fades in
  0.3 s). Before a buy it selects the plot and holds the tray open for 0.35 s, so screenshots show
  the tray. It should survive 4+ minutes and show a fortune over 3,000.

## Art direction: a hand-tinted Victorian engraving

Nothing like our earlier games. Bank Shot is neon. Lantern Drift is a dark purple night lake with
an orange glow. Burrowbank is sunny paper-cut sand in teal and navy. Wheelthrown is matte moss and
terracotta clay. Griddlewise is a cobalt-tile screen print. Glasswright is limestone and jewel
glass. Sow Far is a pink and green risograph zine. Simmerstone is a pastel felt diorama. Tintrot
is tin toys with black outlines on walnut. Gulpwort is a coral vinyl sticker sheet. Glideleaf is a
gouache picture book on sky blue. Wickwalk is coloured chalk on a green slate. Whirlwhelk is black
lacquer and gold. Billowby looks like **a 19th-century copperplate engraving of a balloon
ascension, hand-tinted with watercolour**. Everything is fine sepia ink linework on warm
parchment. Shade is drawn with **hatching and cross-hatching**, never gradients. The sky is
engraved horizontal lines, and clouds are stippled. Flat washes of mauve, ochre and verdigris are
laid on by hand, slightly off the lines. It is our first game in engraved line art and our first
sepia-on-parchment game. No glow, no gloss, no black outlines, no chalk, no paper-cut, no
stickers, no felt, no halftone.

| Use | Hex |
|---|---|
| Parchment (background, top to bottom) | `#f1e6cb` to `#e3d1a8` |
| Foxing spots (a few, 25%) | `#d4bb8a` |
| Iron-gall ink (all lines, hatching, numerals) | `#3a281c` |
| Engraved sky lines (horizontal, 1 px every 6 px, fading out by `0.6 H`, 18%) | `#3a281c` |
| Mauve hand-tint (accent: gasbag gores, selection, tray chips, seal) | `#8c4a7d` |
| Ochre hand-tint (coins, valve collars, counting-house dome, pump sails) | `#d49a3a` |
| Verdigris hand-tint (cottage roofs, copper fittings) | `#5d9583` |
| Madder hand-tint (chimneys, warnings, low-altitude needle, tilt alarm) | `#c25b4a` |
| Raft timber wash | `#c99a5c` |
| Light wash on white plaster and bag panels | `#f6edd6` |
| Fog bank | parchment `#efe4c8` with 45% ink hatching and a cross-hatched lower edge |
| Text | ink `#3a281c` on parchment; mauve for the purse ribbon |
| Cards | a broadside handbill: parchment `#f6edd6`, a double ink rule border inset 8 px, small ink fleurons at the corners, a mauve wash behind the heading |

- **Line work:** 1.25 px ink at phone scale (2 px for silhouettes). Shade is one set of parallel
  hatch lines at 38° (3.5 px apart) for mid tones and a second set at -38° on top for darks. Draw
  them as cached canvas patterns clipped to each shape. Washes are drawn at 85% alpha, offset 1.5 px
  down-right from the line art, so the hand tint looks a touch off the lines.
- **Gasbags:** tall teardrop envelopes with eight gores (meridian lines). Alternate gores are
  tinted mauve, and the right third is hatched for shade. A rope net crosses the top half, an ochre
  valve collar sits at the neck, and four ropes run down to a wicker cradle on the deck. **Fill
  shows in the shape:** at 100% the bag is plump and round. As it empties, its height shrinks to
  70%, the top dimples, and the outline wrinkles (sine wobble, amplitude rising as fill drops).
  Under 35% the mauve wash turns madder and the bag flutters. L2 and L3 envelopes are larger, and
  L3 gets a second rope band and a pennant.
- **Cottages:** half-timbered with verdigris roofs, a madder chimney and stippled smoke. L2 has two
  storeys and a dormer. L3 is a tall gabled townhouse with a clock in the gable.
- **Wind pump:** an open lattice tower with four ochre canvas sails that turn (faster in a gust).
  Curved bellows hoses run to its neighbouring bags, and small stipple puffs travel along them.
- **Counting house:** a small domed building at the centre, ochre dome, a weathervane, and the
  strongbox on its porch. The purse shows as sacks and coin stacks on the porch: one sack per 100
  coins, up to 8, and the deck bows 1 px per 100 coins under it (max 6 px).
- **Deck:** a planked raft with engraved wood grain, a rail at each end, a cross-hatched
  underside, and a few ballast sacks hanging on ropes.
- **Sky and depth:** two layers of stippled clouds drift by at different speeds and scroll up or
  down with the town's vertical speed, so rising and sinking read even when the deck is still on
  screen. Far below, the fog bank rolls slowly.
- **Motion:**
  - The town bobs ±2 px at 0.3 Hz. Ropes lean with tilt.
  - Pump: the bag swells 6% and settles with an elastic ease over 0.25 s. A stipple puff pops
    from the valve.
  - Buy: the new piece is "drawn in": its ink lines draw on over 0.3 s, then the tint washes in
    over 0.2 s. An ochre coin arc flies from the strongbox to the plot.
  - Ballast: coins spill from the strongbox over the rail and tumble into the fog, glinting
    ochre. The town jumps up.
  - Slide-off: the building tips, slides along the tilted deck, drops and tumbles into the fog,
    which closes over it with a hatched splash.
  - Gust: ink wind streaks (long tapered strokes) sweep across. Rain: short slanted ink strokes
    fall from the cloud.
- **Type:** `Copperplate, "Copperplate Gothic Light", Baskerville, "Times New Roman", serif` in
  letter-spaced caps (tracking 0.12 em) for numerals, labels and the title. Captions and hints
  are in `Baskerville, "Hoefler Text", Georgia, serif` italic. Fortune at 34 px. No rounded sans,
  no Bodoni, no pixel fonts.
- **Title screen:** the starting town floats over the fog, bobbing. The name is engraved in wide
  caps across the top on a mauve-washed ribbon banner. "Tap to ascend" in italic under the deck.

## Sound (optional, WebAudio via `GameKit.sound`, silent until the first tap)

- Pump: a soft bellows puff (short filtered noise, 0.08 s).
- Buy: a bright coin clink (triangle 1,800 Hz, 0.03 s) and a low wooden knock.
- Ballast: a cascade of clinks falling in pitch.
- Gust: a rising, falling noise sweep. Rain: soft patter (sparse noise ticks).
- Tilt warning: a low creak (sawtooth around 90 Hz with wobble).
- Slide-off: a thud, then a soft fading whoosh.
- Under 15 m: a slow low horn (sine 110 Hz) every 2 s.
- No music.

## Review note

Tap to start. Tap the balloons to pump them up and tap the deck to build or upgrade cottages,
balloons and wind pumps. Coins and buildings add weight, and the game ends when the town sinks
into the fog.
