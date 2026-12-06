# Wren and the Clockwork Sunflower

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/laithzz21/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/laithzz21/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click adventure painted entirely in canvas code. At dusk in a
glass greenhouse, apprentice keeper Wren must wake a sleeping clockwork sunflower:
read the seed-keeper's note, take the brass crank from the workbench, fetch the oil
can from the crate, oil the rusted winch, then fit the crank and turn her toward dawn.
Pip the owl offers hints; the telescope, note and sunflower all have something to say.

## Play

Open `game/index.html` in desktop Chrome — no build step, no network, no external assets.

- **Click** a hotspot to walk there and interact; click the floor to walk.
- **Click an inventory object**, then click where to use it (oil first, crank second).
- **A/D or arrow keys** walk, **E** interacts with the nearest hotspot,
  **1/2** select inventory, **H** asks Pip for a hint, **R** restarts.

## Screenshots

Staged from the game's own code via `?shot=cover|clue|bloom|win` (see `shots.json`):
the cover scene with dialogue and both inventory objects, the note clue, the bloom,
and the win panel.

## Entry

`main.ts` (Node 22) copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` using the vendored `vendor/makefun-game.ts`.
Locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
