import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://rishubhardwaj1.github.io"),
  title: "Rishu Bhardwaj | Full-Stack Software Engineer",
  description: "Portfolio of Rishu Bhardwaj - A Full-Stack Software Engineer specializing in Java, Spring Boot, React, Next.js, and Node.js. Building reliable, scalable applications.",
  keywords: ["Rishu Bhardwaj", "Full-Stack Developer", "Software Engineer", "React", "Next.js", "Node.js", "Java", "Spring Boot", "Portfolio"],
  authors: [{ name: "Rishu Bhardwaj" }],
  creator: "Rishu Bhardwaj",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rishubhardwaj1.github.io/",
    title: "Rishu Bhardwaj | Full-Stack Software Engineer",
    description: "Portfolio of Rishu Bhardwaj - Building reliable, scalable full-stack applications.",
    siteName: "Rishu Bhardwaj Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rishu Bhardwaj Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishu Bhardwaj | Full-Stack Software Engineer",
    description: "Portfolio of Rishu Bhardwaj - Building reliable, scalable full-stack applications.",
    creator: "@rishu_bhardwaj1",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="theme-color" content="#00f5ff" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="antialiased">
        {children}
        {/* Cursor glow effect */}
        <div className="cursor-glow hide-mobile" id="cursorGlow" />
        {/* Scroll progress bar */}
        <div className="scroll-progress" id="scrollProgress" />
        {/* Back to top button */}
        <button
          className="back-to-top"
          id="backToTop"
          aria-label="Back to top"
        >
          ↑
        </button>
      </body>
    </html>
  );
}
