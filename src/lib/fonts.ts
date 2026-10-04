import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";

/**
 * Font definitions consumed by layout.tsx and mapped to CSS variables.
 * Display face (Instrument Serif) carries headlines; Inter carries body;
 * JetBrains Mono carries eyebrows/labels — the typographic contrast
 * that makes the page feel editorial rather than generic.
 */

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/** Concatenated class applied to <html> so Tailwind can resolve font vars. */
export const fontClassNames = [inter.variable, instrumentSerif.variable, jetbrainsMono.variable].join(" ");
