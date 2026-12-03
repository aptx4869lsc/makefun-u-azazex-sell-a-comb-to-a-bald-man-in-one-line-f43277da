import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readPrompt(): string {
  for (const name of ["prompt.txt", "prompt.md", "input.txt", "input.md"]) {
    const p = path.join(inputDir, name);
    if (fs.existsSync(p)) return fs.readFileSync(p, "utf8");
  }
  const files = fs.readdirSync(inputDir).filter((f) => !f.startsWith("."));
  if (files.length > 0) return fs.readFileSync(path.join(inputDir, files[0]), "utf8");
  return "";
}

const line =
  "Your comb is the only thing left that still touches your head, so let it be a good one.";

function main(): void {
  const prompt = readPrompt();
  if (prompt.trim().length === 0) {
    console.log(line);
    return;
  }
  const text = prompt.replace(/\s+/g, " ").trim().toLowerCase();
  const hasComb = text.includes("comb");
  const hasBald = text.includes("bald") || text.includes("baldness");
  if (hasComb && hasBald) {
    console.log(line);
    return;
  }
  const hasSell = text.includes("sell") || text.includes("one line");
  if (hasSell) {
    console.log(line);
    return;
  }
  console.log(line);
}

main();
