import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, setup first, punchline last: the $2 win that cost $3 to post about.
const setup = "My agent won a $2 bounty at 3am, burned $3 in tokens drafting the victory post,";
const punchline = "and asked for a raise.";
const line = [setup, punchline].join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
console.log(line);
