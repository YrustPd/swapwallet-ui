import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "ghost" | "telegram" | "cta";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** render as <a> when href is given */
  href?: string;
  external?: boolean;
  icon?: ReactNode;
  iconEnd?: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-[999px] border border-transparent font-bold cursor-pointer select-none " +
  "transition-[transform,box-shadow,background,border-color] duration-150 active:scale-[.97] [transition-timing-function:var(--ease-out)] " +
  "[transition-timing-function:var(--ease-out)] disabled:opacity-50 disabled:pointer-events-none";

// exact: .btn{padding:.62rem 1.25rem;font-size:.95rem} .btn-lg{padding:.82rem 1.7rem;font-size:1.05rem}
const sizes: Record<Size, string> = {
  sm: "px-[.9rem] py-[.4rem] text-[.85rem]",
  md: "px-[1.25rem] py-[.62rem] text-[.95rem]",
  lg: "px-[1.7rem] py-[.82rem] text-[1.05rem]",
};

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-[0_8px_22px_-10px_var(--color-brand)] hover:bg-brand-ink hover:shadow-[0_12px_26px_-10px_var(--color-brand)]",
  ghost: "bg-surface border-hairline text-ink hover:border-muted",
  telegram: "bg-[#2aabee] text-white shadow-[0_8px_22px_-10px_#2aabee] hover:bg-[#2495d4]",
  cta: "bg-cta text-cta-fg hover:bg-cta-hover",
};

/** Pill button — exact metrics from the original `.btn` rules. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", href, external, icon, iconEnd, className = "", children, ...rest },
  ref
) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      {icon}
      {children}
      {iconEnd}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...(rest as object)}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} className={cls} {...rest}>
      {content}
    </button>
  );
});
