import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One line, one pick: gold over Bitcoin a year out. The line concedes gold's
   own 32% drawdown from its $5,602 peak, then answers it with the day the
   two assets diverged — gold up 1.7% while Bitcoin fell 17% — and the
   one-year scoreboard: Bitcoin down 49%. A store of value is judged by
   what it holds on the worst day, not the best. */
const line =
  "Gold: down 32% from its $5,602 peak, yet up 1.7% the day Bitcoin fell 17% — the metal that holds beats the coin down 49% in a year.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const target = outDir ? join(outDir, "entry.txt") : "/output/entry.txt";

mkdirSync(join(target, ".."), { recursive: true });
writeFileSync(target, line, "utf8");
