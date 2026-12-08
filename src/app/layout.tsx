/**
 * Root layout for the App Router.
 * Loads the Archivo (headings) and Inter (body text) fonts as CSS variables,
 * sets the page metadata and imports the global stylesheet.
 */

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Go Better Sports — Event Portfolio",
  description:
    "Go Better Sports plans, runs and wraps up sporting events in the Philippines, from trail runs to pickleball tournaments.",
};

/**
 * Wraps every page in the <html> and <body> elements and applies the font variables.
 * @param children - The page being rendered.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body className="relative">{children}</body>
    </html>
  );
}
