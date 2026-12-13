import { OutlinedButton } from "./OutlinedButton";

interface StatementPanelProps {
  statement: string;
  ctaLabel: string;
  ctaHref: string;
}

export function StatementPanel({
  statement,
  ctaLabel,
  ctaHref,
}: StatementPanelProps) {
  return (
    <article className="bg-charcoal text-on-charcoal px-gutter-lg sm:px-gutter-xl py-gutter-lg rounded-none">
      <p className="font-body text-body-md text-on-charcoal text-pretty max-w-prose">
        {statement}
      </p>
      <footer className="mt-gutter-md">
        <OutlinedButton href={ctaHref}>{ctaLabel}</OutlinedButton>
      </footer>
    </article>
  );
}
