// Dog voice: scared by its own fart, requesting a bravery certificate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "hi it's me. i barked at my own fart, scared myself, and now i need you to come home and tell me i'm brave";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
