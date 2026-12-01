import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bake this 1 kg high-protein pizza tonight: mix 300g strong flour, 50g vital wheat gluten, 210g warm water, yeast and salt; rest 45 minutes for a crust that stretches, blisters and chews. Spread 140g garlicky tomato sauce, scatter 180g low-moisture mozzarella, 90g cooked shredded chicken, peppers and red onion, then swirl on 40g Greek yogurt. It bakes down to about a kilo with roughly 150g protein—no sad diet pie, just bubbling cheese, bright sauce and juicy chicken. Hottest home oven on a hot tray, 12–14 minutes: pizza-night pleasure with gym math.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
