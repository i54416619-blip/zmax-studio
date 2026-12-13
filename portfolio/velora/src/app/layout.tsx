import type { Metadata } from "next";
import { EB_Garamond, Lato, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-spline-sans-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aurora & Oak — Scandinavian Interior Architecture",
    template: "%s — Aurora & Oak",
  },
  description:
    "Scandinavian interior architecture and residential design studio shaping quiet, enduring residences rooted in Nordic craft, honest materials, and natural daylight.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${lato.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-charcoal text-on-charcoal font-body antialiased">
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
