import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import Navbar from "@/components/Navbar";

import "./globals.css";
import Footer from "@/components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Planet Dezign | Retail & Experiential Design",
    template: "%s | Planet Dezign",
  },

  description:
    "Planet Dezign creates retail spaces, displays, kiosks, commercial environments, signage and facade solutions.",

  keywords: [
    "Planet Dezign",
    "Retail Design",
    "Retail Interiors",
    "Retail Displays",
    "Kiosk Design",
    "Signage",
    "Facade Design",
    "Commercial Interior Design",
    "Mumbai Retail Design",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <Navbar />

        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}