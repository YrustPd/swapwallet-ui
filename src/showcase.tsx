import { useReveal, Underline, UNDERLINE_CSS, HERO_CSS, MARKETS_CSS, USES_CSS, TGM_CSS, McpMarks, Uses, StepLink, MiniBuy, MiniSwap, MiniSend, MiniShop, SwapWalletProvider, Button, Card, SectionHeader, Tag, Change, Header, Coin, Hero, TrustBar, Markets, Faq, Reveal, Play, faNum, formatPrice, REVEAL_CSS } from "../src";
import { Sparkles, TrendingUp, TrendingDown, ChevronDown } from "lucide-react";
import { Users, Headset, ShieldCheck, Landmark } from "./components/TrustIcons";

const NAV = [
  { label: "خرید ارز دیجیتال", children: [{ title: "همه", href: "#" }, { title: "کاردانا", href: "#" }, { title: "پیشتترین رشد", href: "#" }] },
  { label: "فروشگاه", children: [{ title: "گیفت کارت", href: "#" }, { title: "بازی و گیمینگ", href: "#" }, { title: "پرمیوم و اشتراک", href: "#" }] },
  { label: "راهنما", children: [{ title: "تماس با ما", href: "#" }, { title: "قیمت لحظه‌ای ارزها", href: "#" }, { title: "دفتر مرکزی", href: "#" }] },
];

// snapshot of the live site's home page at capture time
const P: Record<string, [number, number]> = { ETH: [468407632, 1.15], TON: [203774, -2.42], BTC: [14457546851, 0.15], SOL: [17896456, 0.71], USDT: [297481, 0], STRK: [19080, 18.18], ZEC: [279893923, 15.98], MAGIC: [21775, 14.37], PENGU: [1089, 13.9], WIF: [36560, 13.27], STORJ: [1308, -16.98], TAO: [49384820, -5.72], TEL: [361.14, -5.3], HYPE: [19287180, -4.7], MUON: [213454516, -4.62] };
const PNG = new Set(["STRK","ZEC","MAGIC","WIF","STORJ","TAO","TEL","HYPE","MUON"]);
const MOVERS = (names: [string, string, string][]) =>
  names.map(([s, n, c]) => ({ symbol: s, name: n, icon: `/img/coins/${s}.${PNG.has(s) ? "png" : "svg"}`, color: c, price: formatPrice(P[s][0]), change: P[s][1] }));

function Brand() {
  return (
    <>
      <span aria-hidden className="block size-[28.8px] bg-ink" style={{ WebkitMask: "url(/img/swapwallet-mark.svg) 50%/contain no-repeat", mask: "url(/img/swapwallet-mark.svg) 50%/contain no-repeat" }} />
      <span>سواپ‌ولت</span>
    </>
  );
}

