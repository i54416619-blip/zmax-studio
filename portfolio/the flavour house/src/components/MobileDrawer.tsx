"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReservation } from "./ReservationContext";

export function MobileDrawer() {
  const { isDrawerOpen, closeDrawer, openModal } = useReservation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDrawerOpen) {
      if (!dialog.open && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isDrawerOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeDrawer();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={closeDrawer}
      onClick={handleBackdropClick}
      aria-labelledby="modal-drawer-01-title"
      className="bg-dark-surface-container-low text-dark-on-surface border-l border-dark-outline-variant rounded-none p-gutter-xl max-w-sm w-full ml-auto h-full max-h-none m-0 backdrop:bg-dark-scrim/80"
    >
      <header className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-md mb-gutter-lg">
        <h2
          id="modal-drawer-01-title"
          className="font-headline text-headline-sm text-dark-on-surface uppercase"
        >
          NOIR
        </h2>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Close dialog"
          className="text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </header>

      <nav className="flex flex-col gap-gutter-md">
        <Link
          href="/"
          onClick={closeDrawer}
          className={`font-label text-label-lg uppercase hover:text-dark-primary transition-colors duration-state-change ${
            pathname === "/" ? "text-accent" : "text-dark-on-surface"
          }`}
        >
          Tasting Menu
        </Link>
        <Link
          href="/wine-pairing"
          onClick={closeDrawer}
          className={`font-label text-label-lg uppercase hover:text-dark-primary transition-colors duration-state-change ${
            pathname === "/wine-pairing" ? "text-accent" : "text-dark-on-surface"
          }`}
        >
          Wine Pairing
        </Link>
        <Link
          href="/courses"
          onClick={closeDrawer}
          className={`font-label text-label-lg uppercase hover:text-dark-primary transition-colors duration-state-change ${
            pathname === "/courses" ? "text-accent" : "text-dark-on-surface"
          }`}
        >
          Course Detail
        </Link>
        <Link
          href="/#philosophy"
          onClick={closeDrawer}
          className="font-label text-label-lg text-dark-on-surface uppercase hover:text-dark-primary transition-colors duration-state-change"
        >
          About
        </Link>
        <button
          type="button"
          onClick={() =>
            openModal(pathname === "/wine-pairing" ? "pairing" : "standard")
          }
          className="text-left font-label text-label-lg text-accent uppercase hover:text-dark-primary transition-colors duration-state-change"
        >
          Reservations
        </button>
      </nav>
    </dialog>
  );
}
