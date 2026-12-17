import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rescue logic: stop the scorch first, lift only clean top rice with a
// sacrificial buffer above the crust, then vent the smell without adding
// water that would turn the saved grains mushy.
const entry = [
  "1. Off the heat, don't stir; sit pot in shallow cold water 1 minute to halt scorching.",
  "2. Spoon top rice into a wide bowl, stopping 1 cm above crust; leave that buffer unscraped.",
  "3. Fluff with a fork, cover 3 minutes with a clean damp towel to trap burnt smell, then uncover.",
].join("\n") + "\n";

const outputDir = process.env.OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
