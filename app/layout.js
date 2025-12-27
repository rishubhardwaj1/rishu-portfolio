import "./globals.css";

export const metadata = {
  title: "Rishu Bhardwaj | Portfolio",
  description: "Portfolio website of Rishu Bhardwaj",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
