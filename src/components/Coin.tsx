import { useEffect, useRef, useState } from "react";

export interface CoinProps {
  /** mp4/webm with alpha; the site ships hq/light webm pairs (coinflip-2 = swapwallet logo loop) */
  src?: string;
  poster?: string;
  /** loop 1 flips between coin logos (btc → ton → usdt → swapwallet); loop 2 is the swapwallet mark */
  src2?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  autoplay?: boolean;
}

// exact .hero-coin{inline-size:min(30rem,100%)} — never wider than its column, or the video overflows
const SIZES = { sm: "w-40", md: "w-[min(30rem,100%)]", lg: "w-[min(32rem,100%)]" };

/**
 * Spinning hero coin. Mirrors the original <HeroCoin/> behaviour:
 *  - two alternating loops (onEnded → switch)
 *  - plays only while in the viewport
 *  - poster shown until the first frame is ready
 */
export function Coin({ src, src2, poster, className = "", size = "md", autoplay = true }: CoinProps) {
  const a = useRef<HTMLVideoElement>(null);
  const b = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<0 | 1>(0);
  const [secondReady, setSecondReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !autoplay) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [autoplay]);

  useEffect(() => {
    const [cur, other] = phase === 0 ? [a.current, b.current] : [b.current, a.current];
    other?.pause();
    if (other) other.currentTime = 0;
    if (visible && cur) cur.play().catch(() => {});
    else cur?.pause();
  }, [phase, visible, src, src2]);

  if (!src) return <div className={`${SIZES[size]} aspect-[800/940] ${className}`} />;

  return (
    <div ref={wrap} className={`relative ${SIZES[size]} aspect-[800/940] ${className}`} data-playing={playing || undefined}>
      {poster && <img src={poster} alt="" className={`absolute inset-0 size-full object-contain transition-[visibility] delay-300 ${playing ? "invisible" : "visible"}`} />}
      <video
        ref={a}
        src={src}
        muted
        playsInline
        loop={!secondReady}
        preload="none"
        tabIndex={-1}
        data-off={phase !== 0 || undefined}
        onPlaying={() => setPlaying(true)}
        onEnded={() => secondReady && setPhase(1)}
        className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${phase === 0 ? "opacity-100" : "opacity-0"} ${phase !== 0 ? "invisible" : ""}`}
      />
      {src2 && (
        <video
          ref={b}
          src={src2}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          data-off={phase !== 1 || undefined}
          onCanPlayThrough={() => setSecondReady(true)}
          onEnded={() => setPhase(0)}
          className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${phase === 1 ? "opacity-100" : "opacity-0"} ${phase !== 1 ? "invisible" : ""}`}
        />
      )}
    </div>
  );
}
