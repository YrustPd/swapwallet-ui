import type { ReactNode } from "react";

/** Blue hand-drawn underline that animates in (exact `.hm-underline`). Use inside <em>. */
export function Underline({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <em className={`not-italic relative isolate text-brand-ink ${className}`}>
      {children}
      <span aria-hidden className="absolute -z-10 left-[.02em] right-[.02em] bottom-[.2em] h-[.07em] rounded-full bg-current opacity-55 origin-right animate-[hmDrawX_.9s_var(--ease-out)_0.45s_both]" />
    </em>
  );
}

export const UNDERLINE_CSS = `@keyframes hmDrawX{from{transform:scaleX(0)}to{transform:scaleX(1)}}`;
