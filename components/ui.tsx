import Link from "next/link";

export function Stars({ n }: { n: number }) {
  return (
    <span className="text-champagne tracking-tight" aria-label={`${n} stars`}>
      {"★".repeat(Math.round(n))}
      <span className="text-ivory-2">{"★".repeat(5 - Math.round(n))}</span>
    </span>
  );
}

export function Badge({ children, tone = "rose" }: { children: React.ReactNode; tone?: "rose" | "gold" | "green" }) {
  const map = {
    rose: "bg-blush/80 text-forest",
    gold: "bg-champagne/20 text-rose",
    green: "bg-forest text-ivory",
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] ${map[tone]}`}>
      {children}
    </span>
  );
}

export function CtaLink({
  href,
  children,
  variant = "gold",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline" | "ghost" | "wa";
  className?: string;
}) {
  const styles = {
    gold: "btn-gold",
    outline: "btn-outline",
    ghost: "bg-white/10 text-white border border-white/40",
    wa: "bg-[#25D366] text-white",
  };
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm tracking-wide transition hover:opacity-90 ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
