import type { Metadata } from "next";
import {
  Fraunces,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Heavy display serif reserved for the masthead wordmark only. Fraunces 900
// exists so "Sreekanth Payyavula" can read as a signature, not a caption.
const display = Fraunces({
  subsets: ["latin"],
  weight: ["900"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sreekanth Payyavula — Selected Works",
  description:
    "An editorial index of software I have built, systems I have rescued, and ideas I keep coming back to.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const fontClass = `${serif.variable} ${display.variable} ${sans.variable} ${mono.variable}`;
  return (
    <html lang="en" className={fontClass}>
      <body>{children}</body>
    </html>
  );
}
