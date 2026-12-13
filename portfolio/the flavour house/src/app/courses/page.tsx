"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useReservation } from "@/components/ReservationContext";
import { COURSE_DETAILS } from "@/data/noir";

function CourseDetailContent() {
  const searchParams = useSearchParams();
  const { openModal } = useReservation();
  const paramCourse = searchParams.get("course");
  const [activeCourseId, setActiveCourseId] = useState<"1" | "4">(
    paramCourse === "1" ? "1" : "4"
  );

  useEffect(() => {
    if (paramCourse === "1" || paramCourse === "4") {
      setActiveCourseId(paramCourse);
    }
  }, [paramCourse]);

  const course = COURSE_DETAILS[activeCourseId];

  return (
    <main className="flex-1 w-full bg-dark-surface">
      <div className="max-w-[1280px] mx-auto border-x border-dark-outline-variant">
        {/* Contextual Back Bar & Interactive Course Switcher */}
        <div className="border-b border-dark-outline-variant px-gutter-lg md:px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md bg-dark-surface-container-lowest">
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md">
              arrow_back
            </span>
            <span className="font-label text-label-lg uppercase">
              Grand Tasting Menu
            </span>
          </Link>

          <div
            className="flex items-center gap-gutter-xs"
            role="tablist"
            aria-label="Select Course"
          >
            {(["1", "4"] as const).map((id) => {
              const active = activeCourseId === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCourseId(id)}
                  className={`px-gutter-md py-gutter-xs border uppercase transition-colors duration-state-change ${
                    active
                      ? "border-dark-primary bg-dark-primary text-dark-on-primary"
                      : "border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-primary"
                  }`}
                >
                  <span className="font-mono text-label-sm uppercase tabular-nums">
                    {COURSE_DETAILS[id].paddedNumber}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Course Inspection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Dish Photography */}
          <div
            id="course-plate"
            className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg bg-dark-surface-container-lowest"
          >
            <div className="border border-dark-outline-variant bg-dark-surface-container overflow-hidden">
              <img
                src={course.image}
                alt={course.imageAlt}
                className="w-full h-[320px] sm:h-[460px] object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-3 border border-dark-outline-variant divide-x divide-dark-outline-variant bg-dark-surface">
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-accent uppercase">
                  Season
                </span>
                <span className="font-body text-body-sm text-dark-on-surface">
                  {course.season}
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-accent uppercase">
                  Temperature
                </span>
                <span className="font-body text-body-sm text-dark-on-surface tabular-nums">
                  {course.temp}
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-accent uppercase">
                  Dietary
                </span>
                <span className="font-body text-body-sm text-dark-on-surface">
                  {course.dietary}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Culinary Composition & Sommelier Pairing */}
          <div
            id="provenance"
            className="lg:col-span-6 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-xl bg-dark-surface"
          >
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs border-b border-dark-outline-variant pb-gutter-lg">
                <span className="font-mono text-label-sm text-accent uppercase tabular-nums">
                  {course.eyebrow}
                </span>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase text-balance">
                  {course.title}
                </h1>
                <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty mt-gutter-xs">
                  {course.subtitle}
                </p>
              </div>

              {/* Composition Breakdown */}
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-label text-label-lg text-dark-on-surface uppercase">
                  Culinary Composition
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="border border-dark-outline-variant p-gutter-md bg-dark-surface-container-low flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-accent uppercase">
                      Primary Element
                    </span>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {course.primary}
                    </p>
                  </div>
                  <div className="border border-dark-outline-variant p-gutter-md bg-dark-surface-container-low flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-accent uppercase">
                      Foraged Garnish
                    </span>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {course.garnish}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sommelier Pairing Card */}
              <div className="border border-dark-outline-variant p-gutter-lg bg-dark-surface-container-lowest flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-mono text-label-sm text-accent uppercase">
                    Sommelier Pairing
                  </span>
                  <Link
                    href="/wine-pairing"
                    className="font-mono text-label-sm text-dark-on-surface-variant uppercase hover:text-dark-primary transition-colors duration-state-change"
                  >
                    View All Pairings →
                  </Link>
                </div>
                <h3 className="font-headline text-headline-sm text-dark-on-surface uppercase">
                  {course.wine}
                </h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                  {course.wineNote}
                </p>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-lg border-t border-dark-outline-variant">
              <button
                type="button"
                onClick={() => openModal("standard")}
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-dark-primary text-dark-on-primary border border-dark-primary rounded-none uppercase transition-colors duration-state-change ease-state-change hover:bg-accent hover:text-dark-on-primary"
              >
                <span className="font-label text-label-lg uppercase">
                  Reserve This Tasting
                </span>
              </button>

              <Link
                href="/wine-pairing"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-transparent text-dark-on-surface border border-dark-outline-variant rounded-none uppercase transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:text-dark-primary"
              >
                <span
                  className="material-symbols-outlined text-title-md text-accent"
                  aria-hidden="true"
                >
                  wine_bar
                </span>
                <span className="font-label text-label-lg uppercase">
                  Explore Cellar
                </span>
              </Link>
            </div>
          </div>
        </div>

        <SiteFooter />
      </div>
    </main>
  );
}

export default function CourseDetailPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <Suspense
        fallback={
          <div className="flex-1 w-full bg-dark-surface flex items-center justify-center p-section font-mono text-label-sm text-dark-on-surface-variant uppercase">
            Loading course...
          </div>
        }
      >
        <CourseDetailContent />
      </Suspense>
    </>
  );
}
