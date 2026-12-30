import type { ReactNode } from "react";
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

/** Landing hero: copy on the start side, spinning coin on the end side (exact `.hero` layout). */
export function Hero({ badge, eyebrow, title, lead, primary, secondary, note, coin }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-hairline-2">
      {/* radial glow + dotted grid, as the original's .hero:before/.hero:after */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_30%_40%,color-mix(in_srgb,var(--color-brand)_18%,transparent),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(color-mix(in_srgb,var(--color-brand)_35%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="container-page relative grid items-center gap-10 py-14 min-[1081px]:grid-cols-[1fr_1fr] max-[1080px]:grid-cols-1">
        {/* in RTL the start column is on the right; the coin sits in the end column (left) like the original */}
        <div className="grid justify-items-start gap-5 text-start min-[1081px]:col-start-2 min-[1081px]:row-start-1">
          {badge && (
            <a href={badge.href} className="inline-flex items-center gap-2.5 rounded-full bg-surface/80 border border-hairline px-3 py-2 text-[.9rem] text-ink hover:border-muted">
              {badge.marks}
              <span>{badge.label}</span>
            </a>
          )}
          <p className="eyebrow m-0">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead max-w-[34rem]">{lead}</p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button href={primary.href} size="lg">{primary.label}</Button>
            <Button href={secondary.href} variant="ghost" size="lg" external={secondary.external}>{secondary.label}</Button>
          </div>
          {note && <p className="text-muted text-[.88rem] mt-2">{note}</p>}
        </div>
        {coin && (
          <div className="justify-self-center min-[1081px]:col-start-1 min-[1081px]:row-start-1 max-[1080px]:mt-4">
            <Coin {...coin} />
          </div>
        )}
      </div>
    </section>
  );
}

export interface TrustItem { icon: ReactNode; title: string; text?: string; badges?: string[] }

/** Four-cell trust strip under the hero (exact `.hm-trust`). */
export function TrustBar({ items }: { items: TrustItem[] }) {
  return (
    <section className="border-b border-hairline-2" aria-label="اعتماد">
      <div className="container-page grid grid-cols-2 gap-6 py-6 min-[861px]:grid-cols-4">
        {items.map((it) => (
          <Reveal key={it.title} className="flex items-start gap-3" delay={80}>
            <span className="grid place-items-center size-9 shrink-0 rounded-xl bg-brand-soft text-brand-ink">{it.icon}</span>
            <span className="grid gap-0.5 text-sm leading-snug">
              <b className="text-ink text-[1.02rem] font-display">{it.title}</b>
              {it.text && <span className="text-muted text-[.82rem]">{it.text}</span>}
              {it.badges && (
                <span className="flex flex-wrap gap-1.5 mt-1">
                  {it.badges.map((b) => <Tag key={b}>{b}</Tag>)}
                </span>
              )}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-hairline bg-surface px-2.5 py-[.22rem] text-[.74rem] font-bold text-muted">{children}</span>;
}
