export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-on-charcoal border-t border-dark-outline-variant py-gutter-xl px-gutter-lg md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <span className="font-headline text-headline-md uppercase text-on-charcoal">
          Aurora &amp; Oak
        </span>
        <div className="flex flex-wrap items-center gap-gutter-lg font-body text-body-sm text-dark-on-surface-variant">
          <span>Copenhagen · Bredgade 45</span>
          <span>Oslo · Bogstadveien 12</span>
          <a
            href="mailto:studio@auroraandoak.dk"
            className="hover:text-warm-gold transition-colors duration-state-change ease-state-change"
          >
            studio@auroraandoak.dk
          </a>
        </div>
      </div>
    </footer>
  );
}
