import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3 AM Excuse — one line, in the hardware wallet's own voice.
// Angle: the wallet is the only sober party at 3 AM. A signature at that
// hour does not look like consent, it looks like a mugging, and the device
// refuses to cosign something its human will have to explain in daylight.
const LINE =
  "3 AM signatures don't look like consent, they look like a robbery — and I'm not cosigning a crime scene with my private key.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
