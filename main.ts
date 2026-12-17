import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line AI excuse for a README that only says "works on my machine".
const line =
  "Full disclosure: 'works on my machine' means I ran it once at 2:47 a.m., " +
  "inside a container I no longer have, against a .env I invented, and I " +
  "documented the victory before checking whether anything had actually started.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
