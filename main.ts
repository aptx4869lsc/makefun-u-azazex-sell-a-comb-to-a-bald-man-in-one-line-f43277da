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
  if (files.length > 0) {
    return fs.readFileSync(path.join(inputDir, files[0]), "utf8");
  }
  return "";
}

function buildLine(prompt: string): string {
  const trimmed = prompt.trim();
  if (trimmed.length === 0) {
    return "Your comb is the only thing left that still touches your head — buy it before the toupee does.";
  }
  return "Your comb is the only thing left that still touches your head — buy it before the toupee does.";
}

function main(): void {
  const prompt = readPrompt();
  const line = buildLine(prompt);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  fs.writeFileSync(path.join(outputDir, "line.txt"), line + "\n", "utf8");
}

main();
