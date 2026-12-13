"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-30 bg-charcoal text-on-charcoal border-b border-dark-outline-variant">
      <div className="grid grid-cols-2 md:grid-cols-3 items-center px-gutter-lg md:px-page-margin py-gutter-md gap-gutter-md">
        <div className="hidden md:block" />

        <Link
          href="/"
          className="justify-self-start md:justify-self-center font-headline text-headline-md md:text-headline-lg uppercase text-on-charcoal whitespace-nowrap"
        >
          Aurora &amp; Oak
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden justify-self-end px-gutter-sm py-gutter-xs border border-dark-outline-variant text-on-charcoal font-label text-label-md uppercase rounded-none hover:border-warm-gold hover:text-warm-gold transition-colors duration-state-change ease-state-change"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex justify-self-end flex-wrap items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-body text-body-sm pb-gutter-xs transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? "text-warm-gold border-b border-warm-gold"
                    : "text-on-charcoal hover:text-warm-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-dark-outline-variant px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm bg-charcoal"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`font-body text-body-md py-gutter-xs transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? "text-warm-gold border-l-2 border-warm-gold pl-gutter-sm"
                    : "text-on-charcoal hover:text-warm-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
