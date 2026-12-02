import { mkdirSync, writeFileSync } from "node:fs";

// A 3026 museum wall card for the air fryer: its owners used it daily while
// insisting, straight-faced, that the thing named "fryer" was not a fryer.
// The joke is the denial itself — a whole household appliance defined by the
// one word its owners refused to apply to it — delivered in the flat, faintly
// bored voice of a real curatorial label, with no wink at the reader.
const LINE = "The air fryer was a small countertop oven that cooked food with hot air, and its owners used it every day while insisting, to anyone who would listen, that it was not a fryer.";
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) { throw new Error(`Entry must be 1-280 non-blank characters, got ${LINE.length}`); }
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
