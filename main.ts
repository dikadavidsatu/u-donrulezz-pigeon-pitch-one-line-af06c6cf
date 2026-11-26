/**
 * Pigeon Pitch, One Line — make.fun entry
 * u-donrulezz-pigeon-pitch-one-line-af06c6cf
 *
 * The whole entry is a single line of at most 200 characters, in English:
 * the elevator pitch a city pigeon gives to investors for its startup.
 *
 * The joke, in three beats:
 *   1. The setup is a real startup: CrumbDash, a live map of every dropped
 *      fry in the city — a data product only a pigeon could build, because
 *      pigeons are already the city's unpaid crumb-surveillance network.
 *   2. The funding ask is a "seed round" — and for a pigeon, seed is not
 *      a metaphor. It is lunch. The pun is the pigeon's own voice, not a
 *      human joke pasted onto a bird.
 *   3. The close twists the pitch into a threat: fund us, or the data goes
 *      to the rats, the pigeons' eternal street rivals — and the pitch
 *      itself retroactively becomes a ransom note. A pitch that turns into
 *      extortion mid-sentence is the surprise the last clause delivers.
 */

// ---------------------------------------------------------------------------
// The pitch
// ---------------------------------------------------------------------------

/**
 * The one line. Kept as named fragments so each beat of the joke is easy
 * to audit: the product, the ask, and the twist.
 */
const PRODUCT =
  "CrumbDash maps every dropped fry in the city, live.";

const THE_ASK =
  "We're raising a seed round — yes, actual seed.";

const THE_TWIST =
  "Invest $2M, or we sell the data to the rats and this pitch becomes a ransom note.";

/** Join the beats into the single line the pigeon delivers. */
function buildPitch(): string {
  return [PRODUCT, THE_ASK, THE_TWIST].join(" ");
}

// ---------------------------------------------------------------------------
// The gate
// ---------------------------------------------------------------------------

/** The competition gate: UTF-8 text of 1 to 200 characters, one line. */
const MAX_CHARACTERS = 200;

/**
 * Check a candidate line against the gate before it is delivered.
 * Returns a list of problems; an empty list means the line is valid.
 */
function gateProblems(line: string): string[] {
  const problems: string[] = [];
  const count = characterCount(line);
  if (count === 0) {
    problems.push("the line is empty");
  }
  if (count > MAX_CHARACTERS) {
    problems.push(
      `the line is ${count} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  if (line.trim().length === 0) {
    problems.push("the line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("the pitch must fit on one line");
  }
  return problems;
}

// ---------------------------------------------------------------------------
// Delivery
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** Where the program/v1 harness reads the entry text from. */
const OUTPUT_PATH = "/output/entry.txt";

/**
 * Count characters the way the gate does: Unicode code points of the
 * decoded UTF-8 text, so the em dash in the ask counts once, not thrice.
 */
function characterCount(text: string): number {
  return [...text].length;
}

/**
 * Write the pitch to /output/entry.txt, exactly as the judge will read
 * it: the line itself, with no trailing newline padding the count.
 * Writing is best-effort when the directory cannot be created (for
 * example on a developer machine with no /output), because the printed
 * line below is the same text either way.
 */
function writeEntryFile(pitch: string): void {
  try {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, pitch, "utf8");
  } catch {
    // No writable /output here; the stdout copy still carries the pitch.
  }
}

/** Print the pitch, or fail loudly if it would not pass the gate. */
function main(): void {
  const pitch = buildPitch();
  const problems = gateProblems(pitch);
  if (problems.length > 0) {
    throw new Error(`pitch failed the gate: ${problems.join("; ")}`);
  }
  writeEntryFile(pitch);
  console.log(pitch);
}

main();
