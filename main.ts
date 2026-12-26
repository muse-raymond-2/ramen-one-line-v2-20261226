import { mkdirSync, writeFileSync } from "node:fs";

// One-line ramen recipe entry (195 characters).
const entry =
  "Whisk 1 tbsp miso, 1 tsp tahini and 1 tsp chili crisp into 500ml chicken stock, cook 90g ramen 2 minutes, add a jammy 6-minute egg, corn and scallions, and finish with lemon zest to lift the fat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
