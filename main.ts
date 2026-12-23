// One Sentence: The Text Message You Wish You Had Sent
// One sentence only: the unsent text itself, no explanation.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "dad sorry I didn't come see you the last night, I sat in the garage on level 3 for an hour telling myself you were gonna be there in the morning";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-240 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 240) throw new Error(`gate: ${chars} chars, need 1-239`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // One sentence: no sentence-ending punctuation inside the message.
  if (/[.!?]/.test(text)) throw new Error("gate: must be one sentence, no terminator");
  // Concrete specifics the moment is built on.
  for (const term of ["dad sorry", "come see you the last night", "garage on level 3", "for an hour", "you were gonna be there in the morning"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
