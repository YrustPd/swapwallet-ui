import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { Button } from "./Button";
import { Coin } from "./Coin";
import { Reveal } from "./Reveal";
import { McpMarks } from "./BrandMarks";

export interface HeroProps {
  badge?: { label: string; href: string; marks?: ReactNode };
  eyebrow: string;
  title: ReactNode;
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string; external?: boolean };
  note?: string;
  coin?: { src: string; srcHq?: string; src2?: string; src2Hq?: string; poster?: string };
}

/**
 * Landing hero — exact `.hero.hm-hero` layout. The section itself has NO background: two
 * absolutely-positioned layers carry the look — an "aurora" (two fixed-size radial gradients that
 * drift over 20 s) and a 26 px dot grid masked toward the start side. The coin is bottom-bleeding.
 * Mobile: single column, padding 40/48, gap 44, h1 clamp(2.15rem, 9vw, 2.9rem).
 */
export function Hero({ badge, eyebrow, title, lead, primary, secondary, note, coin }: HeroProps) {
  return (
    <section className="relative isolate overflow-clip">
      {/* aurora (hmAurora): brand glows behind the copy and the top-end corner */}
      <div aria-hidden className="pointer-events-none absolute -z-10 -inset-x-[15%] -top-[30%] -bottom-[10%] animate-[hmAurora_20s_ease-in-out_infinite_alternate] bg-[radial-gradient(36rem_24rem_at_28%_46%,color-mix(in_srgb,var(--color-brand)_22%,transparent),transparent_70%),radial-gradient(30rem_20rem_at_84%_12%,color-mix(in_srgb,var(--color-brand)_8%,transparent),transparent_70%)]" />
      {/* dot grid (hm-hero:after) */}
      <div aria-hidden className="pointer-events-none absolute -z-10 inset-0 bg-[radial-gradient(color-mix(in_srgb,var(--color-ink)_9%,transparent)_1px,transparent_1.4px)] [background-size:26px_26px] [mask-image:radial-gradient(60%_70%_at_30%,#000_10%,transparent_75%)]" />

      <div dir="rtl" className="container-page relative grid items-center pt-[clamp(2.75rem,6vw,4.75rem)] pb-[clamp(2.5rem,5vw,4rem)] min-[1081px]:grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)] min-[1081px]:gap-[clamp(2rem,5vw,4.5rem)] max-[1080px]:grid-cols-1 max-[1080px]:gap-[2.75rem] max-[1080px]:pt-10 max-[1080px]:pb-12">
        {/* copy — start column (right in RTL) */}
        <div className="flex flex-col items-start gap-[1.15rem] text-start min-[1081px]:col-start-1 min-[1081px]:row-start-1">
          {badge && (
            <a href={badge.href} className="group inline-flex items-center gap-[.6rem] rounded-[1.2rem_1.2rem_.3rem] bg-surface border border-hairline py-[.45rem] ps-[.75rem] pe-[.5rem] text-[.86rem] font-semibold text-text leading-normal mb-[.15rem] hover:border-muted transition-colors">
              {badge.marks ?? <McpMarks />}
              <span>{badge.label}</span>
              <ChevronLeft size={14} className="text-faint transition-transform group-hover:-translate-x-0.5 " />
            </a>
          )}
          <p className="eyebrow m-0">{eyebrow}</p>
          <h1 className="hero-h1">{title}</h1>
          <p className="text-muted font-medium leading-[1.95] max-w-[33rem] [font-size:clamp(1.08rem,2vw,1.28rem)]">{lead}</p>
          <div className="hero-actions flex flex-wrap gap-[.7rem] mt-[.4rem]">
            <Button href={primary.href} size="lg">{primary.label}</Button>
            <Button href={secondary.href} variant="ghost" size="lg" external={secondary.external}>{secondary.label}</Button>
          </div>
          {note && <p className="text-faint text-[.84rem] leading-[1.85] max-w-[30rem]">{note}</p>}
        </div>

        {/* coin — end column (left in RTL), bottom-aligned, bleeds past the padding */}
        {coin && (
          <div dir="ltr" className="relative grid justify-items-center self-end min-[1081px]:col-start-2 min-[1081px]:row-start-1 -mb-[clamp(2.5rem,5vw,4rem)] max-[1080px]:-mb-12 max-[1080px]:w-full animate-[stageIn_.9s_var(--ease-out)_0.15s_both]">
            <div aria-hidden className="pointer-events-none absolute -inset-x-[14%] -top-[6%] bottom-6 blur-[26px] bg-[radial-gradient(44%_40%_at_50%_46%,color-mix(in_srgb,var(--color-brand)_20%,transparent),transparent_72%)]" />
            <Coin {...coin} className="relative z-10" />
          </div>
        )}
      </div>
    </section>
  );
}

export interface TrustItem { icon: ReactNode; title: string; text?: string; badges?: string[] }

/** Trust strip — exact `.hm-trust`: 3 cells + a wider 4th (badges), icon tiles 2.4rem rounded, hairline borders. */
export function TrustBar({ items }: { items: TrustItem[] }) {
  return (
    <section className="border-y border-hairline" aria-label="اعتماد">
      <div className="container-page grid grid-cols-[repeat(3,minmax(0,1fr))_1.45fr] gap-[clamp(1rem,3vw,2rem)] py-[1.6rem] max-[1080px]:grid-cols-2 max-[560px]:gap-[1.1rem_.9rem] max-[560px]:py-[1.25rem]">
        {items.map((it, i) => {
          // original (≤560px): cells 1–2 stack (icon above text) in 2 columns; cells 3 and 4
          // (.hm-trust-cell:nth-child(3) and --wide) span the full row and stay horizontal
          const fullRow = i >= 2;
          return (
            <Reveal key={it.title} delay={60} className={`flex items-start gap-3 text-muted text-[.82rem] leading-[1.75] max-[560px]:gap-[.45rem] max-[560px]:text-[.78rem] ${fullRow ? "max-[560px]:col-span-2" : "max-[560px]:flex-col"}`}>
              <span className="grid place-items-center size-[2.4rem] shrink-0 rounded-[.8rem] bg-[color-mix(in_srgb,var(--color-brand)_14%,transparent)] text-brand-ink [&>svg]:size-[1.25rem] max-[560px]:size-[2.1rem]">{it.icon}</span>
              <span className="grid gap-[.1rem]">
                <b className="text-ink text-[1.02rem] font-display">{it.title}</b>
                {it.text && <span>{it.text}</span>}
                {it.badges && (
                  <span className="flex flex-wrap gap-x-[.35rem] gap-y-[.3rem] mt-[.25rem] rtl:flex-row-reverse">
                    {it.badges.map((b) => (
                      <span key={b} className="rounded-full border border-hairline px-[.55rem] py-[.05rem] text-[.74rem] font-bold text-text">{b}</span>
                    ))}
                  </span>
                )}
              </span>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export const HERO_CSS = `
.hero-h1{font-size:clamp(2.55rem,5.4vw,4rem)!important;line-height:1.14!important;letter-spacing:-.02em!important}
@media (max-width:760px){.hero-h1{font-size:clamp(2.15rem,9vw,2.9rem)!important}}
@media (max-width:560px){.hero-actions>a{flex:1 1 auto}}
@keyframes stageIn{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
@keyframes hmAurora{0%{transform:translate(0) scale(1)}to{transform:translate(-3%,2%) scale(1.06)}}
`;
