import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin closes Fri 18 Dec at $44,820: $238.3M left spot ETFs Thu-Fri, forcing spot selling that now sets the marginal price.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
