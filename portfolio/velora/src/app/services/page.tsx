import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { StatementPanel } from "@/components/StatementPanel";
import {
  COMMISSION_TIERS,
  DISCIPLINES,
  PROCESS_STEPS,
} from "@/data/studioData";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <div className="flex-1 flex flex-col bg-light-surface text-light-on-surface">
      <main id="top" className="flex-1">
        {/* Services Hero */}
        <section
          aria-labelledby="services-hero-heading"
          className="relative min-h-[520px] md:min-h-[600px] flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="/demos/velora/images/services-1.jpg"
              alt="Scandinavian kitchen and living space with custom pale oak joinery and travertine island"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-scrim/70 via-dark-scrim/35 to-dark-scrim/45" />
          </div>

          <div className="relative z-10 pt-section pb-gutter-xl px-gutter-lg text-center">
            <h1
              id="services-hero-heading"
              className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-bronze text-balance"
            >
              Services
            </h1>
            <p className="mt-gutter-xs font-label text-label-lg uppercase text-on-bronze">
              Architecture, Millwork &amp; Curation
            </p>
          </div>

          <div className="relative z-10 mt-auto grid grid-cols-1 lg:grid-cols-12 items-end">
            <div className="hidden lg:block lg:col-span-7" aria-hidden="true" />
            <div className="lg:col-span-5">
              <StatementPanel
                statement="Comprehensive architectural and interior direction—guiding private residences and boutique spaces from spatial concept to final joinery."
                ctaLabel="Request a Proposal"
                ctaHref="/contact"
              />
            </div>
          </div>
        </section>

        {/* Core Disciplines */}
        <section
          aria-labelledby="disciplines-heading"
          className="bg-light-surface text-light-on-surface py-section px-gutter-lg md:px-page-margin"
        >
          <div className="max-w-6xl mx-auto flex flex-col gap-section">
            <div>
              <h2
                id="disciplines-heading"
                className="font-headline text-headline-lg uppercase text-light-on-surface"
              >
                Core Disciplines
              </h2>
              <p className="font-label text-label-md uppercase text-light-on-surface-variant mt-gutter-xs">
                End-to-End Studio Practice
              </p>
            </div>

            {DISCIPLINES.map((discipline, index) => (
              <div
                key={discipline.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
              >
                <div
                  className={`lg:col-span-6 overflow-hidden bg-charcoal ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={discipline.image}
                    alt={discipline.alt}
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                </div>
                <div
                  className={`lg:col-span-6 flex flex-col gap-gutter-md ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <h3 className="font-headline text-headline-md uppercase text-light-on-surface">
                    {discipline.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                    {discipline.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant font-body text-body-sm text-light-on-surface">
                    {discipline.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Four-Phase Studio Process Band */}
        <section
          aria-label="Design process"
          className="bg-bronze text-on-bronze py-gutter-xl px-gutter-lg md:px-page-margin"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            {PROCESS_STEPS.map((step) => (
              <div key={step.title}>
                <h3 className="font-title text-title-sm uppercase text-on-bronze">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-on-bronze mt-gutter-xs text-pretty">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Commission Engagement Tiers */}
        <section
          aria-labelledby="engagements-heading"
          className="bg-light-surface-container text-light-on-surface py-section px-gutter-lg md:px-page-margin"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-gutter-xl">
              <h2
                id="engagements-heading"
                className="font-headline text-headline-lg uppercase text-light-on-surface"
              >
                Commission Formats
              </h2>
              <p className="font-label text-label-md uppercase text-light-on-surface-variant mt-gutter-xs">
                Tailored Engagement Scopes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
              {COMMISSION_TIERS.map((tier) => (
                <article
                  key={tier.title}
                  className="bg-light-surface text-light-on-surface p-gutter-xl rounded-none flex flex-col justify-between gap-gutter-lg h-full"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <p className="font-mono text-mono-sm text-light-primary tabular-nums">
                      {tier.duration}
                    </p>
                    <h3 className="font-title text-title-md uppercase text-light-on-surface">
                      {tier.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {tier.description}
                    </p>
                  </div>
                  <div className="pt-gutter-md border-t border-light-outline-variant">
                    <span className="font-label text-label-md uppercase text-light-primary">
                      {tier.scope}
                    </span>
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
