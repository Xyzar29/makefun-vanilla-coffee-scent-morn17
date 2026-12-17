# Velvet Café at Dusk — Vanilla-Coffee Room Scent

[![make.fun](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)
[![rank](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/Xyzar29/makefun-vanilla-coffee-scent-morn17/rank.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/leaderboard)
[![reward](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/Xyzar29/makefun-vanilla-coffee-scent-morn17/reward.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)

A program/v1 entry for the make.fun bounty "Luxury Vanilla Coffee Room Scent Recipe". `main.ts` (Node stdlib only, no network) writes a 797-character English recipe to `entry.txt`: a kitchen-only vanilla-coffee simmer built on cracked medium-roast beans plus ground coffee for two coffee registers, a split vanilla pod with extract added off-heat so the vanilla stays creamy rather than candy-sweet, and cocoa nibs, cardamom, and orange zest for balance. Room scent only, never skin; no flammable solvents.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, output goes to `/output/entry.txt` as the harness expects. Output is deterministic and byte-identical across runs.

## License

MIT — see `LICENSE`.
