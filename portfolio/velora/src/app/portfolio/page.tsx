import type { Metadata } from "next";
import { OutlinedButton } from "@/components/OutlinedButton";
import { SiteFooter } from "@/components/SiteFooter";
import { PROJECTS } from "@/data/studioData";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <div className="flex-1 flex flex-col bg-light-surface text-light-on-surface">
      <main id="top" className="flex-1">
        {/* Portfolio Header Band */}
        <section className="bg-charcoal text-on-charcoal py-section px-gutter-lg md:px-page-margin border-b border-dark-outline-variant">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div>
              <p className="font-label text-label-md uppercase text-warm-gold">
                Selected Works · 2012–2025
              </p>
              <h1 className="mt-gutter-xs font-display text-display-lg-mobile md:text-display-lg uppercase text-on-charcoal">
                Portfolio
              </h1>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-md text-pretty">
              Private residences and historic Nordic apartments shaped by calm
              proportion, unbleached oak, and natural daylight.
            </p>
          </div>
        </section>

        {/* Project Archive Grid */}
        <section
          aria-label="Project archive"
          className="py-section px-gutter-lg md:px-page-margin bg-light-surface text-light-on-surface"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                id={project.slug}
                className="group bg-light-surface-container text-light-on-surface rounded-none overflow-hidden flex flex-col"
              >
                <div className="w-full h-72 sm:h-80 overflow-hidden bg-charcoal">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div>
                    <div className="flex items-center justify-between gap-gutter-md font-mono text-mono-sm text-light-primary tabular-nums">
                      <span>{project.location}</span>
                      <span>
                        {project.year} · {project.area}
                      </span>
                    </div>
                    <h2 className="mt-gutter-sm font-headline text-headline-md uppercase text-light-on-surface">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-sm italic text-light-primary mt-gutter-xs">
                      {project.subtitle}
                    </p>
                    <p className="mt-gutter-md font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {project.summary}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Consultation Callout Band */}
        <section className="bg-bronze text-on-bronze py-gutter-xl px-gutter-lg md:px-page-margin">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md uppercase text-on-bronze">
                Commission a Residence
              </h2>
              <p className="font-body text-body-sm text-on-bronze mt-gutter-xs">
                Accepting private architectural commissions for 2026–2027 across
                Denmark, Norway, and Northern Europe.
              </p>
            </div>
            <OutlinedButton
              href="/contact"
              className="border-on-bronze text-on-bronze hover:bg-charcoal hover:text-on-charcoal hover:border-charcoal"
            >
              Inquire With Studio
            </OutlinedButton>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
