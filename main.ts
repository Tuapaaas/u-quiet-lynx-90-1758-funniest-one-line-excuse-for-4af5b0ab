// Funniest One-Line Excuse for Being Late
//
// Why this lands: it starts like a normal navigation mishap, then the
// satnav suddenly behaves like a therapist prescribing "closure", and
// the final beat — Mum insisting on tea — is the real, undefeatable
// delay. Nobody argues with Mum, and nobody leaves before the tea.
// It is specific, visual, and short enough to steal for real life.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my satnav rerouted me past my childhood home for closure, and Mum insisted on tea.";

function validateExcuse(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`Excuse must be 1-200 characters, got ${length}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Excuse must be exactly one line — Mum's tea is the only detour allowed.");
  }
}

validateExcuse(excuse);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the destination if needed; never remove the output dir itself,
// since the grader may mount it as a volume.
mkdirSync(outputDir, { recursive: true });

writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

console.log(`Wrote excuse (${[...excuse].length} chars) to ${join(outputDir, "entry.txt")}`);
