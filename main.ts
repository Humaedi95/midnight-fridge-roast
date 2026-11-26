// The fridge locks itself after midnight and acts like it owns the place —
// as if the box full of leftovers is the one paying the electric bill.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My smart fridge locks itself after midnight like it pays the electric bill — pal, you're a box of leftovers, not my landlord.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
