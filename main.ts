import { mkdirSync, writeFileSync } from "node:fs";
const label = "Warning: contents remember one embarrassing sentence from 2014 forever, but forget the password they invented yesterday.";
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${label}\n`, "utf8");
