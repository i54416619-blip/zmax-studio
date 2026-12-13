import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { StatementPanel } from "@/components/StatementPanel";
import {
  MATERIAL_DISCIPLINES,
  PRACTICE_METRICS,
  PRINCIPALS,
} from "@/data/studioData";

export const metadata: Metadata = {
  title: "Studio",
};

export default function StudioPage() {
  return (
    <div className="flex-1 flex flex-col bg-light-surface text-light-on-surface">
      <main id="top" className="flex-1">
        {/* Studio Hero */}
        <section
          aria-labelledby="about-hero-heading"
          className="relative min-h-[520px] md:min-h-[620px] flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="/demos/velora/images/about-us-1.jpg"
              alt="Aurora & Oak Copenhagen studio worktable with limewash plaster, linen, and oak material samples"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-scrim/70 via-dark-scrim/35 to-dark-scrim/45" />
          </div>

          <div className="relative z-10 pt-section pb-gutter-xl px-gutter-lg text-center">
            <h1
              id="about-hero-heading"
              className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-bronze text-balance"
            >
              Our Studio
            </h1>
            <p className="mt-gutter-xs font-label text-label-lg uppercase text-on-bronze">
              Copenhagen &amp; Oslo | Est. 2012
            </p>
          </div>

          <div className="relative z-10 mt-auto grid grid-cols-1 lg:grid-cols-12 items-end">
            <div className="hidden lg:block lg:col-span-7" aria-hidden="true" />
            <div className="lg:col-span-5">
              <StatementPanel
                statement="Founded in 2012, Aurora & Oak shapes quiet, enduring residences rooted in Nordic craft, honest materials, and natural daylight."
                ctaLabel="Schedule a Consultation"
                ctaHref="/contact"
              />
            </div>
          </div>
        </section>

        {/* Philosophy & Practice Metrics */}
        <section
          aria-labelledby="philosophy-heading"
          className="bg-light-surface text-light-on-surface py-section px-gutter-lg md:px-page-margin"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <h2
                id="philosophy-heading"
                className="font-headline text-headline-lg uppercase text-light-on-surface text-balance"
              >
                Architecture of Restraint
              </h2>
              <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                {PRACTICE_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-headline text-headline-md text-light-primary tabular-nums">
                      {metric.value}
                    </p>
                    <p className="font-label text-label-md uppercase text-light-on-surface-variant mt-gutter-xs">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                Every commission begins by studying how light moves across a room
                from dawn until dusk. Rather than filling space with ornament,
                our architects strip away visual noise so proportion, shadow,
                and tactile surface carry the room.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                Working closely with Danish cabinetmakers, stone quarries, and
                limewash artisans, we specify materials that patinate gracefully
                over decades—unbleached oak, hand-troweled mineral plaster,
                brushed bronze, and raw wool bouclé.
              </p>
            </div>
          </div>
        </section>

        {/* Material Disciplines Band */}
        <section
          aria-label="Material disciplines"
          className="bg-bronze text-on-bronze py-gutter-xl px-gutter-lg md:px-page-margin"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {MATERIAL_DISCIPLINES.map((item) => (
              <div key={item.title}>
                <h3 className="font-title text-title-sm uppercase text-on-bronze">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-on-bronze mt-gutter-xs text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Founding Principals */}
        <section
          aria-labelledby="leadership-heading"
          className="bg-light-surface-container text-light-on-surface py-section px-gutter-lg md:px-page-margin"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-gutter-xl">
              <h2
                id="leadership-heading"
                className="font-headline text-headline-lg uppercase text-light-on-surface"
              >
                Founding Principals
              </h2>
              <p className="font-label text-label-md uppercase text-light-on-surface-variant mt-gutter-xs">
                Design Leadership
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
              {PRINCIPALS.map((principal) => (
                <article
                  key={principal.name}
                  className="bg-light-surface text-light-on-surface rounded-none overflow-hidden flex flex-col h-full"
                >
                  <div className="w-full h-96 overflow-hidden bg-charcoal">
                    <img
                      src={principal.image}
                      alt={principal.alt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-title text-title-md uppercase text-light-on-surface">
                        {principal.name}
                      </h3>
                      <p className="font-body text-body-sm italic text-light-primary mt-gutter-xs">
                        {principal.role}
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {principal.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
