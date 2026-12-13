"use client";

import { FormEvent, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="flex-1 flex flex-col bg-light-surface text-light-on-surface">
      <main id="top" className="flex-1">
        {/* Contact Header */}
        <section className="bg-charcoal text-on-charcoal py-section px-gutter-lg md:px-page-margin border-b border-dark-outline-variant">
          <div className="max-w-6xl mx-auto">
            <p className="font-label text-label-md uppercase text-warm-gold">
              New Commissions &amp; Press
            </p>
            <h1 className="mt-gutter-xs font-display text-display-lg-mobile md:text-display-lg uppercase text-on-charcoal">
              Contact
            </h1>
          </div>
        </section>

        {/* Studio Addresses & Inquiry Form */}
        <section className="py-section px-gutter-lg md:px-page-margin">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-md uppercase text-light-on-surface">
                  Ateliers
                </h2>
                <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant text-pretty">
                  We welcome private residential inquiries, architectural
                  collaborations, and material consultations by appointment.
                </p>
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
                <div>
                  <h3 className="font-title text-title-sm uppercase text-light-on-surface">
                    Copenhagen
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Bredgade 45, 2. sal · 1260 København K
                  </p>
                  <p className="font-mono text-mono-sm text-light-primary mt-gutter-xs tabular-nums">
                    +45 33 14 28 90
                  </p>
                </div>

                <div>
                  <h3 className="font-title text-title-sm uppercase text-light-on-surface">
                    Oslo
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Bogstadveien 12 · 0355 Oslo
                  </p>
                  <p className="font-mono text-mono-sm text-light-primary mt-gutter-xs tabular-nums">
                    +47 22 46 19 30
                  </p>
                </div>

                <div>
                  <h3 className="font-title text-title-sm uppercase text-light-on-surface">
                    Direct Correspondence
                  </h3>
                  <a
                    href="mailto:studio@auroraandoak.dk"
                    className="inline-block font-body text-body-sm text-light-primary hover:underline mt-gutter-xs"
                  >
                    studio@auroraandoak.dk
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-light-surface-container p-gutter-lg sm:p-gutter-xl rounded-none">
              {submitted ? (
                <div className="py-gutter-xl flex flex-col gap-gutter-sm">
                  <p className="font-label text-label-md uppercase text-light-primary">
                    Inquiry Received
                  </p>
                  <h2 className="font-headline text-headline-md uppercase text-light-on-surface">
                    Thank You
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                    Our studio principals will review your project brief and
                    respond within two business days.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                        Name
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Astrid Lindqvist"
                        className="bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                      />
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                        Email
                      </span>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        className="bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                        Location
                      </span>
                      <input
                        type="text"
                        placeholder="Copenhagen / Oslo / Other"
                        className="bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                      />
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                        Commission Scope
                      </span>
                      <select
                        defaultValue="Full Architectural Commission"
                        className="bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                      >
                        <option>Full Architectural Commission</option>
                        <option>Interior Curation &amp; Millwork</option>
                        <option>Advisory &amp; Feasibility</option>
                      </select>
                    </label>
                  </div>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                      Project Brief
                    </span>
                    <textarea
                      rows={5}
                      required
                      placeholder="Share your property location, approximate area, and desired timeline..."
                      className="bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </label>

                  <div className="pt-gutter-sm">
                    <button
                      type="submit"
                      className="bg-bronze text-on-bronze font-label text-label-lg uppercase px-gutter-lg py-gutter-md rounded-none border border-bronze hover:bg-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
