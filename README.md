# Twinlight Atelier — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/n1kaid0ush1nku/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/n1kaid0ush1nku/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two paintings hang side by side in a quiet atelier. One is the original; the other
has been edited — a roof repainted, a cat turned around, a lamp quietly removed.
Find every difference before the clock embarrasses you.

Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## Play

Open `game/index.html` in a desktop browser — everything runs offline from its own
files, no network, no libraries. Or serve the folder:

```sh
node serve.ts        # then open http://localhost:8080
```

## How it works

- **Six hand-placed scenes** — Harbour at Dawn, Forest Cabin, Market Street,
  Observatory Hill, Desert Oasis, Snowy Village — each painted at runtime by a
  small vector painter (`game/src/scenes.js`): ~30 element kinds (lighthouses,
  camels, snowmen, observatory domes…) composed into 640×480 panels.
- **The edit is data.** Each scene lists its differences as operations
  (recolour / remove / resize / move / flip) applied to a copy of the element
  list, so the right panel can never drift from the left except exactly where
  intended — and every found difference can be named ("the cat turned around").
- **7–8 differences per scene**, a par time, wrong clicks cost +5 seconds,
  three hints per scene (a pulsing ring, never the answer outright), a
  magnifier lens for the sneaky ones, star ratings and best times saved locally.
- Click either panel. Keys: `1–6` choose a scene, `H` hint, `L` lens,
  `P` pause, `M` mute, `R` restart, `Esc` back to the gallery.
- WebAudio chimes, particle bursts, screen-reader announcements for every find.

## Layout

- `game/` — the game itself (index.html + ES modules, zero dependencies)
- `main.ts` — hands the game and screenshots to the grader, writes the dossier
- `serve.ts` — tiny static server for local play
- `screenshots/` — title, gameplay, and the win card
- `vendor/makefun-game.ts` — the kit's dossier builder

MIT licensed. Every painting is drawn from code; no image assets.
