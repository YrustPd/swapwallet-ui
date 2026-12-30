import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { McpMarks } from "./BrandMarks";
import { Button } from "./Button";
import { Coin } from "./Coin";
import { Reveal } from "./Reveal";

export interface HeroProps {
  badge?: { label: string; href: string; marks?: ReactNode };
  eyebrow: string;
  title: ReactNode;
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string; external?: boolean };
  note?: string;
  coin?: { src: string; src2?: string; poster?: string };
}

/**
 * Landing hero — exact `.hero` layout:
 * two columns (copy 1.02fr | coin .98fr), coin is bottom-aligned and bleeds past the section's
 * bottom padding; h1 up to 4rem; lead 33rem wide; dotted grid + radial brand glow behind.
 */
export function Hero({ badge, eyebrow, title, lead, primary, secondary, note, coin }: HeroProps) {
  return (
    <section className="relative overflow-clip bg-bg">
      {/* dotted grid + radial glow (the original's .hm-hero background layers) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:radial-gradient(color-mix(in_srgb,var(--color-brand)_22%,transparent)_1px,transparent_1.4px)] [background-size:24px_24px] opacity-50 [mask-image:radial-gradient(70%_80%_at_50%_40%,black,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_28%_55%,color-mix(in_srgb,var(--color-brand)_16%,transparent),transparent_70%)]" />

      <div dir="rtl" className="container-page relative grid items-center gap-[clamp(2rem,5vw,4.5rem)] pt-[clamp(2.75rem,6vw,4.75rem)] pb-[clamp(2.5rem,5vw,4rem)] min-[1081px]:grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)] max-[1080px]:grid-cols-1">
        {/* copy — in RTL the start column is on the right */}
        <div className="flex flex-col items-start gap-[1.15rem] text-start min-[1081px]:col-start-1 min-[1081px]:row-start-1 [direction:inherit]">
          {badge && (
            <a href={badge.href} className="group inline-flex items-center gap-2.5 rounded-[1.2rem_1.2rem_.3rem] bg-surface border border-hairline py-[.45rem] ps-[.75rem] pe-2 text-[.86rem] font-semibold text-text leading-normal mb-[.15rem] hover:border-muted transition-colors">
              {badge.marks ?? <McpMarks />}
              <span>{badge.label}</span>
              <ChevronLeft size={14} className="text-faint rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 me-1.5" />
            </a>
          )}
          <p className="eyebrow m-0">{eyebrow}</p>
          <h1 className="text-[clamp(2.55rem,5.4vw,4rem)] leading-[1.14] tracking-[-.02em] max-w-[13ch]">{title}</h1>
          <p className="lead !max-w-[33rem] !text-[clamp(1.08rem,2vw,1.28rem)] !leading-[1.95]">{lead}</p>
          <div className="flex flex-wrap gap-2.5 mt-1">
            <Button href={primary.href} size="lg">{primary.label}</Button>
            <Button href={secondary.href} variant="ghost" size="lg" external={secondary.external}>{secondary.label}</Button>
          </div>
          {note && <p className="text-faint text-[.84rem] leading-[1.85] max-w-[30rem]">{note}</p>}
        </div>

        {/* coin — bottom-aligned, bleeds below the section padding like the original */}
        {coin && (
          <div className="relative grid justify-items-center self-end min-[1081px]:col-start-2 min-[1081px]:row-start-1 min-[1081px]:-mb-[clamp(2.5rem,5vw,4rem)] animate-[stageIn_.9s_var(--ease-out)_0.15s_both] [direction:ltr]">
            <div aria-hidden className="pointer-events-none absolute -inset-x-[14%] -top-[6%] bottom-6 h-auto rounded-full blur-[26px] bg-[radial-gradient(44%_40%_at_50%_46%,color-mix(in_srgb,var(--color-brand)_20%,transparent),transparent_72%)]" />
            <Coin {...coin} className="relative z-10" />
          </div>
        )}
      </div>
    </section>
  );
}

export interface TrustItem { icon: ReactNode; title: string; text?: string; badges?: string[] }

/** Trust strip — exact `.hm-trust`: 3 cells + a wider 4th (badges), icon tiles 2.4rem rounded. */
export function TrustBar({ items }: { items: TrustItem[] }) {
  return (
    <section className="border-y border-hairline" aria-label="اعتماد">
      <div className="container-page grid grid-cols-[repeat(3,minmax(0,1fr))_1.45fr] gap-[clamp(1rem,3vw,2rem)] py-[1.6rem] max-[860px]:grid-cols-2">
        {items.map((it) => (
          <Reveal key={it.title} delay={60} className="flex items-start gap-3 text-muted text-[.82rem] leading-[1.75]">
            <span className="grid place-items-center size-[2.4rem] shrink-0 rounded-[.8rem] bg-[color-mix(in_srgb,var(--color-brand)_14%,transparent)] text-brand-ink">{it.icon}</span>
            <span className="grid gap-1">
              <b className="text-ink text-[.95rem] font-display leading-tight">{it.title}</b>
              {it.text && <span>{it.text}</span>}
              {it.badges && (
                <span className="flex flex-wrap gap-1.5 mt-1 rtl:flex-row-reverse">
                  {it.badges.map((b) => (
                    <span key={b} className="rounded-full border border-hairline bg-surface px-2.5 py-[.22rem] text-[.74rem] font-bold text-muted">{b}</span>
                  ))}
                </span>
              )}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* keyframe used by the coin entrance */
export const STAGE_IN_CSS = `@keyframes stageIn{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}`;
