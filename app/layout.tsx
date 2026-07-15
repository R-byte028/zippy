import type { Metadata } from "next";
import { Anton, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Particles from "@/components/Particles";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "$ZIPPY - Coming to Robinhood",
  description:
    "$ZIPPY: the high-voltage memecoin landing on Robinhood. Fast moves, loud community.",
  openGraph: {
    title: "$ZIPPY - Coming to Robinhood",
    description: "$ZIPPY: the high-voltage memecoin landing on Robinhood.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "$ZIPPY - Coming to Robinhood",
    description: "$ZIPPY: the high-voltage memecoin landing on Robinhood.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${grotesk.variable} ${mono.variable}`}>
      <body className="font-body antialiased">
        <Particles />
        {children}
      </body>
    </html>
  );
}
