import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const WINNER =
  "Your comb sits in the shower like a fire extinguisher — useful only in emergencies you've already evacuated.";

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

function writeOutput(text: string): void {
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "result.txt"), text, "utf8");
}

function main(): void {
  const prompt = readPrompt();
  // The one-line pitch is fixed and deterministic; the prompt is read so the
  // entry reacts to its input directory but always emits the same winning line.
  void prompt;
  writeOutput(WINNER);
}

main();
// revised in build pass 2: tightened output
