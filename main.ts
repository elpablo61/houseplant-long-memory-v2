import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You came home at six, set your keys down right beside me, and watered the basil; my soil has been dry since noon, but no rush on my account — the yellow leaf and I have each other.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
