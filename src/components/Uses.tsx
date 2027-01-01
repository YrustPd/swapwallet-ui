import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "./Reveal";
import { ChevronLeft } from "lucide-react";

export interface UseStep {
  title: string;
  body: ReactNode;
  /** what the phone shows while this step is active */
  screen: ReactNode;
}

export interface UsesProps {
  eyebrow: string;
  title: string;
  lead: string;
  steps: UseStep[];
  countLabel?: (i: number, n: number) => string;
}

/**
 * "One balance, four uses" — exact `.hm-uses` layout:
 *  desktop: two columns; left = sticky phone stage, right = a tall step list where each step is
 *           34vh tall with a vertical hairline + numbered circle; the active step is driven by
 *           which step sits mid-viewport (IntersectionObserver, -46% rootMargin).
 *  mobile (≤760): phone on top (16.5rem), steps become a horizontal snap carousel of cards.
 */
export function Uses({ eyebrow, title, lead, steps, countLabel }: UsesProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // active step = the one crossing the middle band of the viewport (original logic)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const targets = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const mq = window.matchMedia("(max-width: 760px)");
    let io: IntersectionObserver | null = null;
    const setup = () => {
      io?.disconnect();
      io = new IntersectionObserver(
        (entries) => { for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step)); },
        mq.matches ? { root: el, rootMargin: "0px -45% 0px -45%" } : { rootMargin: "-46% 0px -46% 0px" }
      );
      for (const t of targets) io.observe(t);
    };
    setup();
    mq.addEventListener("change", setup);
    return () => { io?.disconnect(); mq.removeEventListener("change", setup); };
  }, []);

  const n = steps.length;
  return (
    <section className="land-sec hm-uses" aria-labelledby="uses-title">
      <div className="container-page">
        <Reveal as="header" className="land-head">
          <p className="eyebrow m-0">{eyebrow}</p>
          <h2 id="uses-title">{title}</h2>
          <p className="land-sub">{lead}</p>
        </Reveal>

        <div ref={root} className="hm-uw tgm-scope">
          {/* sticky phone stage */}
          <div className="hm-uw-stage">
            <figure className="phone hm-uw-phone">
              <img alt="" className="phone-bezel" src="/img/phone-bezel.png" width={944} height={1926} />
              <div className="phone-screen hm-uw-screen">
                <div className="hm-uw-app">
                  <div className="phone-top hm-uw-status" dir="ltr">
                    <span className="phone-time">9:41</span>
                    <span className="phone-status">
                      <span className="phone-signal"><i /><i /><i /><i /></span>
                      <span className="phone-batt"><i /></span>
                    </span>
                  </div>
                  <div className="hm-uw-view" key={active}>{steps[active]?.screen}</div>
                </div>
              </div>
            </figure>
            <p className="hm-uw-count" aria-hidden="true">
              {steps.map((_, i) => <i key={i} data-on={i === active || undefined} />)}
              <span>{countLabel ? countLabel(active + 1, n) : `${fa(active + 1)} از ${fa(n)}`}</span>
            </p>
          </div>

          {/* step list */}
          <ol className="hm-uw-steps">
            {steps.map((s, i) => (
              <li key={s.title} className="hm-uw-step" data-step={i} data-on={i === active || undefined} onClick={() => setActive(i)}>
                <span className="hm-uw-num" aria-hidden="true">{fa(i + 1)}</span>
                <h3><button type="button" aria-current={i === active ? "step" : undefined} onClick={(e) => { e.stopPropagation(); setActive(i); }}>{s.title}</button></h3>
                <div className="hm-uw-body">{s.body}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Step body link (`.chapter-link`) */
export function StepLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="chapter-link" href={href}>{children}<ChevronLeft size={16} className="rtl:rotate-180" /></a>;
}

const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const USES_CSS = `
.hm-uses .land-head{display:grid;justify-items:start;gap:.55rem;max-inline-size:44rem;margin-block-end:clamp(1.7rem,4vw,2.4rem)}
.hm-uw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);align-items:start;gap:clamp(2rem,6vw,6rem)}
.hm-uw-steps{grid-area:1/1;margin:0;padding:10vh 0 22vh;list-style:none}
.hm-uw-stage{grid-area:1/2;justify-items:center;gap:.9rem;display:grid;position:sticky;inset-block-start:max(calc(68px + 1rem),calc(34px + 50vh - 22.4rem))}
.phone{z-index:1;aspect-ratio:944/1926;filter:drop-shadow(0 18px 22px #0911283d) drop-shadow(0 52px 56px #09112838);inline-size:min(20.5rem,100%);margin:0;position:relative}
.phone-bezel{z-index:2;pointer-events:none;user-select:none;block-size:100%;inline-size:100%;position:absolute;inset:0}
.hm-uw-screen.phone-screen{background:var(--tgm-bg);display:flex;flex-direction:column}
.phone-screen{background:var(--surface);border-radius:15.4%/7.1%;flex-direction:column;gap:0;padding:0;position:absolute;inset-block:2.45%;inset-inline:5.4%;overflow:hidden;container-type:inline-size}
.hm-uw-app{min-block-size:0;color:var(--tgm-text);font-family:var(--font-sans);user-select:none;flex-direction:column;flex:1;font-size:3.59cqi;line-height:1.5;display:flex;position:relative;overflow:hidden}
.hm-uw-app:after{content:"";z-index:6;background:var(--tgm-text);opacity:.8;pointer-events:none;border-radius:999px;block-size:.3em;inline-size:34%;margin-inline:auto;position:absolute;inset-block-end:.5em;inset-inline:0}
.phone-top{block-size:7.7%;color:var(--ink);flex:none;justify-content:space-between;align-items:center;padding-inline:.5rem .3rem;font-size:.78rem;font-weight:700;display:flex}
.hm-uw-status{color:var(--tgm-text);font-family:var(--tgm-latin);padding-inline:9% 7%;font-size:3.7cqi;font-weight:600}
.hm-uw-status .phone-batt,.hm-uw-status .phone-signal i{color:var(--tgm-text)}
.phone-time{font-variant-numeric:tabular-nums}
.phone-status{align-items:center;gap:.42rem;display:inline-flex}
.phone-signal{align-items:flex-end;gap:2.5px;display:inline-flex}
.phone-signal i{background:var(--tgm-text);border-radius:1.5px;inline-size:3px}
.phone-signal i:first-child{block-size:4px}.phone-signal i:nth-child(2){block-size:6px}.phone-signal i:nth-child(3){block-size:8px}.phone-signal i:nth-child(4){block-size:10px}
.phone-batt{border:1px solid color-mix(in srgb,var(--tgm-text) 42%,transparent);border-radius:4px;block-size:.74rem;inline-size:1.4rem;position:relative}
.phone-batt:after{content:"";background:color-mix(in srgb,var(--tgm-text) 42%,transparent);border-radius:1px;inline-size:2px;position:absolute;inset-block:25%;inset-inline-end:-3.5px}
.phone-batt i{background:var(--tgm-text);border-radius:2px;inline-size:62%;position:absolute;inset-block:2px;inset-inline-start:2px}
.hm-uw-view{flex-direction:column;flex:1;min-block-size:0;padding:.4em .95em 1.75em;display:flex;animation:hmPush .34s var(--ease-out) both}
.hm-uw-count{color:var(--color-muted);align-items:center;gap:.35rem;font-size:.86rem;font-weight:700;display:flex;margin:0}
.hm-uw-count i{background:var(--color-hairline);block-size:.45rem;inline-size:.45rem;transition:inline-size .3s var(--ease-out),background .3s ease;border-radius:999px}
.hm-uw-count i[data-on]{background:var(--color-brand);inline-size:1.3rem}
.hm-uw-count span{margin-inline-start:.4rem}
.hm-uw-step{cursor:pointer;grid-template-columns:2.6rem minmax(0,1fr);align-content:center;gap:.45rem 1.1rem;min-block-size:34vh;padding-block:1.2rem;display:grid;position:relative}
.hm-uw-step:before{content:"";background:var(--color-hairline);inline-size:2px;position:absolute;inset-block:0;inset-inline-start:calc(1.3rem - 1px)}
.hm-uw-step:first-child:before{inset-block-start:50%}
.hm-uw-step:last-child:before{inset-block-end:50%}
.hm-uw-num{background:var(--color-bg);border:1.5px solid var(--color-hairline);block-size:2.6rem;inline-size:2.6rem;color:var(--color-muted);font-family:var(--font-display);border-radius:50%;grid-row:span 2;align-self:start;place-items:center;display:grid;font-size:1.15rem;font-weight:700;line-height:1}
.hm-uw-step h3{padding-block-start:.3rem;font-size:clamp(1.25rem,2.2vw,1.55rem);line-height:1.45;margin:0}
.hm-uw-step h3 button{all:unset;cursor:pointer;color:var(--color-muted);transition:color .25s}
.hm-uw-body{color:var(--color-muted);justify-items:start;gap:.6rem;font-size:1rem;line-height:1.95;transition:color .25s;display:grid}
.hm-uw-body p{margin:0}
.hm-uw-step[data-on] .hm-uw-num{background:var(--color-brand);border-color:var(--color-brand);color:#fff}
.hm-uw-step[data-on] h3 button{color:var(--color-ink)}
.hm-uw-step[data-on] .hm-uw-body{color:var(--color-text)}
.chapter-link{color:var(--color-brand-ink);align-items:center;gap:.3rem;margin-block-start:.2rem;font-size:.92rem;font-weight:700;display:inline-flex}
.chapter-link svg{block-size:1rem;inline-size:1rem;transition:translate .2s var(--ease-out)}
.chapter-link:hover svg{translate:-3px}
/* mini-app token palette (dark) */
.tgm-scope{--tgm-latin:ui-rounded,"SF Pro Rounded",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--tgm-bg:#08090d;--tgm-card:#171920;--tgm-fill:#72798e3d;--tgm-border:#292e3a;--tgm-border-2:#222530;--tgm-text:#d9dadb;--tgm-text-2:#989ba4;--tgm-text-3:#767b8a;--tgm-primary:#376fdc;--tgm-link:#4f8df9;--tgm-tint:#1b2333;--tgm-tint-2:#141a26;--tgm-up:#2ebd85;--tgm-down:#f6465d;--tgm-glass:#ffffff0d}
[data-theme=light] .tgm-scope{--tgm-bg:#fff;--tgm-card:#f3f5f9;--tgm-fill:#6a759417;--tgm-border:#d0d5e1;--tgm-border-2:#d9dde8;--tgm-text:#1f2430;--tgm-text-2:#5b6478;--tgm-text-3:#8a93a6;--tgm-primary:#2563eb;--tgm-link:#2563eb;--tgm-tint:#eaf1ff;--tgm-tint-2:#f3f7ff;--tgm-up:#16a34a;--tgm-down:#dc2626;--tgm-glass:#0000000a}
@keyframes hmPush{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
/* mobile (≤760): phone on top, steps = snap carousel */
@media (max-width:760px){
  .hm-uw{grid-template-columns:1fr;gap:1.1rem}
  .hm-uw-stage{grid-area:auto;position:static;gap:.6rem}
  .hm-uw-phone{inline-size:min(16.5rem,66vw)}
  .hm-uw-steps{grid-area:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;gap:.75rem;margin-inline:-16px;padding:.2rem 9vw .6rem;display:flex;overflow-x:auto}
  .hm-uw-steps::-webkit-scrollbar{display:none}
  .hm-uw-step{border:1px solid var(--color-hairline);border-radius:var(--radius-md);background:var(--color-surface);scroll-snap-align:center;flex:0 0 82vw;grid-template-columns:2.1rem minmax(0,1fr);align-content:start;gap:.5rem .7rem;min-block-size:0;padding:1rem 1rem 1.1rem}
  .hm-uw-step:before{display:none}
  .hm-uw-num{grid-row:auto;align-self:center;block-size:2.1rem;inline-size:2.1rem;font-size:.9rem}
  .hm-uw-step h3{align-self:center;padding-block-start:0;font-size:1.12rem}
  .hm-uw-body{grid-column:1/-1;font-size:.95rem}
  .hm-uw-step[data-on]{border-color:color-mix(in srgb,var(--color-brand) 55%,var(--color-hairline))}
}
`;
