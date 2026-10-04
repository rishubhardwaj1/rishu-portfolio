import type { Metadata, Viewport } from "next";
import "./globals.css";

import { fontClassNames } from "@/lib/fonts";
import { buildMetadata, personJsonLd } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f12" },
  ],
};

/**
 * No-flash theme bootstrap: runs before paint so a stored dark preference
 * never renders a white flash. Mirrors the logic in useTheme.
 */
const themeInitScript = `(function(){try{var k="portfolio-theme";var s=localStorage.getItem(k);var t=s==="dark"?"dark":"light";var c=document.documentElement.classList;c.toggle("dark",t==="dark");document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontClassNames} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-sm bg-accent px-4 py-2 text-sm text-accent-contrast focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>

        <Header />

        <main id="main-content">{children}</main>

        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
      </body>
    </html>
  );
}
