import { mkdirSync, writeFileSync } from "node:fs";

// One short funny excuse, written as the whole entry.
const entry =
  "Sorry I'm late — my GPS rerouted through my past mistakes, and traffic there was terrible.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
