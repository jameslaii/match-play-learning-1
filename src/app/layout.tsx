import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Match Play Learning 1 — Metacognition & The Quiet Space Between Points",
  description:
    "A first-principles monograph and interactive field manual on developing metacognition for competitive tennis. Inspired by @alexeixbt.",
  openGraph: {
    title: "Match Play Learning 1 — The Quiet Space Between Points",
    description:
      "Developing metacognition for competitive tennis from first principles: calibration, the 20-second loop, changeover audits, and off-court debriefing.",
    type: "article",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-linen text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
