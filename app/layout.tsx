import type { Metadata } from "next";
import { Analytics } from '@vercel/analytics/next';
import "maplibre-gl/dist/maplibre-gl.css";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = { title: "PYRO-SYNC", description: "Harmonized MODIS and VIIRS burning activity calendar" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
