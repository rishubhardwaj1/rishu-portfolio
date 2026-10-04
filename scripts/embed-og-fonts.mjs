/**
 * One-off generator: embeds the OG image TTF fonts as base64 so the
 * opengraph-image edge route needs no fs/network access.
 *
 * Run: node scripts/embed-og-fonts.mjs
 * (Regenerate only if fonts in src/assets/og-fonts/ change.)
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src/assets/og-fonts");

const fonts = [
  { exportName: "instrumentSerif400", file: "InstrumentSerif-Regular.ttf", weight: 400 },
  { exportName: "inter400", file: "Inter-400.ttf", weight: 400 },
  { exportName: "jetbrainsMono500", file: "JetBrainsMono-500.ttf", weight: 500 },
];

const header = `/**
 * GENERATED FILE — do not edit by hand.
 * Source TTFs live in src/assets/og-fonts/; regenerate with:
 *   node scripts/embed-og-fonts.mjs
 *
 * Base64-encoded fonts for the OG image (edge runtime has no fs access).
 */

export const ogFonts = {`;

const entries = fonts.map((f) => {
  const b64 = readFileSync(path.join(dir, f.file)).toString("base64");
  return `  ${f.exportName}: {\n    weight: ${f.weight},\n    data: "${b64}",\n  },`;
});

const out = `${header}\n${entries.join("\n")}\n};\n`;

writeFileSync(path.join(dir, "ogFonts.ts"), out);
console.log(`wrote src/assets/og-fonts/ogFonts.ts (${out.length} bytes)`);
