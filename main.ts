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

function pickLine(prompt: string): string {
  const candidates: string[] = [
    "Your comb is the only thing on your head that still has a job, so let it work: part the two hairs you've got left into a comb-over that fools everyone but you.",
    "You're not buying a comb, you're buying the last thing left to style — your two remaining hairs deserve a part line that says you still care.",
    "This comb doesn't care that you're bald; it cares that your two hairs still need parting, and you're the only one who can do it right.",
    "Buy this comb and your comb-over finally gets the tool it deserves — the one that parts your two hairs like they matter.",
    "You've been styling with your fingers for years; this comb is the upgrade your two hairs have been waiting for.",
    "A comb for a bald man is like a knife for a chef who only cuts butter — but your two hairs still need a part, and this is the tool.",
    "Your barber charges twenty to part those two hairs; this comb does it for five and fits in your pocket.",
    "You don't need a comb for your head, you need one for your comb-over — and this is the only one that takes it seriously.",
    "This comb won't make hair grow, but it'll make your two hairs look like you planned this — which is more than you can say now.",
    "Bald men buy combs for the same reason chefs buy knives: the two hairs left are the only thing left to get right.",
  ];

  let seed = 0;
  for (let i = 0; i < prompt.length; i++) {
    seed = (seed * 31 + prompt.charCodeAt(i)) >>> 0;
  }
  return candidates[seed % candidates.length];
}

function main(): void {
  const prompt = readPrompt();
  const line = pickLine(prompt);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  fs.writeFileSync(path.join(outputDir, "output.txt"), line + "\n", "utf8");
}

main();
