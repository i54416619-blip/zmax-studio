import Link from "next/link";

interface OutlinedButtonProps {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
}

const baseClasses =
  "inline-block bg-transparent text-warm-gold font-label text-label-lg uppercase px-gutter-lg py-gutter-sm rounded-none border border-warm-gold hover:bg-bronze hover:text-on-bronze hover:border-bronze transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-gold";

export function OutlinedButton({
  children,
  href,
  type = "button",
  onClick,
  className = "",
}: OutlinedButtonProps) {
  const combined = `${baseClasses} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combined}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combined}>
      {children}
    </button>
  );
}
