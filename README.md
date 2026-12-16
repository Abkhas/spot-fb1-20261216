# The Clockwright's Cabinet

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/spot-fb1-20261216/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/spot-fb1-20261216/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**CLOCKWRIGHT'S CABINET: Spot 13 differences on 864 hand-painted clock dials (11,232 differences, 36 kinds) before rival horologist Vella steals one every 18 seconds and the midnight bell ends the hunt.**

Play a side-by-side hunt across eight named wings of the clockwright's wall. Click either panel to mark a difference; a wrong click costs 4 seconds and resets your streak. Press **H** for the lamp (reveals one unfound dial for −10s), **Z** for the 2.2× loupe, **C** for the 36-card codex, **A** for the 864-plate atlas, and **Esc** to return to the hunt. Clear a plate with at most three stolen differences to advance.

## Scale

- 864 unique plates across 8 named wings (108 plates per wing)
- 13 differences per plate = 11,232 differences
- 36 difference kinds, each rendered as a base motif and a visibly altered motif
- Minimum difference spacing proven at 52px or more by `node game/validate.mjs`
- Zero filler differences: every kind has a real base/altered drawing pair checked by the validator

## Run

```sh
node serve.ts
# open http://localhost:8080
```

No build step and no network requests. The game is static files under `game/`.

## Validate

```sh
node game/validate.mjs
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See `LICENSE`.
