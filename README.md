# Granite Whisper

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/DJNEUHF/frostline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/DJNEUHF/frostline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Play a curling duel on an outdoor rink at sunset. Open [game/index.html](game/index.html) in a desktop or mobile browser. The game runs offline, with all artwork and sound generated in the page.

In v5, an animated guide walks you through aiming, throwing, and sweeping. The first draw gives you extra room to learn the release. After that, watch how the line bends as the ice changes from classic to fast, curly, then slow.

## How to play

You throw red. Finish closer to the center than yellow. Each side gets four stones per end. The side closest to the center scores one point for each stone touching the rings that beats the other side’s nearest stone. The highest total after four ends wins.

1. **Aim** with the mouse or drag across the ice. The dotted line predicts your path up to the first collision. Use the arrow keys to adjust it, hold Shift for finer steps, and press A or D to change curl.
2. **Throw** with a tap, click, or Space for preset power. For manual power, hold and release in the green zone. Clear the red hog line and stay away from the rails.
3. **Sweep** by holding the ice, the Sweep button, or Space during your slide. The sweep aurora marks the brushed ice. Sweeping adds distance and straightens the path, so save some stamina for the finish.

| Match key | Shot | When to use it |
| --- | --- | --- |
| 1 | Draw | Stop near the center of the rings. |
| 2 | Guard | Block the path to a scoring stone. |
| 3 | Takeout | Knock a rival stone out of position. |
| 4 | Freeze | Stop against another stone to make yours harder to remove. |

The hammer marks who throws last. It goes to the side that didn’t score and stays put after a blank end. Watch the yellow preview before your opponent throws. Mica favors guards, Rook mixes defense and attacks, and Viper goes after your scoring stones.

Press **R** to restart the current mode, **Esc** to cancel a charge, or **?** for help.

## 60s Rush

Choose **60s Rush** to chase targets for one minute. A bullseye earns 100 points. Consecutive hits worth at least 60 points build a bonus of up to 50 per shot. A stone released before the buzzer still counts. The browser saves your best score when local storage is available.

## Layout

- `game/index.html` contains the complete playable game. Append `?shot=1`, `?shot=2`, or `?shot=3` to open the aim, sweep, or scoring scene.
- `shots/` holds the original JPEG renders. `screenshots/` holds the three images packaged for make.fun.
- `main.ts` copies `game/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` there.

With the make.fun helper installed at `vendor/makefun-game.ts`, run `MAKEFUN_OUTPUT_DIR=./out bun main.ts` to stage a local submission.
