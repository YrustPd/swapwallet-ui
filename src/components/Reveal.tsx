import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-reveal — exact behaviour of the original <Reveal/> + [data-reveal]:
 * elements below 92% of the viewport start at opacity 0 and get `.is-in` when they
 * intersect (rootMargin -9%, threshold .1); elements already in view never hide.
 * Respects prefers-reduced-motion.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) (e.target.classList.add("is-in"), io.unobserve(e.target));
      },
      { rootMargin: "0px 0px -9% 0px", threshold: 0.1 }
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top < 0.92 * window.innerHeight) continue;
      el.classList.add("reveal-armed");
      io.observe(el);
    }
    return () => io.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

/** Wrapper that arms reveal on its children. Delay via `delay` (ms) like the original's --rd. */
export function Reveal({ children, delay = 0, className = "", as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "p" | "header" }) {
  const Tag = as;
  return (
    <Tag data-reveal className={className} style={delay ? ({ "--rd": `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}

/** "Play once" — exact behaviour of the original <Play once>: armed off-screen, `data-play="on"` on enter. */
export function Play({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<string | undefined>();
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < 0.92 * window.innerHeight) return;
    setState("armed");
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setState("on"), io.disconnect()), { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-play={state} className={className} style={style}>
      {children}
    </div>
  );
}

/* Keyframes the components above rely on */
export const REVEAL_CSS = `
@keyframes landReveal{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
[data-reveal].reveal-armed{opacity:0}
[data-reveal].is-in{animation:landReveal .7s var(--ease-out) var(--rd,0s) both}
@media (prefers-reduced-motion:reduce){[data-reveal].reveal-armed{opacity:1}}
`;
