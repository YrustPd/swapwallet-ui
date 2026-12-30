import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";

export interface NavItem {
  label: string;
  href?: string;
  children?: { title: string; desc?: string; href: string; icon?: ReactNode }[];
}

export interface HeaderProps {
  brand: ReactNode;
  nav: NavItem[];
  loginHref?: string;
  cta?: { label: string; href: string };
  onSearch?: () => void;
}

/** Sticky glass header with hover mega-menus (exact `.site-header` / `.mega` behaviour). */
export function Header({ brand, nav, loginHref, cta, onSearch }: HeaderProps) {
  const [open, setOpen] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [h, setH] = useState(0);
  const megaRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  // measure the open menu so the panel can animate its height (like the original)
  useEffect(() => {
    if (open === null) return setH(0);
    const inner = megaRef.current?.firstElementChild as HTMLElement | null;
    setH(inner ? inner.offsetHeight : 0);
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMenu(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const enter = (i: number) => (clearTimeout(timer.current), setOpen(i));
  const leave = () => (timer.current = window.setTimeout(() => setOpen(null), 180));

  return (
    <header
      data-open={open !== null}
      data-menu={menu}
      className="sticky top-0 z-60 border-b border-hairline bg-[color-mix(in_srgb,var(--color-bg)_82%,transparent)] backdrop-blur-[14px] backdrop-saturate-[1.4] transition-colors data-[open=true]:bg-surface data-[open=true]:border-b-transparent data-[menu=true]:bg-surface data-[menu=true]:border-b-transparent max-[1024px]:bg-bg max-[1024px]:backdrop-blur-none"
    >
      <div className="container-page flex h-[68px] items-center gap-4 max-[1024px]:gap-2.5">
        <button className="hidden max-[1024px]:grid place-items-center w-10 h-10 -ms-1.5 text-ink" aria-label="منو" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <Menu size={22} />
        </button>
        <a href="/" className="flex shrink-0 items-center gap-2.5 text-ink text-[1.1rem] font-semibold tracking-tight hover:opacity-65 max-[1024px]:hidden">
          {brand}
        </a>

        <nav className="flex items-center gap-1 ms-3 max-[1024px]:hidden" onMouseLeave={leave}>
          {nav.map((item, i) =>
            item.children ? (
              <button
                key={item.label}
                type="button"
                aria-expanded={open === i}
                aria-haspopup
                onMouseEnter={() => enter(i)}
                onClick={() => setOpen(open === i ? null : i)}
                className="inline-flex items-center gap-1 rounded-[9px] px-3 py-2 text-[.95rem] text-ink whitespace-nowrap transition-opacity hover:opacity-60 aria-expanded:opacity-60"
              >
                {item.label}
                <ChevronDown size={14} className="text-muted transition-[color,transform] duration-250 [transition-timing-function:var(--ease-out)] -scale-x-100 rtl:scale-x-100 group-aria-expanded:rotate-180" />
              </button>
            ) : (
              <a key={item.label} href={item.href} className="rounded-[9px] px-3 py-2 text-[.95rem] text-ink hover:opacity-60">
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-1.5 ms-auto max-[1024px]:gap-1.5">
          <button onClick={onSearch} aria-label="جستجو" className="inline-flex items-center gap-2.5 rounded-[13px] bg-tint px-3 py-[.46rem] text-[.9rem] text-muted hover:bg-[color-mix(in_srgb,var(--color-tint)_82%,var(--color-muted))] max-[1160px]:min-w-0 max-[1024px]:order-2 max-[1024px]:size-10 max-[1024px]:justify-center max-[1024px]:rounded-xl max-[1024px]:bg-brand-soft max-[1024px]:p-0 max-[1024px]:text-brand-ink">
            <Search size={18} className="shrink-0 text-faint max-[1024px]:size-[25px] max-[1024px]:text-brand-ink" />
            <span className="max-[1160px]:hidden">جستجو</span>
            <kbd className="inline-grid place-items-center h-[1.3rem] min-w-[1.3rem] rounded-lg bg-[color-mix(in_srgb,var(--color-muted)_16%,transparent)] px-1.5 font-mono text-[.78rem] leading-none text-muted max-[1160px]:hidden">/</kbd>
          </button>
          {loginHref && <a href={loginHref} className="rounded-[13px] bg-brand-soft px-4 py-2 text-[.92rem] font-bold text-brand-ink hover:bg-[color-mix(in_srgb,var(--color-brand)_16%,var(--color-brand-soft))] max-[1024px]:hidden">ورود</a>}
          {cta && (
            <a href={cta.href} className="rounded-[13px] bg-brand px-4 py-2 text-[.92rem] font-bold text-white hover:bg-brand-ink max-[1024px]:hidden">
              {cta.label}
            </a>
          )}
          {loginHref && <a href={loginHref} className="hidden max-[1024px]:inline-flex items-center h-10 rounded-xl bg-brand px-3.5 text-[.9rem] font-bold text-white">ورود / ثبت‌نام</a>}
        </div>
      </div>

      {/* mega panel */}
      <div
        ref={megaRef}
        data-state={open !== null ? "open" : "closed"}
        aria-hidden={open === null}
        style={{ height: open !== null ? h : 0 }}
        onMouseEnter={() => clearTimeout(timer.current)}
        onMouseLeave={leave}
        className={`absolute inset-x-0 top-full overflow-hidden bg-surface border-b border-hairline shadow-[var(--shadow-lg)] transition-[height,opacity,visibility] duration-550 [transition-timing-function:var(--ease-out)] max-[1024px]:hidden ${
          open !== null ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div key={open ?? -1} className="container-page pt-9 pb-10">
          {open !== null && nav[open]?.children && (
            <div className="grid gap-6 justify-start" style={{ gridTemplateColumns: `repeat(${Math.min(nav[open]!.children!.length, 4)}, minmax(210px, 250px))` }}>
              {nav[open]!.children!.map((c) => (
                <a key={c.href} href={c.href} className="block py-2 hover:opacity-60">
                  {c.title && <b className="block text-ink text-[.96rem] font-medium">{c.title}</b>}
                  {c.desc && <span className="block mt-0.5 text-muted text-[.85rem] leading-normal">{c.desc}</span>}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <div data-state={open !== null ? "open" : "closed"} onClick={() => setOpen(null)} className={`fixed inset-x-0 top-[68px] bottom-0 z-40 backdrop-blur-sm bg-[color-mix(in_srgb,var(--color-bg)_45%,transparent)] transition-[opacity,visibility] duration-500 max-[1024px]:hidden ${open !== null ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`} />

      {/* mobile nav */}
      {menu && (
        <div className="fixed inset-x-0 top-[68px] bottom-0 z-55 flex flex-col bg-surface max-[1024px]:flex hidden animate-[mobileNavIn_.28s_var(--ease-out)_both]">
          <div className="flex-1 min-h-0 overflow-y-auto px-5 py-1">
            {nav.map((item) => (
              <details key={item.label} className="group">
                <summary className="flex items-center justify-between py-4 px-1.5 text-[1.3rem] font-bold text-ink font-display list-none cursor-pointer [&::-webkit-details-marker]:hidden">
                  {item.label}
                  <ChevronDown size={18} className="text-faint group-open:rotate-180 transition-transform" />
                </summary>
                <div className="pb-4">
                  {item.children?.map((c) => (
                    <a key={c.href} href={c.href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-ink hover:bg-tint">
                      {c.icon}
                      <span>
                        <b className="block text-[.98rem] font-semibold">{c.title}</b>
                        {c.desc && <span className="text-muted text-[.8rem]">{c.desc}</span>}
                      </span>
                    </a>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <div className="flex flex-col gap-2.5 px-5 pt-4 pb-[max(1.1rem,env(safe-area-inset-bottom))] border-t border-hairline-2">
            {cta && <a href={cta.href} className="btn-primary block w-full rounded-[14px] py-[.9rem] text-center text-[1.05rem] font-bold text-white bg-brand">{cta.label}</a>}
            {loginHref && <a href={loginHref} className="flex w-full items-center justify-center rounded-[14px] bg-tint py-[.85rem] text-ink text-[1rem] font-bold">ورود</a>}
          </div>
        </div>
      )}
    </header>
  );
}

export { X };