export default function Showcase() {
  useReveal([]);
  return (
    <SwapWalletProvider>
      <style>{REVEAL_CSS + UNDERLINE_CSS + HERO_CSS + MARKETS_CSS + USES_CSS + TGM_CSS}</style>
      <Header brand={<Brand />} nav={NAV} loginHref="#" cta={{ label: "دریافت اپلیکیشن", href: "#" }} />

      <Hero
        badge={{ label: "سواپ‌ولت را به Claude و ChatGPT وصل کن", href: "#", marks: <McpMarks /> }}
        eyebrow="کیف پول و صرافی ارز دیجیتال"
        title={<>رمزارز، برای استفاده‌ی <Underline>هر روز</Underline></>}
        lead="با تومان بخر، فوری تبدیل کن و بدون کارمزد برای مخاطبین سواپ‌ولتی‌ات بفرست."
        primary={{ label: "شروع با سواپ‌ولت", href: "#" }}
        secondary={{ label: "مینی‌اپ تلگرام", href: "#", external: true }}
        note="انتقال‌های داخلی بین کاربران سواپ‌ولت رایگان است؛ برداشت روی بلاک‌چین کارمزد دارد."
        coin={{ src: "/hero/coinflip-crypto-2-light.webm#t=1.02", srcHq: "/hero/coinflip-crypto-2-hq.webm#t=1.02", src2: "/hero/coinflip-2-light.webm", src2Hq: "/hero/coinflip-2-hq.webm", poster: "/hero/coinflip-poster.webp" }}
      />

      <TrustBar
        items={[
          { icon: <Users />, title: "نیم میلیون کاربر", text: "تا امروز به سواپ‌ولت اعتماد کرده‌اند" },
          { icon: <Headset />, title: "پشتیبانی ۲۴/۷", text: "دستیار هوشمند همیشه، کارشناسان هر روز ۸ صبح تا ۱۲ شب" },
          { icon: <ShieldCheck />, title: "کیف پول سرد", text: "نگهداری بخش اصلی دارایی‌ها به‌صورت آفلاین" },
          { icon: <Landmark />, title: "عضو رسمی", badges: ["انجمن بلاک‌چین ایران", "نظام صنفی رایانه‌ای", "انجمن فین‌تک", "شرکت دانش‌بنیان"] },
        ]}
      />

      <Markets
        eyebrow="بازار"
        title="قیمت لحظه‌ای، به تومان"
        lead="محبوب‌ترین‌ها و پرتحرک‌ترین‌های ۲۴ ساعت گذشته؛ برای نمودار و جزئیات، روی هر ارز بزن."
        action={{ label: "همهٔ قیمت‌ها", href: "#" }}
        cards={[
          { title: "محبوب‌ترین‌ها", icon: "popular", movers: MOVERS([["ETH", "اتریوم", "#627EEA"], ["TON", "گرام (تون‌کوین)", "#0098EA"], ["BTC", "بیت‌کوین", "#F7931A"], ["SOL", "سولانا", "#9945FF"], ["USDT", "تتر (دلار)", "#26A17B"]]) },
          { title: "بیشترین رشد ۲۴ ساعته", icon: "up", movers: MOVERS([["STRK", "استارک نت", "#FF4C4C"], ["ZEC", "زی‌کش", "#F4B728"], ["MAGIC", "مجیک", "#D4091F"], ["PENGU", "پاجی پنگوئنز", "#81ABFF"], ["WIF", "ویف", "#9B30FF"]]) },
          { title: "بیشترین افت ۲۴ ساعته", icon: "down", movers: MOVERS([["STORJ", "استورج", "#2683FF"], ["TAO", "بیت تنسور", "#5741D9"], ["TEL", "تل‌کوین", "#00A8E0"], ["HYPE", "هایپرلیکویید", "#66FF99"], ["MUON", "مایکرون", "#5E5B68"]]) },
        ]}
        foot={<>دنبال ارز دیگری هستی؟ <a href="#" className="text-brand-ink font-bold">فهرست کامل ارزها</a></>}
      />

      <Uses
        eyebrow="یک کیف پول"
        title="یک موجودی، چهار کاربرد"
        lead="پولت در سواپ‌ولت بی‌کار نمی‌ماند: می‌خری، تبدیل می‌کنی، می‌فرستی و همان‌جا خرجش می‌کنی؛ همه از یک موجودی."
        steps={[
          { title: "با تومان بخر", body: <><p>واریز تومانی، خرید در چند لحظه؛ از تتر و بیت‌کوین تا ده‌ها ارز دیگر، با نرخ شفاف پیش از تأیید.</p><StepLink href="#">خرید تتر</StepLink></>,
            screen: <MiniBuy title="خرید سریع تتر (دلار)" coin="/img/coins/USDT.svg" priceLabel="قیمت لحظه‌ای تتر (دلار) ≈ ۲۹۷,۴۸۱ تومان" amount="5,000,000" usd="16.807" /> },
          { title: "آنی تبدیل کن", body: <><p>هر دارایی را در چند ثانیه به دارایی دیگر تبدیل کن؛ بدون دفتر سفارش و بدون انتظار.</p><StepLink href="#">قیمت‌های لحظه‌ای</StepLink></>,
            screen: <MiniSwap pay={{ coin: "USDT", icon: "/img/coins/USDT.svg", amt: "50" }} receive={{ coin: "IRT", icon: "/img/coins/IRT.png", amt: "14,874,050" }} payBal="1,250.00" receiveBal="8,420,000" rate="297,481" fee="0.2" /> },
          { title: "به مخاطبینت بفرست", body: <><p>مثل فرستادن یک پیام: داخلی، همان لحظه و همیشه بدون کارمزد.</p><StepLink href="#">چطور کار می‌کند</StepLink></>,
            screen: <MiniSend name="مهدی رضایی" handle="mahdi_rz" history={[{ when: "۸ دی ۰۵ - ۰۹:۱۲", amt: "50", dir: "in" }, { when: "۵ دی ۰۵ - ۲۱:۴۰", amt: "25", dir: "out" }, { when: "۲۷ آذر ۰۵ - ۰۸:۱۵", amt: "12", dir: "in" }]} /> },
          { title: "از همان موجودی خرج کن", body: <><p>گیفت‌کارت و اشتراک‌های خارجی را با موجودی تومانی یا تتری‌ات بخر، بدون ویزا کارت.</p><StepLink href="#">فروشگاه سواپ‌ولت</StepLink></>,
            screen: <MiniShop products={[{ name: "تلگرام پرمیوم", img: "/img/shop/telegram-premium.jpg", price: "۳٬۸۹۵٬۰۰۰" }, { name: "تلگرام استارز", img: "/img/shop/telegram-stars.jpg", price: "۴۹۴٬۰۰۰" }, { name: "اسپاتیفای", img: "/img/shop/spotify.jpg", price: "۹۵۹٬۰۰۰" }]} /> },
        ]}
      />

      <Faq
        title="سؤال‌های پرتکرار"
        items={[
        {
        "q": "سواپ‌ولت کیف پول است یا صرافی؟",
        "a": "هر دو در یک اپلیکیشن. سواپ‌ولت تجربهٔ یک کیف پول روزمره را دارد (موجودی، ارسال و دریافت) و در همان حساب می‌توانی با تومان رمزارز بخری، بفروشی یا تبدیل کنی. دارایی‌ها با سازوکارهای امنیتی سواپ‌ولت (از جمله نگهداری سرد) محافظت می‌شوند."
        },
        {
        "q": "کدام انتقال‌ها رایگان است؟",
        "a": "تمام انتقال‌های داخلی بین کاربران سواپ‌ولت رایگان است؛ بدون سقف و بدون استثنا. فقط وقتی دارایی را به کیف پولی خارج از سواپ‌ولت برداشت می‌کنی، کارمزد برداشت اعمال می‌شود."
        },
        {
        "q": "انتقال داخلی چیست؟",
        "a": "انتقالی که مبدأ و مقصد آن هر دو کاربر سواپ‌ولت باشند؛ مثلاً وقتی برای یکی از مخاطبینت تتر می‌فرستی. این انتقال‌ها روی بلاک‌چین انجام نمی‌شوند و برای همین آنی و رایگان‌اند."
        },
        {
        "q": "برداشت روی بلاک‌چین چقدر کارمزد دارد؟",
        "a": "به ارز و شبکهٔ انتخابی بستگی دارد و مبلغ دقیق، پیش از تأیید برداشت به‌صورت شفاف نمایش داده می‌شود. کارمزد هر ارز روی هر شبکه در صفحهٔ کارمزدهای سواپ‌ولت آمده است."
        },
        {
        "q": "دسترسی به مخاطبین چطور کار می‌کند؟",
        "a": "فقط با اجازهٔ خودت. اگر دسترسی بدهی، سواپ‌ولت فقط بررسی می‌کند کدام‌یک از مخاطبینت کاربر سواپ‌ولت هستند تا بتوانی مستقیم برایشان بفرستی؛ هر زمان بخواهی می‌توانی این دسترسی را لغو کنی."
        },
        {
        "q": "برای شروع چه چیزی لازم است؟",
        "a": "یک شماره موبایل برای ثبت‌نام. برای واریز تومان هم یک بار احراز هویت کوتاه داخل اپ لازم است: کد ملی، تاریخ تولد و کارت بانکی به نام خودت، بدون ارسال مدرک. اگر خارج از ایران هستی یا با رمزارز شروع می‌کنی، همان ثبت‌نام کافی است."
        },
        {
        "q": "دارایی‌ها چطور محافظت می‌شوند؟",
        "a": "بخش اصلی دارایی‌ها در کیف پول سرد و جدا از اینترنت نگهداری می‌شود؛ حساب‌ها هم با تأیید دو مرحله‌ای، رمزنگاری اطلاعات و پایش شبانه‌روزی تراکنش‌های مشکوک محافظت می‌شوند."
        },
        {
        "q": "سواپ‌ولت روی چه پلتفرم‌هایی در دسترس است؟",
        "a": "وب‌اپ (روی iOS هم بدون نصب کار می‌کند)، اپلیکیشن اندروید (گوگل‌پلی، بازار، مایکت یا دانلود مستقیم) و مینی‌اپ تلگرام؛ همه به یک حساب و یک موجودی وصل‌اند."
        }
]}
        more={<>جواب سؤالت را پیدا نکردی؟ <a href="#" className="text-brand-ink font-bold">مرکز راهنمای سواپ‌ولت</a></>}
      />

      {/* Component gallery */}
      <section className="py-14 border-t border-hairline-2">
        <div className="container-page grid gap-8">
          <SectionHeader eyebrow="گالری" title="کامپوننت‌ها" lead="همه‌ی قطعات سیستم دیزاین با props پیش‌فرض" row />
          <Card className="p-6 gap-5">
            <h3 className="text-lg">Button</h3>
            <div className="flex flex-wrap gap-3 items-center">
              <Button>primary</Button>
              <Button variant="ghost">ghost</Button>
              <Button variant="telegram">telegram</Button>
              <Button variant="cta">cta</Button>
              <Button size="sm" variant="ghost">sm</Button>
              <Button size="lg">lg</Button>
            </div>
          </Card>
          <Card className="p-6 gap-5">
            <h3 className="text-lg">Tag · Change · Numbers</h3>
            <div className="flex flex-wrap gap-2 items-center">
              <Tag>اشتراک</Tag><Tag tone="brand">تازه</Tag><Tag tone="success">آنی</Tag><Tag tone="warn">به‌زودی</Tag>
              <Change dir="up" value="+۱٫۱۵٪" /><Change dir="down" value="−۲٫۴۲٪" /><Change dir="flat" value="۰٪" />
              <span className="tabular text-ink text-xl">{formatPrice(14525215848)}</span>
              <span className="text-muted">faNum(1405) → {faNum(1405)}</span>
            </div>
          </Card>
          <Card className="p-6 gap-5">
            <h3 className="text-lg">Reveal · Play</h3>
            <Reveal delay={100}><p className="text-muted">این بلوک با scroll ظاهر شده (translateY + opacity .7s ease-out)</p></Reveal>
            <Play><p className="text-muted" data-play-demo>Play wrapper: data-play روی والد</p></Play>
          </Card>
        </div>
      </section>

      <footer className="border-t border-hairline py-10">
        <div className="container-page flex flex-wrap items-center justify-between gap-6 text-muted text-sm">
          <div className="flex items-center gap-2 text-ink font-semibold"><Brand /></div>
          <nav className="flex flex-wrap gap-5">
            <a href="#">درباره ما</a><a href="#">قیمت‌ها</a><a href="#">وبلاگ</a><a href="#">تماس با ما</a>
          </nav>
          <span>© ۲۰۲۶ سواپ‌ولت</span>
        </div>
      </footer>
    </SwapWalletProvider>
  );
}
