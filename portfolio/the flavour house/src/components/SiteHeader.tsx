"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReservation } from "./ReservationContext";

interface SiteHeaderProps {
  variant?: "overlaid" | "solid";
}

export function SiteHeader({ variant = "overlaid" }: SiteHeaderProps) {
  const pathname = usePathname();
  const { openDrawer, openModal } = useReservation();

  const navLinkClass = (active: boolean) =>
    `font-label text-label-lg uppercase pb-gutter-xs border-b transition-colors duration-state-change hover:text-dark-primary ${
      active
        ? "text-dark-on-surface border-accent"
        : "text-dark-on-surface-variant border-transparent"
    }`;

  const headerInner = (
    <div
      className={`w-full max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex items-start justify-between gap-gutter-lg ${
        variant === "overlaid"
          ? "relative z-10 pt-gutter-xl pb-gutter-md"
          : "py-gutter-xl"
      }`}
    >
      <Link
        href="/"
        className="flex flex-col group focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
      >
        <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase tracking-widest">
          NOIR
        </span>
        <span className="font-mono text-label-sm text-accent uppercase mt-gutter-xs">
          Michelin 2024
        </span>
      </Link>

      <nav
        aria-label="Primary Navigation"
        className="hidden lg:flex items-center gap-gutter-xl pt-gutter-sm"
      >
        <Link href="/" className={navLinkClass(pathname === "/")}>
          Tasting Menu
        </Link>
        <Link
          href="/wine-pairing"
          className={navLinkClass(pathname === "/wine-pairing")}
        >
          Wine Pairing
        </Link>
        <Link
          href={pathname === "/wine-pairing" ? "#cellar-philosophy" : "/#philosophy"}
          className={navLinkClass(false)}
        >
          About
        </Link>
        <Link href="/courses" className={navLinkClass(pathname === "/courses")}>
          Gallery
        </Link>
        <button
          type="button"
          onClick={() =>
            openModal(pathname === "/wine-pairing" ? "pairing" : "standard")
          }
          className={navLinkClass(false)}
        >
          Reservations
        </button>
        <a href="#contact" className={navLinkClass(false)}>
          Contact
        </a>
      </nav>

      <button
        type="button"
        onClick={openDrawer}
        aria-label="Open navigation menu"
        className={`lg:hidden inline-flex items-center justify-center w-10 h-10 text-dark-on-surface border border-dark-outline-variant rounded-none ${
          variant === "overlaid"
            ? "bg-dark-surface-container-low/80"
            : "bg-dark-surface-container-low"
        }`}
      >
        <span className="material-symbols-outlined text-title-md">menu</span>
      </button>
    </div>
  );

  if (variant === "solid") {
    return (
      <header className="w-full border-b border-dark-outline-variant bg-dark-surface-container-lowest">
        {headerInner}
      </header>
    );
  }

  return <header className="relative z-10 w-full">{headerInner}</header>;
}
