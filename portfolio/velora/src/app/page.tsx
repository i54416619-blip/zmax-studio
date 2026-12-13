import Link from "next/link";
import { StatementPanel } from "@/components/StatementPanel";
import { PROJECTS } from "@/data/studioData";

export default function HomePage() {
  const oakdale = PROJECTS[0];
  const fjord = PROJECTS[1];
  const harbor = PROJECTS[2];
  const nordicVilla = PROJECTS[3];

  return (
    <main id="top" className="relative flex-1 flex flex-col justify-between overflow-hidden bg-charcoal">
      {/* Full-Bleed Background Interior Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="/demos/velora/images/our-work-1.jpg"
          alt="Scandinavian minimalist living room with limewash plaster fireplace, oak ceiling, and warm cove lighting"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-scrim/45 via-transparent to-dark-scrim/25" />
      </div>

      {/* Hero Title Centered Over Fireplace */}
      <section
        aria-labelledby="hero-heading"
        className="relative z-10 pt-section pb-gutter-xl px-gutter-lg text-center"
      >
        <h1
          id="hero-heading"
          className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-bronze text-balance"
        >
          Our Work
        </h1>
        <p className="mt-gutter-xs font-label text-label-lg uppercase text-on-bronze">
          Selected Projects | Est. 2012
        </p>
      </section>

      {/* Split Project Showcase Bands & Bottom-Right Editorial Panel */}
      <section
        aria-label="Selected projects showcase"
        className="relative z-10 mt-auto grid grid-cols-1 lg:grid-cols-12 items-end gap-y-gutter-lg pt-section lg:pt-0"
      >
        {/* Left Showcase Band */}
        <div className="lg:col-span-4 pb-0 lg:pb-section">
          <div className="relative bg-bronze text-on-bronze pl-gutter-lg lg:pl-0 pr-gutter-lg pb-gutter-md pt-gutter-sm">
            <div className="grid grid-cols-12 gap-gutter-md items-start -mt-gutter-lg lg:-mt-gutter-xl">
              {/* Far-left peeking project image (desktop architectural framing) */}
              <div className="hidden sm:block sm:col-span-2 overflow-hidden">
                <img
                  src="/demos/velora/images/our-work-2.jpg"
                  alt="Minimalist oak cabinetry and dining nook"
                  className="w-full h-40 object-cover"
                />
              </div>

              {/* Oakdale Residence Card */}
              <div className="col-span-12 sm:col-span-10">
                <Link
                  href={`/portfolio#${oakdale.slug}`}
                  className="group block rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-bronze"
                >
                  <div className="w-full h-44 sm:h-40 overflow-hidden bg-charcoal">
                    <img
                      src={oakdale.image}
                      alt={oakdale.alt}
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-gutter-md text-on-bronze">
                    <h2 className="font-title text-title-sm uppercase text-on-bronze">
                      {oakdale.title}
                    </h2>
                    <p className="font-body text-body-sm italic text-on-bronze mt-gutter-xs">
                      {oakdale.subtitle}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Center Open Architectural Focal Space (Fireplace & Lounge) */}
        <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

        {/* Right Showcase Band + Editorial Callout Panel */}
        <div className="lg:col-span-5 flex flex-col">
          {/* Right Bronze Band with Project Cards */}
          <div className="bg-bronze text-on-bronze pl-gutter-lg pr-gutter-lg lg:pr-0 pb-gutter-md pt-gutter-sm">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-start -mt-gutter-lg lg:-mt-gutter-xl">
              {/* Fjord House Card */}
              <div className="sm:col-span-5">
                <Link
                  href={`/portfolio#${fjord.slug}`}
                  className="group block rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-bronze"
                >
                  <div className="w-full h-44 sm:h-36 overflow-hidden bg-charcoal">
                    <img
                      src={fjord.image}
                      alt={fjord.alt}
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-gutter-md text-on-bronze">
                    <h2 className="font-title text-title-sm uppercase text-on-bronze">
                      {fjord.title}
                    </h2>
                    <p className="font-body text-body-sm italic text-on-bronze mt-gutter-xs">
                      {fjord.subtitle}
                    </p>
                  </div>
                </Link>
              </div>

              {/* Harbor View Card */}
              <div className="sm:col-span-5">
                <Link
                  href={`/portfolio#${harbor.slug}`}
                  className="group block rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-bronze"
                >
                  <div className="w-full h-44 sm:h-36 overflow-hidden bg-charcoal">
                    <img
                      src={harbor.image}
                      alt={harbor.alt}
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-gutter-md text-on-bronze">
                    <h2 className="font-title text-title-sm uppercase text-on-bronze">
                      {harbor.title}
                    </h2>
                    <p className="font-body text-body-sm italic text-on-bronze mt-gutter-xs">
                      {harbor.subtitle}
                    </p>
                  </div>
                </Link>
              </div>

              {/* The Nordic Villa (Right Edge Card) */}
              <div className="sm:col-span-2 overflow-hidden">
                <Link
                  href={`/portfolio#${nordicVilla.slug}`}
                  className="group block rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-bronze"
                >
                  <div className="w-full h-44 sm:h-36 overflow-hidden bg-charcoal">
                    <img
                      src={nordicVilla.image}
                      alt={nordicVilla.alt}
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-gutter-md text-on-bronze lg:whitespace-nowrap">
                    <h2 className="font-title text-title-sm uppercase text-on-bronze">
                      {nordicVilla.title}
                    </h2>
                    <p className="font-body text-body-sm italic text-on-bronze mt-gutter-xs">
                      {nordicVilla.subtitle}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom-Right Charcoal Studio Statement & CTA Panel */}
          <StatementPanel
            statement="Minimalist aesthetics, natural materials, and warm lighting defined by refined Scandinavian design."
            ctaLabel="Explore All Projects"
            ctaHref="/portfolio"
          />
        </div>
      </section>
    </main>
  );
}
