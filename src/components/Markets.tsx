import type { ReactNode } from "react";
import { ChevronDown, ChevronLeft, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "./Button";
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

/**
 * Live prices — exact `.land-markets`: header (eyebrow/h2/lead + ghost action) and three
 * mover cards. Each row is a 2-row grid (badge | name | price // badge | name | change).
 */
export function Markets({ eyebrow, title, lead, action, cards, foot }: MarketsProps) {
  return (
    <section className="py-14" aria-labelledby="markets-title">
      <div className="container-page">
        {/* .land-head.land-head--row */}
        <Reveal as="header" className="land-head-row">
          <div>
            <p className="eyebrow m-0 flex items-center gap-[.45rem]">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full rounded-full bg-up opacity-75 animate-ping" /><span className="relative inline-flex size-2 rounded-full bg-up" /></span>
              {eyebrow}
            </p>
            <h2 id="markets-title">{title}</h2>
            <p className="land-sub">{lead}</p>
          </div>
          {action && <Button href={action.href} variant="ghost" className="shrink-0">{action.label}<ChevronLeft size={16} className="rtl:rotate-180" /></Button>}
        </Reveal>

        <Reveal delay={100} className="movers">
          {cards.map((c) => {
            const Icon = CARD_ICON[c.icon];
            return (
              <section key={c.title} className="mover-card" aria-label={c.title}>
                <h2 className="mover-card-title">
                  <span className="mover-card-icon"><Icon size={16} /></span>
                  {c.title}
                </h2>
                <div className="mover-list">
                  {c.movers.map((m) => (
                    <a key={m.symbol} href={m.href ?? `/coins/${m.symbol}`} className="mover-row" style={m.color ? ({ "--coin": m.color } as React.CSSProperties) : undefined}>
                      <span className="mover-badge"><img src={m.icon} alt="" width={30} height={30} loading="lazy" /></span>
                      <span className="mover-name"><b>{m.name}</b><span>{m.symbol}</span></span>
                      <span className="mover-price"><bdi>{m.price}</bdi></span>
                      <span className="mover-change" data-dir={m.change > 0 ? "up" : m.change < 0 ? "down" : "flat"}><bdi>{m.change > 0 ? "+" : m.change < 0 ? "−" : ""}{Math.abs(m.change).toLocaleString("fa")}٪</bdi></span>
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
        </Reveal>
        {foot && <p className="land-markets-foot">{foot}</p>}
      </div>
    </section>
  );
}

export interface FaqItem { q: string; a: ReactNode }
export function Faq({ title, items, more }: { title: string; items: FaqItem[]; more?: ReactNode }) {
  return (
    <div className="land-sec land-faq">
      <div className="land-faq-inner">
        <section className="faq" aria-label={title}>
          <h2 className="faq-title">{title}</h2>
          <div className="faq-list">
            {items.map((it) => (
              <details key={it.q} name="faq" open={items.indexOf(it) === 0} className="faq-item">
                <summary className="faq-q">
                  <span className="faq-q-text">{it.q}</span>
                    {/* heroicons plus; rotates 45° to an × when open (exact .faq-toggle) */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true" className="faq-toggle"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                </summary>
                <div className="faq-a">{it.a}</div>
              </details>
            ))}
          </div>
          {more && <p className="land-faq-more">{more}</p>}
        </section>
      </div>
    </div>
  );
}

export const MARKETS_CSS = `
.land-head-row{display:flex;justify-content:space-between;align-items:flex-end;gap:1.5rem;margin-block-end:clamp(1.7rem,4vw,2.4rem)}
.land-head-row>div{display:grid;justify-items:start;gap:.55rem;max-inline-size:44rem}
.land-sub{color:var(--color-muted);max-inline-size:38rem;font-size:1.02rem;line-height:1.95;margin:0}
@media (max-width:760px){.land-head-row{flex-direction:column;align-items:flex-start;gap:1rem}}
.movers{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:clamp(1.75rem,4vw,2.75rem)}
@media (max-width:1080px){.movers{grid-template-columns:1fr}}
.mover-card{background:var(--color-surface);border:1px solid var(--color-hairline);border-radius:var(--radius-md);box-shadow:var(--shadow-sm);padding:1.1rem 1.15rem .6rem}
.mover-card-title{color:var(--color-ink);align-items:center;gap:.5rem;margin:0 0 .5rem;font-size:.95rem;font-weight:700;display:flex;font-family:var(--font-display);line-height:1.24}
.mover-card-icon{color:var(--color-brand-ink);place-items:center;display:grid}
.mover-list{display:flex;flex-direction:column}
.mover-list>.mover-row:first-child{border-block-start:0}
.mover-row{border-block-start:1px solid var(--color-hairline-2);display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"badge name price" "badge name change";align-items:center;column-gap:.7rem;padding:.55rem 0;transition:opacity .15s var(--ease-out)}
.mover-row:hover{opacity:.75}
.mover-badge{color:#fff;border-radius:50%;grid-area:badge;place-items:center;width:30px;height:30px;font-size:.6rem;font-weight:700;display:grid;overflow:hidden;background:transparent}
.mover-badge img{object-fit:cover;width:100%;height:100%}
.mover-name{display:flex;flex-direction:column;grid-area:name;min-width:0;line-height:1.3}
.mover-name b{color:var(--color-ink);white-space:nowrap;text-overflow:ellipsis;font-size:.92rem;font-weight:500;overflow:hidden}
.mover-name>span{color:var(--color-faint);font-size:.78rem}
.mover-price{text-align:end;color:var(--color-text);font-variant-numeric:tabular-nums;grid-area:price;font-size:.86rem}
.mover-price bdi{font-family:var(--font-price);font-weight:600}
.mover-change{text-align:end;font-variant-numeric:tabular-nums;grid-area:change;font-size:.8rem;font-weight:700}
.mover-change[data-dir=up]{color:var(--color-up)}.mover-change[data-dir=down]{color:var(--color-down)}.mover-change[data-dir=flat]{color:var(--color-faint)}
.land-markets-foot{color:var(--color-muted);margin-block-start:1.4rem;font-size:.94rem}
.land-markets-foot a{color:var(--color-brand-ink);font-weight:700}
/* faq — flat list, no separators; + rotates to × (exact .faq rules) */
.land-sec{padding-block:clamp(3.25rem,7vw,5.25rem)}
.land-faq{padding-block-end:clamp(4rem,8vw,6.5rem);--faq-duration:.18s}
.land-faq-inner{max-inline-size:var(--measure);margin-inline:auto;padding-inline:24px}
@media (max-width:860px){.land-faq-inner{padding-inline:16px}}
.faq-title{color:var(--color-ink);letter-spacing:0;margin:0 0 .5rem;font-size:clamp(1.55rem,2.4vw,2.25rem);line-height:1.25}
.faq-item{--post-ink:var(--color-ink);--post-text:var(--color-text);--post-muted:var(--color-muted)}
.faq-q{cursor:pointer;color:var(--color-text);justify-content:space-between;align-items:flex-start;gap:1rem;padding-block:1.15rem;font-size:1.0625rem;font-weight:700;line-height:1.55;list-style:none;transition:color .15s;display:flex;font-family:var(--font-sans)}
.faq-q::-webkit-details-marker{display:none}
.faq-q:hover{color:color-mix(in srgb,var(--color-brand) 68%,var(--color-ink))}
.faq-q-text{min-width:0}
.faq-toggle{width:20px;height:20px;color:var(--color-muted);transition:transform var(--faq-duration) var(--ease-out),color .15s ease;flex:none;margin-block-start:.25rem}
.faq-item[open]>.faq-q .faq-toggle{color:var(--color-ink);transform:rotate(45deg)}
.faq-item::details-content{transition:grid-template-rows var(--faq-duration) var(--ease-out),content-visibility var(--faq-duration) allow-discrete;grid-template-rows:0fr;display:grid;overflow:hidden}
.faq-item[open]::details-content{grid-template-rows:1fr}
.faq-a{contain:layout paint;min-block-size:0;color:var(--color-text);padding-block:0 1.5rem;font-size:1.0625rem;line-height:1.9;overflow:hidden}
.faq-a p{margin:0}
.land-faq-more{text-align:center;color:var(--color-muted);margin-block-start:1.5rem;font-size:.95rem}
.land-faq-more a{color:var(--color-brand-ink);font-weight:800}
`;
