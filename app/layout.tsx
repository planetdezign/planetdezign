
import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://planetdezign.com"),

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

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180" },
    ],
  },

  openGraph: {
    title: "Planet Dezign | Retail & Experiential Design",
    description:
      "Explore Planet Dezign's retail spaces, displays, kiosks, signage and commercial design solutions.",
    url: "https://planetdezign.com",
    siteName: "Planet Dezign",
    locale: "en_IN",
    type: "website",
    images: ["/logo/planet-dezign.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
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
        <Footer />
      </body>
    </html>
  );
}
