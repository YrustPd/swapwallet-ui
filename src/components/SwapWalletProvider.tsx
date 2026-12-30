import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "dark" | "light";
type Locale = "fa" | "en";

interface SwapWalletCtx {
  theme: Theme;
  setTheme: (t: Theme) => void;
  locale: Locale;
  setLocale: (l: Locale) => void;
}

const Ctx = createContext<SwapWalletCtx | null>(null);

/**
 * Root provider: owns [data-theme] on <html> (dark = the live site's default), lang/dir for
 * fa (RTL) vs en (LTR), and the font-variable classes the original sets on <html>.
 */
export function SwapWalletProvider({ children, defaultTheme = "dark", defaultLocale = "fa" }: { children: ReactNode; defaultTheme?: Theme; defaultLocale?: Locale }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("sw:theme") as Theme) ?? defaultTheme);
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const h = document.documentElement;
    h.setAttribute("data-theme", theme);
    h.setAttribute("lang", locale);
    h.setAttribute("dir", locale === "fa" ? "rtl" : "ltr");
    h.style.colorScheme = theme;
    localStorage.setItem("sw:theme", theme);
  }, [theme, locale]);

  return <Ctx.Provider value={{ theme, setTheme, locale, setLocale }}>{children}</Ctx.Provider>;
}

export function useSwapWallet() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSwapWallet must be used inside <SwapWalletProvider>");
  return c;
}

/** Persian digits, like the original's `faNum` helper. */
export function faNum(n: number | string): string {
  return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
}

/** Group thousands with the Persian thousands separator (٬) — matches the site's number formatting. */
export function formatPrice(n: number | string, locale: Locale = "fa"): string {
  const s = Number(n).toLocaleString("en-US").replace(/,/g, locale === "fa" ? "٬" : ",");
  return locale === "fa" ? faNum(s) : s;
}
