import { useEffect, useRef, useState } from "react";

export interface CoinProps {
  /** mp4/webm with alpha; the site ships hq/light webm pairs (coinflip-2 = swapwallet logo loop) */
  src?: string;
  srcHq?: string;
  poster?: string;
  /** loop 2 (the swapwallet mark); loop 1 flips between coin logos */
  src2?: string;
  src2Hq?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  autoplay?: boolean;
}

// exact .hero-coin{inline-size:min(30rem,100%)} — never wider than its column, or the video overflows
const SIZES = { sm: "w-40", md: "w-[min(30rem,100%)]", lg: "w-[min(32rem,100%)]" };

/** Same as the original's alphaClipFormat: returns "webm" | "mov" | null (null = don't animate). */
function pickFormat(v: HTMLVideoElement): "webm" | "mov" | null {
  const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /^(slow-)?2g$|^3g$/.test(conn?.effectiveType ?? "")) return null;
  const ua = navigator.userAgent;
  const apple = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safari = /Safari\//.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox|SamsungBrowser/.test(ua);
  const want = apple || safari ? "mov" : "webm";
  return v.canPlayType(want === "mov" ? 'video/mp4; codecs="hvc1"' : 'video/webm; codecs="vp9"') ? want : null;
}

/**
 * Chrome Android (hardware VP9 decoders, power save) sometimes paints the transparent area of
 * an alpha webm as solid black. Detect that by decoding one frame to a canvas and reading a
 * corner pixel: if it's opaque, hide the video and keep the alpha poster.
 */
async function alphaWorks(video: HTMLVideoElement): Promise<boolean> {
  try {
    if (video.readyState < 2) await new Promise<void>((res) => { video.addEventListener("loadeddata", () => res(), { once: true }); setTimeout(res, 2500); });
    const c = document.createElement("canvas");
    c.width = 8; c.height = 8;
    const g = c.getContext("2d", { willReadFrequently: true });
    if (!g) return true;
    g.drawImage(video, 0, 0, 2, 2, 0, 0, 2, 2);
    const px = g.getImageData(0, 0, 1, 1).data;
    return px[3] < 200; // corner of the coin video is transparent when alpha is honoured
  } catch {
    return true;
  }
}

/**
 * Spinning hero coin — mirrors the original <HeroCoin/>:
 *  - hq vs light by rendered width × dpr ≥ 640
 *  - two alternating loops (onEnded → switch), plays only while in view
 *  - poster until the first frame is ready
 *  - plus: refuses to show a video whose alpha isn't honoured (black-box guard)
 */
export function Coin({ src, srcHq, poster, src2, src2Hq, className = "", size = "md", autoplay = true }: CoinProps) {
  const a = useRef<HTMLVideoElement>(null);
  const b = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<0 | 1>(0);
  const [secondReady, setSecondReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ok, setOk] = useState(true);

  const hq = typeof window !== "undefined" && wrap.current ? wrap.current.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2) >= 640 : false;
  const first = (hq && srcHq) || src;
  const second = (hq && src2Hq) || src2;

  useEffect(() => {
    const el = wrap.current;
    if (!el || !autoplay) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [autoplay]);

  // black-box guard: check the first decoded frame once
  useEffect(() => {
    const v = a.current;
    if (!v || !first) return;
    const probe = document.createElement("video");
    probe.muted = true; probe.playsInline = true; probe.preload = "auto"; probe.src = first;
    probe.addEventListener("loadeddata", async () => { if (!(await alphaWorks(probe))) setOk(false); probe.remove(); }, { once: true });
    return () => probe.remove();
  }, [first]);

  useEffect(() => {
    const [cur, other] = phase === 0 ? [a.current, b.current] : [b.current, a.current];
    other?.pause();
    if (other) other.currentTime = 0;
    if (visible && ok && cur) cur.play().catch(() => {});
    else cur?.pause();
  }, [phase, visible, ok, first, second]);

  if (!first) return <div className={`${SIZES[size]} aspect-[800/940] ${className}`} />;

  return (
    <div ref={wrap} className={`relative z-1 aspect-[800/940] ${SIZES[size]} ${className}`} data-playing={(playing && ok) || undefined}>
      {poster && <img src={poster} alt="" className="absolute inset-0 size-full object-contain select-none pointer-events-none" style={{ visibility: playing && ok ? "hidden" : "visible", transition: "visibility 0s .3s" }} />}
      <video
        ref={a}
        src={first}
        muted
        playsInline
        loop={!secondReady}
        preload="none"
        tabIndex={-1}
        data-off={phase !== 0 || undefined}
        onPlaying={() => setPlaying(true)}
        onEnded={() => secondReady && setPhase(1)}
        className="absolute inset-0 size-full object-contain select-none pointer-events-none transition-opacity duration-300"
        style={{ opacity: phase === 0 ? 1 : 0, visibility: phase !== 0 || !ok ? "hidden" : "visible" }}
      />
      {second && (
        <video
          ref={b}
          src={second}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          data-off={phase !== 1 || undefined}
          onCanPlayThrough={() => setSecondReady(true)}
          onEnded={() => setPhase(0)}
          className="absolute inset-0 size-full object-contain select-none pointer-events-none transition-opacity duration-300"
          style={{ opacity: phase === 1 ? 1 : 0, visibility: phase !== 1 || !ok ? "hidden" : "visible" }}
        />
      )}
    </div>
  );
}
