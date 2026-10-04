import { ImageResponse } from "next/og";
import { ogFonts } from "@/assets/og-fonts/ogFonts";

/**
 * Social preview image (1200×630) rendered at build time — no runtime cost.
 * Mirrors the site's design system: warm canvas, jade accent, Instrument
 * Serif display, Inter body, JetBrains Mono labels.
 *
 * Runs on the edge runtime (the Node entry of Next 14's bundled @vercel/og
 * breaks on Windows), so fonts are embedded as base64 instead of read via
 * fs — regenerate with `node scripts/embed-og-fonts.mjs` if the TTFs in
 * src/assets/og-fonts/ change.
 */

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Rishu Bhardwaj — Software Developer at GoTrust";

const CANVAS = "#faf9f6";
const INK = "#16181d";
const INK_SECONDARY = "#4b4f58";
const INK_MUTED = "#7c8089";
const ACCENT = "#0b6b57";
const LINE = "#e6e3da";

function toBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export default function OpengraphImage() {
  const fonts = [
    { name: "Instrument Serif", data: toBuffer(ogFonts.instrumentSerif400.data), weight: 400 as const },
    { name: "Inter", data: toBuffer(ogFonts.inter400.data), weight: 400 as const },
    { name: "JetBrains Mono", data: toBuffer(ogFonts.jetbrainsMono500.data), weight: 500 as const },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: CANVAS,
          padding: 72,
          fontFamily: "Inter",
        }}
      >
        {/* Eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              backgroundColor: ACCENT,
              borderRadius: 4,
            }}
          />
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontSize: 20,
              letterSpacing: 4,
              color: INK_SECONDARY,
            }}
          >
            SOFTWARE DEVELOPER · GOTRUST
          </span>
        </div>

        {/* Name + headline */}
        <div
          style={{ display: "flex", flexDirection: "column", gap: 28 }}
        >
          <span
            style={{
              fontFamily: "Instrument Serif",
              fontSize: 110,
              lineHeight: 1,
              letterSpacing: -2,
              color: INK,
            }}
          >
            Rishu Bhardwaj
          </span>
          <span
            style={{
              fontFamily: "Inter",
              fontWeight: 400,
              fontSize: 34,
              lineHeight: 1.4,
              color: INK_SECONDARY,
              maxWidth: 920,
            }}
          >
            I build reliable full-stack products with React, Next.js, and
            Node.js.
          </span>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ width: "100%", height: 1, backgroundColor: LINE }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "JetBrains Mono",
                fontSize: 22,
                color: ACCENT,
              }}
            >
              rishubhardwaj1.github.io
            </span>
            <span
              style={{
                fontFamily: "JetBrains Mono",
                fontSize: 22,
                color: INK_MUTED,
              }}
            >
              React · Next.js · Node.js · PostgreSQL
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
