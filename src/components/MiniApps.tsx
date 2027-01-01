import type { ReactNode } from "react";

/**
 * Mini-app screens rendered inside the phone (`.tgm-*` rules from the original).
 * Markup mirrors the original Mini* components (chunks 0ejola/14x73w8jv); fa labels from APP_COPY.
 */

/** SubBar — back button + centered title */
export const TgmBar = ({ children, back }: { children?: ReactNode; back?: boolean }) => (
  <div className="tgm-bar">
    {back && (
      <button type="button" className="tgm-hit tgm-back" aria-label="بازگشت">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m15 5-7 7 7 7" /></svg>
      </button>
    )}
    <b>{children}</b>
  </div>
);

export const TgmCoin = ({ src, size = 1 }: { src: string; size?: number }) => (
  <span className="tgm-coin" style={{ fontSize: `${size}em` }}><img src={src} alt="" /></span>
);

const Chev = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>;

/** 1 — Express buy: amount + chips + keypad + buy */
export function MiniBuy({ title, coin, priceLabel, amount, usd }: { title: string; coin: string; priceLabel: string; amount: string; usd: string }) {
  return (
    <div className="tgm">
      <TgmBar back>{title}</TgmBar>
      <p className="tgm-price-line">{priceLabel}</p>
      <p className="tgm-entry"><small>تومان</small><b dir="ltr">{amount}</b></p>
      <p className="tgm-entry-sub"><span dir="ltr">{usd}</span><TgmCoin src={coin} /></p>
      <ul className="tgm-chips">
        <li><button type="button" className="tgm-hit">پانصد هزار تومان</button></li>
        <li><button type="button" className="tgm-hit">یک میلیون تومان</button></li>
        <li className="is-on"><button type="button" className="tgm-hit">پنج میلیون تومان</button></li>
        <li><button type="button" className="tgm-hit">ده میلیون تومان</button></li>
      </ul>
      <div className="tgm-keypad">
        {["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۰۰۰", "۰", "⌫"].map((k) => (
          <button type="button" className="tgm-hit" key={k}>{k === "⌫" ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M9 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9l-6-8 6-8Z" /><path d="m14 9 4 6m0-6-4 6" /></svg> : k}</button>
        ))}
      </div>
      <button type="button" className="tgm-hit tgm-btn tgm-btn--end">خرید</button>
    </div>
  );
}

/** 2 — Quick swap (exact MiniSwap: title, pay/receive sides with balance, rate, fee, button) */
export function MiniSwap({ pay, receive, payBal, receiveBal, rate, fee }: { pay: { coin: string; icon: string; amt: string }; receive: { coin: string; icon: string; amt: string }; payBal: string; receiveBal: string; rate: string; fee: string }) {
  const side = (label: string, s: { coin: string; icon: string; amt: string }, bal: string, isPay: boolean) => (
    <div className="tgm-swap-side">
      <small>{label}</small>
      <div className="tgm-swap-row">
        <span className="tgm-swap-num" dir="ltr">{s.amt}</span>
        <span className="tgm-swap-coin"><TgmCoin src={s.icon} size={0.81} /><span dir="ltr">{s.coin}</span><Chev /></span>
      </div>
      <small className={isPay ? "tgm-swap-bal is-link" : "tgm-swap-bal"}>موجودی: <span dir="ltr">{bal}</span></small>
    </div>
  );
  return (
    <div className="tgm">
      <TgmBar back>تبدیل</TgmBar>
      <p className="tgm-swap-title">تبدیل سریع <span aria-hidden="true">?</span></p>
      <div className="tgm-swap" data-side={pay.coin === "IRT" ? "to" : "from"}>
        {side("می‌پردازم", pay, payBal, true)}
        <div className="tgm-swap-mid">
          <span className="tgm-swap-flip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" /></svg></span>
        </div>
        {side("دریافت می‌کنم", receive, receiveBal, false)}
      </div>
      <p className="tgm-swap-rate" dir="ltr">1 <small>USDT</small> ≈ {rate} <small>IRT</small></p>
      <p className="tgm-swap-fee">کارمزد تبدیل: <span dir="ltr">{fee}%</span></p>
      <button type="button" className="tgm-hit tgm-btn tgm-btn--end"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" /></svg>تبدیل</button>
    </div>
  );
}

/** 3 — Contact: profile + actions + recent transfers */
export function MiniSend({ name, handle, history }: { name: string; handle: string; history: { when: string; amt: string; dir: "in" | "out" }[] }) {
  return (
    <div className="tgm">
      <TgmBar back>مشخصات مخاطب</TgmBar>
      <div className="tgm-profile">
        <span className="tgm-ava tgm-ava--big">{name.slice(0, 1)}</span>
        <b>{name}</b>
        <small dir="ltr">@{handle}</small>
      </div>
      <div className="tgm-profile-acts">
        <span className="tgm-action"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M12 5v14m-7-7 7 7 7-7" /></svg></span>انتقال</span>
        <span className="tgm-action is-off"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M12 19V5m-7 7 7-7 7 7" /></svg></span>درخواست پول<i className="tgm-soon">به زودی</i></span>
      </div>
      <p className="tgm-label">تراکنش‌های اخیر</p>
      <ul className="tgm-history">
        {history.map((h) => (
          <li key={h.when}>
            <span className="tgm-ava">{name.slice(0, 1)}</span>
            <span className="tgm-row-main"><b>{name}</b><small>{h.when}</small></span>
            <span className="tgm-row-side">
              <span className="tgm-amt" data-trend={h.dir === "in" ? "up" : undefined}><b>{h.dir === "in" ? "+" : "-"}{h.amt}</b><small>USDT</small></span>
              <span className="tgm-amt tgm-amt--dim"><b>${h.amt}</b></span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 4 — Shop: product list */
export function MiniShop({ products }: { products: { name: string; img: string; price: string }[] }) {
  return (
    <div className="tgm">
      <TgmBar>فروشگاه</TgmBar>
      <div className="tgm-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>محصول موردنظر خود را جستجو کنید</div>
      <ul className="tgm-list tgm-list--shop">
        {products.map((p) => (
          <li key={p.name} className="tgm-row">
            <span className="tgm-pimg"><img src={p.img} alt="" /></span>
            <span className="tgm-row-main"><b>{p.name}</b></span>
            <span className="tgm-row-side"><span className="tgm-amt"><b>{p.price}</b><small>تومان</small></span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const TGM_CSS = `
.tgm{flex-direction:column;flex:1;gap:.85em;min-block-size:0;display:flex;position:relative}
.tgm-bar{place-items:center;min-block-size:2.9em;display:grid;position:relative}
.tgm-bar b{color:var(--tgm-text);font-size:1.14em;font-weight:400}
.tgm-bar>.tgm-back{position:absolute;inset-block-start:50%;translate:0 -50%;inset-inline-start:0}
.tgm-back{background:var(--tgm-glass);block-size:2.9em;inline-size:2.9em;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tgm-text) 12%,transparent);color:var(--tgm-text-2);border-radius:50%;place-items:center;display:grid}
.tgm-back svg{block-size:1.15em;inline-size:1.15em}
.tgm-hit{appearance:none;color:inherit;font:inherit;text-align:inherit;cursor:pointer;background:0 0;border:0;margin:0;padding:0;position:relative}
.tgm-coin{color:#fff;border-radius:50%;flex:none;place-items:center;block-size:2.6em;inline-size:2.6em;font-size:.85em;font-weight:800;display:grid;overflow:hidden}
.tgm-coin img{object-fit:cover;block-size:100%;inline-size:100%}
.tgm-price-line{text-align:center;color:var(--tgm-text-2);font-size:.86em;margin:0}
.tgm-entry{color:var(--tgm-text);justify-content:center;align-items:flex-start;gap:.25em;margin-block-start:.9em;display:flex}
.tgm-entry b{font-family:var(--tgm-latin);font-size:2.9em;font-weight:400;line-height:1.1}
.tgm-entry small{color:var(--tgm-text-2);order:-1;margin-block-start:.7em;font-size:.82em}
.tgm-entry-sub{font-family:var(--tgm-latin);color:var(--tgm-text-2);justify-content:center;align-items:center;gap:.3em;font-size:.95em;display:flex;margin:0}
.tgm-entry-sub svg{block-size:1em;inline-size:1em}
.tgm-chips{gap:.4em;margin:.3em -.95em 0 0;padding:0;list-style:none;display:flex;overflow:hidden}
.tgm-chips li{flex:none}
.tgm-chips li>*{background:var(--tgm-tint);color:var(--tgm-link);white-space:nowrap;border-radius:999px;padding:.5em .9em;font-size:.82em;display:block}
.tgm-chips li.is-on>*{box-shadow:inset 0 0 0 1.5px var(--tgm-primary)}
.tgm-keypad{grid-template-columns:repeat(3,minmax(0,1fr));gap:.4em;margin-block-start:auto;display:grid}
.tgm-keypad>*{background:var(--tgm-card);block-size:2.9em;color:var(--tgm-text);border-radius:.85em;place-items:center;font-size:1.05em;display:grid}
.tgm-keypad svg{block-size:1.2em;inline-size:1.2em}
.tgm-btn{background:var(--tgm-primary);color:#fff;border-radius:999px;place-items:center;block-size:2.85em;padding-inline:1em;font-size:1em;display:grid}
.tgm-btn:has(svg){justify-content:center;align-items:center;gap:.4em;display:flex}
.tgm-btn svg{block-size:1.15em;inline-size:1.15em}
.tgm-btn--end{margin-block-start:auto}
.tgm-swap-title{align-items:center;gap:.4em;font-size:1.05em;font-weight:700;display:flex;margin:0}
.tgm-swap-title span{background:var(--tgm-primary);color:#fff;border-radius:50%;place-items:center;block-size:1.3em;inline-size:1.3em;font-size:.85em;display:grid}
.tgm-swap{background:var(--tgm-card);border-radius:.8em;padding:.3em 1em;display:grid}
.tgm-swap-side{gap:.35em;padding-block:.7em;display:grid}
.tgm-swap-side>small{color:var(--tgm-text-2);font-size:.82em}
.tgm-swap-row{align-items:center;gap:.6em;display:flex}
.tgm-swap-num{min-inline-size:0;font-family:var(--tgm-latin);text-align:end;color:var(--tgm-text);flex:1;font-size:1.55em;overflow:hidden}
.tgm-swap-coin{font-family:var(--tgm-latin);border-radius:999px;flex:none;align-items:center;gap:.4em;font-weight:600;display:inline-flex}
.tgm-swap-coin .tgm-coin{block-size:2.1em;inline-size:2.1em}
.tgm-swap-coin>svg{block-size:1em;inline-size:1em;color:var(--tgm-text-3)}
.tgm-swap-bal{color:var(--tgm-text-2);font-size:.82em}
.tgm-swap-bal.is-link{color:var(--tgm-link)}
.tgm-swap-mid{place-items:center;display:grid;position:relative}
.tgm-swap-mid:before{content:"";border-block-start:1px solid var(--tgm-border-2);position:absolute;inset-block-start:50%;inset-inline:-1em}
.tgm-swap-flip{background:var(--tgm-fill);block-size:2.6em;inline-size:2.6em;box-shadow:0 0 0 .3em var(--tgm-card);color:var(--tgm-text);border-radius:50%;place-items:center;display:grid;position:relative}
.tgm-swap-flip svg{block-size:1.2em;inline-size:1.2em}
.tgm-swap-rate{text-align:center;color:var(--tgm-text-2);font-size:.86em;font-family:var(--tgm-latin);margin-block-start:.2em}
.tgm-swap-rate small{font-size:.82em}
.tgm-swap-fee{text-align:center;color:var(--tgm-text-2);font-size:.86em;margin-block-start:-.5em}
.tgm-search{background:var(--tgm-card);color:var(--tgm-text-3);border-radius:999px;align-items:center;gap:.5em;padding:.75em 1em;font-size:.92em;display:flex}
.tgm-search svg{block-size:1.1em;inline-size:1.1em;color:var(--tgm-text-2)}
.tgm-ava{color:#fff;block-size:2.75em;inline-size:2.75em;font-family:var(--tgm-latin),var(--font-sans);background-image:linear-gradient(#ffffff38,#0000);background-color:var(--tgm-fill);border-radius:50%;flex:none;place-items:center;font-size:.9em;font-weight:600;display:grid}
.tgm-ava--big{block-size:3.6em;inline-size:3.6em;font-size:1.6em}
.tgm-profile{justify-items:center;gap:.15em;margin-block-start:.4em;display:grid}
.tgm-profile>b{font-family:var(--tgm-latin),var(--font-sans);margin-block-start:.5em;font-size:1.3em;font-weight:500;color:var(--tgm-text)}
.tgm-profile>small{font-family:var(--tgm-latin);color:var(--tgm-text-3);font-size:.9em}
.tgm-profile-acts{justify-content:center;gap:2.4em;margin-block:.4em .2em;display:flex}
.tgm-action{color:var(--tgm-text-2);justify-items:center;gap:.45em;font-size:.86em;display:grid;position:relative}
.tgm-action>span{background:var(--tgm-fill);block-size:4.1em;inline-size:4.1em;color:var(--tgm-text);border-radius:50%;place-items:center;display:grid;position:relative}
.tgm-action svg{stroke-width:1.8px;block-size:1.6em;inline-size:1.6em}
.tgm-profile-acts .tgm-action{color:var(--tgm-text);font-weight:600}
.tgm-profile-acts .tgm-action.is-off{color:var(--tgm-text-3);font-weight:400}
.tgm-profile-acts .is-off>span{opacity:.55}
.tgm-soon{color:#04212c;background:#22b8e6;border-radius:.4em;padding:.05em .5em;font-size:.78em;font-style:normal;font-weight:700;position:absolute;inset-block-start:-.35em;inset-inline-end:-.3em}
.tgm-label{color:var(--tgm-text-2);margin-block:.2em -.35em;font-size:.86em}
.tgm-history{gap:.5em;margin:0;padding:0;list-style:none;display:grid}
.tgm-history li{background:var(--tgm-card);border-radius:.75em;align-items:center;gap:.6em;padding:.7em .8em;display:flex}
.tgm-row-main{gap:.1em;min-inline-size:0;line-height:1.4;display:grid}
.tgm-row-main>b{color:var(--tgm-text);font-weight:500}
.tgm-row-main>small{font-family:var(--tgm-latin);color:var(--tgm-text-3);justify-self:start;font-size:.86em}
.tgm-row-side{color:var(--tgm-text);justify-items:end;gap:.1em;margin-inline-start:auto;line-height:1.4;display:grid}
.tgm-amt{white-space:nowrap;font-family:var(--tgm-latin);align-items:baseline;gap:.22em;display:inline-flex}
.tgm-amt b{color:inherit;font-weight:400}
.tgm-amt small{font-size:.78em}
.tgm-amt--dim{color:var(--tgm-text-3);font-size:.86em}
.tgm-amt[data-trend=up]{color:var(--tgm-up)}
.tgm-list{gap:.95em;margin:0;padding:0 0 5em;list-style:none;display:grid}
.tgm-list--shop{gap:.6em;padding:0}
.tgm-row{border-radius:.9em;align-items:center;gap:.7em;inline-size:100%;display:flex;background:var(--tgm-card);padding:.6em .7em}
.tgm-pimg{block-size:3.2em;inline-size:3.2em;border-radius:.7em;overflow:hidden;flex:none;display:grid}
.tgm-pimg img{object-fit:cover;block-size:100%;inline-size:100%}
`;
