"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useReservation } from "./ReservationContext";

export function SiteFooter() {
  const pathname = usePathname();
  const { openModal } = useReservation();

  return (
    <footer
      id="contact"
      className="border-t border-dark-outline-variant px-gutter-lg md:px-page-margin py-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-md bg-dark-surface-container-lowest"
    >
      <div className="flex items-center gap-gutter-lg">
        <span className="font-headline text-headline-sm text-dark-on-surface uppercase tracking-widest">
          NOIR
        </span>
        <span className="font-mono text-label-sm text-dark-on-surface-variant uppercase">
          14 Rue Saint-Honoré · Paris
        </span>
      </div>
      <div className="flex items-center gap-gutter-xl">
        <span className="font-mono text-label-sm text-dark-on-surface-variant uppercase tabular-nums">
          Wed – Sun · 18:00 – 22:30
        </span>
        <button
          type="button"
          onClick={() =>
            openModal(pathname === "/wine-pairing" ? "pairing" : "standard")
          }
          className="font-label text-label-lg text-accent uppercase hover:text-dark-primary transition-colors duration-state-change"
        >
          Book Table
        </button>
      </div>
    </footer>
  );
}
