// One-Star Review, Written by the Cat.
// Writes the cat's one-star review of its owner's work-from-home setup
// to /output/entry.txt, where the judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star. His 'quick call' ran four hours, my keyboard throne became a spreadsheet, and the treat money funded a ring light.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
