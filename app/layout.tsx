import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chana Chat — Fresh Desi Street Chaat, Made to Order",
  description:
    "Fresh chana chaat, papri chaat and desi street snacks made to order. Order on WhatsApp or visit us in Karachi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- this is the App Router root layout (applies site-wide), not a Pages Router page */}
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
