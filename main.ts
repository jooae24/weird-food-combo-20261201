// weird-food-combo-20261201: validates the one-line defence of a strange food
// combo and writes it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision.
// Gate: 1-199 Unicode code points, one line, must argue the case, not just name it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 199;
const ENTRY =
  "Fries dipped in ice cream are not weird \u2014 hot salt plus cold cream is the oldest flavour deal in the book.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// The defence is one breath long: no doubled spaces, every word working.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
if (!/not weird|flavour|taste/i.test(ENTRY)) {
  throw new Error("entry should defend the combo, not just name it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
