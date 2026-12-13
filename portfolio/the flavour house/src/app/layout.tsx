import type { Metadata } from "next";
import "./globals.css";
import { ReservationProvider } from "@/components/ReservationContext";
import { ReservationModal } from "@/components/ReservationModal";
import { MobileDrawer } from "@/components/MobileDrawer";

export const metadata: Metadata = {
  title: "NOIR — Michelin 2024 Tasting Menu",
  description:
    "An editorial, nocturnal fine-dining experience in Paris. Explore the Grand Tasting Menu, sommelier wine pairings, and seasonal course provenance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair:ital,opsz,wght@0,5..1200,300..700;1,5..1200,300..700&family=Poppins:wght@300;400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary">
        <ReservationProvider>
          <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
            {children}
          </div>
          <ReservationModal />
          <MobileDrawer />
        </ReservationProvider>
      </body>
    </html>
  );
}
