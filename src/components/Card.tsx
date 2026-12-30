import type { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  className?: string;
  /** "lg" uses the 26px radius the original uses for feature cards */
  radius?: "md" | "lg";
  hover?: boolean;
  as?: "div" | "section" | "article";
}

/** Surface card — `.chapter` / `.story-card` / `.tg-frame` family from the original. */
export function Card({ children, className = "", radius = "lg", hover = false, as = "div" }: CardProps) {
  const Tag = as;
  return (
    <Tag
      className={`relative flex flex-col gap-2.5 bg-surface border border-hairline ${radius === "lg" ? "rounded-[26px]" : "rounded-2xl"} ${
        hover ? "transition-[translate,box-shadow,border-color] duration-250 hover:-translate-y-[3px] hover:shadow-[var(--shadow-md)] hover:border-[color-mix(in_srgb,var(--color-brand)_24%,var(--color-hairline))]" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Section header: eyebrow + title + lead, with optional action button on the right. */
export function SectionHeader({ eyebrow, title, lead, action, id, row = false }: { eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode; action?: ReactNode; id?: string; row?: boolean }) {
  return (
    <header data-reveal className={row ? "flex items-start justify-between gap-6 max-[760px]:flex-col max-[760px]:items-start" : "grid gap-3"}>
      <div className={row ? "min-w-0" : ""}>
        {eyebrow && <p className="eyebrow m-0 mb-2">{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
        {lead && <p className="lead mt-3">{lead}</p>}
      </div>
      {action}
    </header>
  );
}

/** Pill tag — `.prod-card-tag` / `.hm-trust-badges li` / `.tag--new` */
export function Tag({ children, tone = "neutral", className = "" }: { children: ReactNode; tone?: "neutral" | "brand" | "success" | "warn" | "up" | "down"; className?: string }) {
  const tones: Record<string, string> = {
    neutral: "bg-surface border border-hairline text-muted",
    brand: "text-brand-ink bg-brand-soft",
    success: "text-up bg-[color-mix(in_srgb,var(--color-up)_14%,var(--color-surface))]",
    warn: "text-warn bg-warn-bg border border-warn-hairline",
    up: "text-up bg-[color-mix(in_srgb,var(--color-up)_12%,transparent)]",
    down: "text-down bg-[color-mix(in_srgb,var(--color-down)_12%,transparent)]",
  };
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-[.22rem] text-[.74rem] font-bold whitespace-nowrap ${tones[tone]} ${className}`}>{children}</span>;
}

/** Price change chip — `.mover-change` / `.coin-change[data-dir]` */
export function Change({ value, dir, className = "" }: { value: ReactNode; dir: "up" | "down" | "flat"; className?: string }) {
  const color = dir === "up" ? "text-up" : dir === "down" ? "text-down" : "text-faint";
  return <span dir="ltr" className={`tabular inline-flex items-center gap-1 text-[.82rem] font-semibold ${color} ${className}`}>{value}</span>;
}
