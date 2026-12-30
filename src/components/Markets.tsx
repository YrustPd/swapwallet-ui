import type { ReactNode } from "react";
import { ChevronDown, ChevronLeft, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "./Button";
import { Change, Tag } from "./Card";
import { Reveal } from "./Reveal";

export interface Mover { symbol: string; name: string; icon: string; color?: string; price: ReactNode; change: number; href?: string }
export interface MarketsProps {
  eyebrow: string;
  title: string;
  lead: string;
  action?: { label: string; href: string };
  cards: { title: string; icon: "popular" | "up" | "down"; movers: Mover[] }[];
  foot?: ReactNode;
}

const CARD_ICON = { popular: ChevronDown, up: TrendingUp, down: TrendingDown };

/** Live-prices section: three mover cards (popular / top gainers / top losers) — exact `.land-markets`. */
export function Markets({ eyebrow, title, lead, action, cards, foot }: MarketsProps) {
  return (
    <section className="py-14" aria-labelledby="markets-title">
      <div className="container-page grid gap-6">
        <Reveal as="header" className="flex items-start justify-between gap-6 max-[760px]:flex-col max-[760px]:items-start">
          <div>
            <p className="eyebrow m-0 mb-2 flex items-center gap-2">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full rounded-full bg-up opacity-75 animate-ping" /><span className="relative inline-flex size-2 rounded-full bg-up" /></span>
              {eyebrow}
            </p>
            <h2 id="markets-title">{title}</h2>
            <p className="lead mt-3">{lead}</p>
          </div>
          {action && <Button href={action.href} variant="ghost" className="shrink-0">{action.label} <ChevronLeft size={16} className="rtl:rotate-180 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" /></Button>}
        </Reveal>

        <Reveal delay={100} className="grid gap-4 min-[1081px]:grid-cols-3 max-[1080px]:grid-cols-1">
          {cards.map((c) => {
            const Icon = CARD_ICON[c.icon];
            return (
              <section key={c.title} className="rounded-2xl border border-hairline bg-surface p-3" aria-label={c.title}>
                <h2 className="flex items-center gap-2 m-0 px-2 pt-1 pb-3 text-[.95rem] font-sans font-semibold text-ink">
                  <Icon size={16} className={c.icon === "up" ? "text-up" : c.icon === "down" ? "text-down" : "text-brand-ink"} />
                  {c.title}
                </h2>
                <div className="grid gap-0.5">
                  {c.movers.map((m) => (
                    <a key={m.symbol} href={m.href ?? `/coins/${m.symbol}`} className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-tint" style={m.color ? ({ "--coin": m.color } as React.CSSProperties) : undefined}>
                      <span className="grid place-items-center size-[26px] rounded-full overflow-hidden bg-[var(--coin,#27272a)] shrink-0"><img src={m.icon} alt="" width={26} height={26} loading="lazy" /></span>
                      <span className="flex flex-col leading-tight min-w-0"><b className="text-ink text-[.95rem] font-medium truncate">{m.name}</b><span className="text-faint text-[.78rem]">{m.symbol}</span></span>
                      <span className="ms-auto flex flex-col items-end leading-tight"><span className="tabular text-ink text-[.9rem] font-semibold">{m.price}</span><Change dir={m.change > 0 ? "up" : m.change < 0 ? "down" : "flat"} value={`${m.change > 0 ? "+" : m.change < 0 ? "−" : ""}${Math.abs(m.change).toLocaleString("fa")}٪`} /></span>
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
        </Reveal>
        {foot && <p className="text-muted text-center text-[.94rem] m-0 mt-4">{foot}</p>}
      </div>
    </section>
  );
}

export interface FaqItem { q: string; a: ReactNode }
/** Accordion — exact `.faq` (<details name> with rotating chevron). */
export function Faq({ title, items, more }: { title: string; items: FaqItem[]; more?: ReactNode }) {
  return (
    <div className="py-16 border-t border-hairline-2">
      <div className="container-page max-w-[var(--measure)]">
        <section className="faq" aria-label={title}>
          <h2 className="text-center font-display text-[clamp(1.35rem,3vw,1.9rem)] font-extrabold m-0 mb-4">{title}</h2>
          <div className="grid gap-2">
            {items.map((it, i) => (
              <details key={it.q} name="faq" open={i === 0} className="group rounded-2xl border border-hairline bg-surface open:border-[color-mix(in_srgb,var(--color-brand)_25%,var(--color-hairline))]">
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-display font-bold text-ink [&::-webkit-details-marker]:hidden">
                  <span>{it.q}</span>
                  <ChevronDown size={18} className="text-muted transition-transform duration-250 group-open:rotate-180 shrink-0" />
                </summary>
                <div className="px-5 pb-5 text-text text-[.95rem] leading-[1.85]">{it.a}</div>
              </details>
            ))}
          </div>
          {more && <p className="text-center text-muted mt-6 text-[.95rem] m-0 mt-6!">{more}</p>}
        </section>
      </div>
    </div>
  );
}

export { Tag };
