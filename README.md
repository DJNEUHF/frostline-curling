# Frostline — Sweep to Bend the Stone

![make.fun competition](https://make.fun/badge/best-curling-game-20261228-2125.svg)
![rank](https://make.fun/badge/best-curling-game-20261228-2125/DJNEUHF/frostline-curling/rank.svg)
![reward](https://make.fun/badge/best-curling-game-20261228-2125/DJNEUHF/frostline-curling/reward.svg)

A top-down curling duel for the [make.fun curling competition](https://make.fun/bounty/best-curling-game-20261228-2125).
You are RED, the AI is YELLOW. Sweeping is the core verb: brush fast strokes
ahead of your sliding stone to paint a frost trail that cuts friction and
straightens its curl — while your stamina lasts.

## Play

Open `game/index.html` in a desktop browser. No network, no build step.

- Move the mouse to aim, hold and release to throw
- `A` / `D` set the curl, arrow keys fine-tune the angle
- While the stone slides, sweep with fast mouse strokes or hold `Space`
- 4 ends, 4 stones each per end, hammer passes to the team that did not score
- Three AI difficulties, synthesised sound, restart with the button or `R`

## Layout

- `game/index.html` — the whole game, one static file
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game (`?shot=1|2|3` presets)
