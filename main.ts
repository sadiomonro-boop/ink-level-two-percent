import { mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback, exactly 59 characters, written with no
// trailing newline so the gate counts 59 characters, not 60.
const line = "Ink level: 2%. Patience level: also 2%. One of us is lying.";

mkdirSync("/output", { recursive: true });

// writeFileSync with a plain string writes the bytes exactly as given:
// no newline is appended, so entry.txt holds precisely the 59-char line.
writeFileSync("/output/entry.txt", line, "utf8");
