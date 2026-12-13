"use client";

import React, { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useReservation } from "@/components/ReservationContext";
import { PAIRING_POURS } from "@/data/noir";

export default function WinePairingPage() {
  const { openModal } = useReservation();
  const [tier, setTier] = useState<"classic" | "rare">("classic");
  const isRare = tier === "rare";

  return (
    <>
      {/* HERO SECTION WITH OVERLAID HEADER */}
      <section className="relative w-full min-h-[540px] flex flex-col justify-between overflow-hidden bg-dark-surface-container-lowest border-b border-dark-outline-variant">
        <img
          src="/demos/the-flavour-house/images/sommelier-cellar-pour.jpg"
          alt="Sommelier pouring vintage Burgundy red wine by candlelight in the NOIR stone cellar"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-scrim/85 via-dark-scrim/30 to-dark-scrim/95 pointer-events-none" />

        <SiteHeader variant="overlaid" />

        {/* Hero Title */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin pb-section pt-section text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-mono text-label-sm text-accent uppercase">
            Laurent Vasseur · Head Sommelier
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase text-balance">
            The Sommelier&apos;s Cellar
          </h1>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md text-pretty">
            Fourteen hundred references curated across Champagne, Burgundy, and
            volcanic European estates
          </p>
        </div>
      </section>

      {/* MAIN ARCHITECTURAL GRID */}
      <main id="cellar-pairings" className="flex-1 w-full bg-dark-surface">
        <div className="max-w-[1280px] mx-auto border-x border-dark-outline-variant">
          {/* Section Header & Tier Selector */}
          <div className="border-b border-dark-outline-variant py-gutter-xl px-gutter-lg md:px-page-margin flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
            <div className="text-center md:text-left">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase text-balance">
                Autumn Pairing Flights
              </h2>
              <p className="font-body text-body-sm text-dark-on-surface-variant mt-gutter-xs">
                Select a cellar flight to inspect each course pour, vintage, and
                terroir note.
              </p>
            </div>

            <div className="flex items-center border border-dark-outline-variant bg-dark-surface-container-lowest">
              <button
                type="button"
                onClick={() => setTier("classic")}
                className={`px-gutter-lg py-gutter-sm uppercase transition-colors duration-state-change ${
                  !isRare
                    ? "bg-dark-primary text-dark-on-primary"
                    : "bg-transparent text-dark-on-surface-variant hover:text-dark-primary"
                }`}
              >
                <span className="font-label text-label-lg uppercase">
                  Grand Cru · $185
                </span>
              </button>
              <button
                type="button"
                onClick={() => setTier("rare")}
                className={`px-gutter-lg py-gutter-sm uppercase transition-colors duration-state-change ${
                  isRare
                    ? "bg-dark-primary text-dark-on-primary"
                    : "bg-transparent text-dark-on-surface-variant hover:text-dark-primary"
                }`}
              >
                <span className="font-label text-label-lg uppercase">
                  Rare Vintage · $340
                </span>
              </button>
            </div>
          </div>

          {/* Two-Column Cellar Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Cellar Philosophy & Candlelit Still Life */}
            <aside
              id="cellar-philosophy"
              className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg bg-dark-surface-container-lowest"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="border border-dark-outline-variant bg-dark-surface-container overflow-hidden">
                  <img
                    src="/demos/the-flavour-house/images/wine-pairing-candlelight.jpg"
                    alt="Candlelit Burgundy glass and 2015 Gevrey-Chambertin bottle"
                    className="w-full h-64 object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-sm">
                  <span className="font-mono text-label-sm text-accent uppercase">
                    Cellar Temperature
                  </span>
                  <span className="font-mono text-label-sm text-dark-on-surface tabular-nums">
                    12.5°C · 72% RH
                  </span>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                  Every bottle rests in our limestone vault beneath Rue
                  Saint-Honoré. Pours are decanted tableside or served via
                  Coravin to preserve delicate aromatics.
                </p>
                <div className="border border-dark-outline-variant p-gutter-md bg-dark-surface-container-low flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm text-accent uppercase">
                    Non-Alcoholic Botanical Flight
                  </span>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    House-fermented verjus, smoked oolong infusions, and wild
                    pine distillates · $110
                  </p>
                </div>
              </div>

              <div className="pt-gutter-md border-t border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => openModal("pairing")}
                  className="w-full inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-dark-primary text-dark-on-primary border border-dark-primary rounded-none uppercase transition-colors duration-state-change ease-state-change hover:bg-accent hover:text-dark-on-primary"
                >
                  <span className="font-label text-label-lg uppercase">
                    Reserve With Pairing
                  </span>
                </button>
              </div>
            </aside>

            {/* Right Column: Course-by-Course Pairing Ledger */}
            <div className="lg:col-span-8 flex flex-col divide-y divide-dark-outline-variant bg-dark-surface">
              {PAIRING_POURS.map((pour) => (
                <article
                  key={pour.id}
                  className="p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-start"
                >
                  <div className="md:col-span-4 flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-accent uppercase tabular-nums">
                      {pour.pourLabel}
                    </span>
                    <h3 className="font-headline text-headline-sm text-dark-on-surface uppercase">
                      {isRare ? pour.rareTitle : pour.classicTitle}
                    </h3>
                    <span className="font-mono text-label-sm text-dark-on-surface-variant uppercase tabular-nums">
                      {isRare ? pour.rareMeta : pour.classicMeta}
                    </span>
                  </div>
                  <div className="md:col-span-8 flex flex-col gap-gutter-xs">
                    <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                      {isRare ? pour.rareNote : pour.classicNote}
                    </p>
                    <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
                      <span className="font-mono text-label-sm text-dark-outline uppercase">
                        {pour.origin}
                      </span>
                      <span className="font-mono text-label-sm text-dark-outline uppercase tabular-nums">
                        {pour.serving}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <SiteFooter />
        </div>
      </main>
    </>
  );
}
