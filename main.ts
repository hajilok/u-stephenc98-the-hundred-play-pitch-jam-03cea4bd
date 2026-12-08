import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH_LINES: readonly string[] = [
  "Precedent",
  "A 6x6 night-smuggling game where every legal loophole you cite becomes binding city law for you and the guards alike.",
  "Cornered mid-delivery under a streetlamp, you cite a bylaw banning open flames past midnight; the guard must snuff his lantern so you slip past in the dark, while your pocket lamp dies and hides the tripwires ahead.",
  "Each night deals a new harbor, patrol routes, two starting laws, and a five-motion docket from twenty-four rulings; because cited laws stack until dawn, every run draws you back for nastier combos like 'doors auto-lock' plus 'no keys past curfew' trapping guards in their watchhouse.",
];

function buildPitch(lines: readonly string[]): string {
  if (lines.length !== 4 || lines.some((line) => line.trim().length === 0)) {
    throw new Error(`Expected exactly 4 non-empty lines, got ${lines.length}`);
  }
  const hookSentences = (lines[1].match(/[.!?]/g) ?? []).length;
  if (hookSentences !== 1) {
    throw new Error(`Expected a single-sentence hook, found ${hookSentences}`);
  }
  const text = lines.join("\n");
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  const words = text.trim().split(/\s+/).length;
  if (chars < 1 || chars > 800 || bytes > 800) {
    throw new Error(`Pitch size (${chars} chars, ${bytes} bytes) outside 1..800`);
  }
  if (words > 120) {
    throw new Error(`Pitch word count ${words} exceeds 120`);
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const pitch = buildPitch(PITCH_LINES);
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
