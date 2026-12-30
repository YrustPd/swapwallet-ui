# swapwallet-ui

A standalone design system that reproduces the **SwapWallet** (سواپ‌ولت) visual language — React 19 + Tailwind CSS 4 + TypeScript, **zero dependencies beyond `lucide-react`**.

Built the same way as `zed-clone`'s design layer: the original site's tokens and component metrics were extracted from its stylesheet, then re-authored as clean, props-driven Tailwind components. No CSS from the original is shipped — this is a reusable system you can drop into any project.

```
npm install
npm run dev      # http://localhost:5175  (showcase page)
```

## What's in the box

| Component | Reproduces | Notes |
|---|---|---|
| `SwapWalletProvider` | `<html data-theme lang dir>` | dark (site default) / light, fa (RTL) / en (LTR) |
| `Button` | `.btn` / `.btn-primary` / `.btn-ghost` | variants `primary · ghost · telegram · cta`, sizes `sm · md · lg`, `href` → renders `<a>` |
| `Header` | `.site-header` + `.mega` | sticky glass bar, hover mega-menus with height animation, scrim, mobile drawer |
| `Hero` | `.hero` | eyebrow / title / lead / CTAs / note + radial glow + dotted grid |
| `Coin` | `<HeroCoin/>` | two alternating alpha-webm loops, visibility pausing, poster fallback |
| `TrustBar` | `.hm-trust` | 2×2 on mobile, 4-up on desktop, with badges |
| `Markets` | `.land-markets` | three mover cards (popular / gainers / losers) with `--coin` tinting |
| `Faq` | `.faq` | `<details name>` accordion, first open, rotating chevron |
| `Card`, `SectionHeader`, `Tag`, `Change` | `.chapter` / `.land-head` / `.tag` / `.coin-change` | primitives |
| `Reveal`, `Play`, `useReveal` | `<Reveal/>`, `<Play once/>` | exact IntersectionObserver thresholds |
| `faNum`, `formatPrice` | `faNum` helper | Persian digits + thousands separator |

## Tokens

Every value in `src/index.css` `@theme` block was captured from the live stylesheet:

```css
--color-bg: #09090b;   --color-surface: #18181b;   --color-ink: #fafafa;
--color-text: #d4d4d8; --color-muted: #a1a1aa;     --color-faint: #71717a;
--color-hairline: #27272a;                          --color-hairline-2: #1e1e21;
--color-brand: #3d82ff; --color-brand-ink: #7aa9ff; --color-brand-soft: #1b1b1f;
--color-up: #34d399; --color-down: #f87171; --color-warn: #fbbf24;
--radius-sm: 10px; --radius-md: 16px; --radius-lg: 26px;
--shadow-md: 0 2px 6px #00000059, 0 18px 44px -22px #000000b3;
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
```

Light theme is the exact `[data-theme=light]` set. Fonts: `azarmehr` (body), `pinar` (display), `plexSans`, `plexMono`, `PriceNum` (tabular digits) — self-hosted woff2.

## Usage

```tsx
import { SwapWalletProvider, Header, Hero, Markets, Button, useReveal } from "swapwallet-ui";

function App() {
  useReveal();
  return (
    <SwapWalletProvider defaultTheme="dark" defaultLocale="fa">
      <Header brand={<Logo />} nav={NAV} cta={{ label: "دریافت اپلیکیشن", href: "/download" }} />
      <Hero eyebrow="کیف پول و صرافی ارز دیجیتال" title={<>رمزارز، برای استفاده‌ی <em>هر روز</em></>} lead="…" primary={…} secondary={…} coin={…} />
      <Markets cards={[…]} />
      <Button variant="primary" size="lg" href="/download">شروع</Button>
    </SwapWalletProvider>
  );
}
```

## Project structure

```
src/
├── components/   SwapWalletProvider, Button, Card, Header, Hero, Coin, Markets, Reveal
├── index.ts      public API
├── index.css     fonts + @theme tokens + base + utilities
├── showcase.tsx  demo page using every component
└── main.tsx
public/fonts      azarmehr, pinar, IBM Plex Sans/Mono, PriceNum (woff2)
public/img        logo, coin icons (from the original)
public/hero       alpha-webm coin loops
```

## Relationship to swapwallet-clone

`swapwallet-clone` is the pixel-exact mirror (it ships the site's real CSS/JS). This package is the **hand-portable** layer: same look, same metrics, but written as Tailwind components you can compose, theme, and extend in other projects.

## License

MIT for the code in this repository. "SwapWallet" and the logo are trademarks of SwapWallet; fonts (AzarMehr, Pinar, IBM Plex, PriceNum) keep their own licenses — check before commercial use.
