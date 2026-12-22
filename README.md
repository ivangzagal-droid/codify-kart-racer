# Turbo Sprout Kart GP

An original top-down kart racer for desktop browsers. Six karts on the grid,
a closed circuit, collectible boosts / stars / bananas, a 3-lap counter,
live standings, and a results screen — first across the line wins.

## Play

Open `game/index.html` in a desktop browser. Everything is static and
self-contained: no network requests, no external assets.

- **Drive:** Arrow keys or WASD
- **Use item:** Space
- **Mouse:** hold to accelerate, move to steer; click to start / restart
- **Restart:** R

## Layout

- `game/index.html` — the complete game (canvas, AI rivals, items, HUD)
- `main.ts` — Node 22+ bundle checker (`node main.ts`), no dependencies
- `screenshots/` — real renders of the game code (title, grid, race, results)
- `vendor/` — see `vendor/NOTICE.md`
- `LICENSE` — MIT

## Verify

```sh
node main.ts
```
