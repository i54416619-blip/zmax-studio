"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useReservation } from "@/components/ReservationContext";
import { TASTING_COURSES } from "@/data/noir";

export default function TastingMenuPage() {
  const { openModal } = useReservation();
  const [showAllNotes, setShowAllNotes] = useState(false);
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>(
    {}
  );

  const toggleAllNotes = () => {
    const next = !showAllNotes;
    setShowAllNotes(next);
    const updated: Record<string, boolean> = {};
    for (const c of TASTING_COURSES) {
      updated[c.id] = next;
    }
    setExpandedCourses(updated);
  };

  const toggleCourseNote = (id: string) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      {/* HERO SECTION WITH OVERLAID HEADER */}
      <section className="relative w-full min-h-[680px] flex flex-col justify-between overflow-hidden bg-dark-surface-container-lowest border-b border-dark-outline-variant">
        <img
          src="/demos/the-flavour-house/images/hero-forest-floor.jpg"
          alt="The Forest Floor — cured venison, wild mushroom foam, juniper oil and edible moss on a dark ceramic plate"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-scrim/80 via-dark-scrim/20 to-dark-scrim/90 pointer-events-none" />

        <SiteHeader variant="overlaid" />

        {/* Hero Centerpiece Dish Title */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin pb-section pt-section text-center flex flex-col items-center gap-gutter-sm">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase text-balance">
            The Forest Floor
          </h1>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md text-pretty">
            Cured venison, wild mushroom foam, juniper oil and edible moss
          </p>
        </div>
      </section>

      {/* MAIN ARCHITECTURAL GRID */}
      <main id="tasting-menu" className="flex-1 w-full bg-dark-surface">
        <div className="max-w-[1280px] mx-auto border-x border-dark-outline-variant">
          {/* Section Header Band */}
          <div className="border-b border-dark-outline-variant py-gutter-xl px-gutter-lg md:px-page-margin text-center">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase text-balance">
              The Grand Tasting Menu
            </h2>
          </div>

          {/* Two-Column Tasting Menu & Wine Still Life */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Candlelit Wine Pairing Photography & Cellar Note */}
            <div
              id="wine-pairing"
              className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg bg-dark-surface-container-lowest"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="relative overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
                  <img
                    src="/demos/the-flavour-house/images/wine-pairing-candlelight.jpg"
                    alt="Candlelit Burgundy wine glass, vintage 2015 Gevrey-Chambertin bottle, and sourdough bread on dark wood"
                    className="w-full h-80 object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                  <span className="font-mono text-label-sm text-accent uppercase">
                    Cellar Pairing · Autumn / Winter
                  </span>
                  <span className="font-mono text-label-sm text-dark-on-surface-variant tabular-nums">
                    8 Courses · $295
                  </span>
                </div>
                <p
                  id="philosophy"
                  className="font-body text-body-sm text-dark-on-surface-variant text-pretty"
                >
                  Each progression is paired with rare Burgundy, Champagne, and
                  grower cuvées selected nightly by Head Sommelier Laurent
                  Vasseur.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => openModal("standard")}
                  className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-dark-primary text-dark-on-primary border border-dark-primary rounded-none uppercase transition-colors duration-state-change ease-state-change hover:bg-accent hover:text-dark-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <span className="font-label text-label-lg uppercase">
                    Reserve a Table
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleAllNotes}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-transparent text-dark-on-surface border border-dark-outline-variant rounded-none uppercase transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-accent"
                    aria-hidden="true"
                  >
                    wine_bar
                  </span>
                  <span className="font-label text-label-lg uppercase">
                    {showAllNotes ? "Hide Notes" : "Sommelier Notes"}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Numbered Tasting Courses */}
            <div className="lg:col-span-7 flex flex-col divide-y divide-dark-outline-variant bg-dark-surface">
              {TASTING_COURSES.map((course) => {
                const isNoteVisible = !!expandedCourses[course.id];
                return (
                  <article
                    key={course.id}
                    onClick={() => toggleCourseNote(course.id)}
                    className="p-gutter-lg md:p-gutter-xl flex items-start gap-gutter-lg transition-colors duration-state-change hover:bg-dark-surface-container-low cursor-pointer"
                  >
                    <span className="font-headline text-headline-md text-accent tabular-nums shrink-0">
                      {course.number}
                    </span>
                    <div className="flex-1 flex flex-col gap-gutter-xs">
                      <div className="flex items-baseline justify-between gap-gutter-md">
                        <h3 className="font-headline text-headline-sm text-dark-on-surface uppercase">
                          {course.title}
                        </h3>
                        {course.detailHref && (
                          <Link
                            href={course.detailHref}
                            onClick={(e) => e.stopPropagation()}
                            className="font-mono text-label-sm text-accent uppercase hover:text-dark-primary transition-colors duration-state-change shrink-0"
                          >
                            Inspect →
                          </Link>
                        )}
                      </div>
                      <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                        {course.description}
                      </p>
                      <p className="font-body text-body-sm text-dark-on-surface mt-gutter-xs">
                        <span className="text-dark-on-surface">
                          Wine pairing
                        </span>
                        <span className="italic text-dark-on-surface-variant ml-gutter-sm">
                          {course.winePairing}
                        </span>
                      </p>
                      {isNoteVisible && (
                        <p className="font-body text-body-sm text-accent pt-gutter-xs border-t border-dark-outline-variant mt-gutter-xs">
                          {course.sommelierNote}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <SiteFooter />
        </div>
      </main>
    </>
  );
}
