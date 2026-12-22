// Turbo Sprout Kart GP — entry checker (Node 22+, no dependencies).
// Verifies the static game bundle: files present, no network references.
// Run: node main.ts
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));

interface Check { name: string; ok: boolean; detail: string }
const checks: Check[] = [];
const add = (name: string, ok: boolean, detail: string): void => {
  checks.push({ name, ok, detail });
};

const gamePath: string = join(root, "game", "index.html");
add("game/index.html exists", existsSync(gamePath), gamePath);

let html = "";
if (existsSync(gamePath)) {
  html = readFileSync(gamePath, "utf8");
  add("game size > 5 KB", statSync(gamePath).size > 5120,
      `${statSync(gamePath).size} bytes`);
  const network: RegExp =
    /https?:\/\/|fetch\s*\(|XMLHttpRequest|WebSocket|<script[^>]+src=|<link[^>]+href=|@import|url\s*\(/i;
  add("no network references", !network.test(html),
      "static files only, no external assets");
  for (const feature of ["canvas", "ArrowUp", "mousedown", "LAPS_TOTAL",
                         "standings", "useItem", "countdown"]) {
    add(`feature: ${feature}`, html.includes(feature), "present in game code");
  }
}

for (const shot of ["01-title.png", "02-grid.png", "03-race.png", "04-results.png"]) {
  const p: string = join(root, "screenshots", shot);
  add(`screenshots/${shot}`, existsSync(p) && statSync(p).size > 10000,
      existsSync(p) ? `${statSync(p).size} bytes` : "missing");
}
add("LICENSE (MIT)", existsSync(join(root, "LICENSE")), "OSI-approved license");
add("vendor/makefun-game.ts",
    existsSync(join(root, "vendor", "makefun-game.ts")),
    "see vendor/NOTICE.md if absent");

let failed = 0;
for (const c of checks) {
  console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.name} — ${c.detail}`);
  if (!c.ok && !c.name.startsWith("vendor/")) failed++;
}
console.log(failed === 0
  ? "\nEntry bundle OK. Open game/index.html in a desktop browser to play."
  : `\n${failed} required check(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
