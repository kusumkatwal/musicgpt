import { animate, useMotionValue } from "framer-motion";
import { useEffect, useRef, CSSProperties } from "react";
import { PromptInput } from "./main/prompt-input";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Layer {
  maxBlur: number;
  minBlur: number;
  maxOpacity: number;
  minOpacity: number;
  mixBlendMode?: CSSProperties["mixBlendMode"];
  backdropBlur?: number;
  ref: React.RefObject<HTMLDivElement | null>;
}

// ─── Math helpers ─────────────────────────────────────────────────────────────

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Bell curve: 0 at edges, peaks at t=0.5
function bell(t: number): number {
  return Math.sin(t * Math.PI); // 0 → 1 → 0
}

// ─── Color ────────────────────────────────────────────────────────────────────
// t=0 → orange (entry, left)
// t=0.5 → purple (peak, center)
// t=1 → orange (exit, right)

const ORANGE: [number, number, number] = [255, 123, 22];
const PURPLE: [number, number, number] = [234, 46, 255];

function interpolateColor(t: number): string {
  // t: 0..1, map to orange->purple->orange
  const centerStart = 0.35;
  const centerEnd = 0.85;

  let u = 0;

  if (t >= centerStart && t <= centerEnd) {
    // normalize inside center window → 0 → 1 → 0
    const mid = (t - centerStart) / (centerEnd - centerStart);
    u = mid <= 0.5 ? mid * 2 : (1 - mid) * 2;
  } else {
    u = 0; // pure orange outside center
  }

  const r = Math.round(lerp(ORANGE[0], PURPLE[0], u));
  const g = Math.round(lerp(ORANGE[1], PURPLE[1], u));
  const b = Math.round(lerp(ORANGE[2], PURPLE[2], u));
  return `rgb(${r},${g},${b})`;
}

// ─── Gradient ─────────────────────────────────────────────────────────────────
// Peak sweeps -15% → 115% (off-screen both ends → seamless loop cut)
// Spread widens at center (peak blur moment) and tightens at edges

function buildGradient(t: number): string {
  const color = interpolateColor(t);
  const peak = lerp(-20, 120, t);

  // intensity corresponds to the same t position so glow feels matched to the color.
  const raw = Math.pow(bell(t), 2.2);
  const intensity = 0.15 + raw * 0.85;
  const spreadBoost = Math.pow(intensity, 1.5);
  // Spread: narrow at edges (sharp entry/exit), wide at center (full glow)
  const leftSpread = lerp(10, 40, spreadBoost);
  const rightSpread = lerp(10, 40, spreadBoost);
  const start = (peak - leftSpread).toFixed(2);
  const end = (peak + rightSpread).toFixed(2);
  return `linear-gradient(90deg, rgba(0,0,0,0) ${start}%, ${color} ${peak.toFixed(2)}%, rgba(0,0,0,0) ${end}%)`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function GlowBar() {
  const layers: Layer[] = [
    // Outer soft bloom — barely visible at edges, full glow at center
    {
      maxBlur: 24,
      minBlur: 0,
      maxOpacity: 0.65,
      minOpacity: 0.0,
      mixBlendMode: "screen",
      backdropBlur: 24,
      ref: useRef<HTMLDivElement>(null),
    },
    // Mid glow
    {
      maxBlur: 24,
      minBlur: 0,
      maxOpacity: 0.7,
      minOpacity: 0.05,
      backdropBlur: 12,
      ref: useRef<HTMLDivElement>(null),
    },
    // Tight inner glow
    {
      maxBlur: 8,
      minBlur: 0,
      maxOpacity: 0.85,
      minOpacity: 0.1,
      mixBlendMode: "screen",
      backdropBlur: 6,
      ref: useRef<HTMLDivElement>(null),
    },
    // Sharp base bar — always present but faint at edges
    {
      maxBlur: 0,
      minBlur: 0,
      maxOpacity: 1,
      minOpacity: 0.12,
      mixBlendMode: "normal",
      backdropBlur: 0,
      ref: useRef<HTMLDivElement>(null),
    },
  ];

  const progress = useMotionValue(0);

  useEffect(() => {
    const unsub = progress.on("change", (t) => {
      const gradient = buildGradient(t);
      const intensity = bell(t);

      layers.forEach(
        ({
          ref,
          maxBlur,
          minBlur,
          maxOpacity,
          minOpacity,
          backdropBlur = 0,
        }) => {
          const el = ref.current;
          if (!el) return;
          const blurValue = lerp(minBlur, maxBlur, intensity * 1.2);
          const backdropValue = lerp(0, backdropBlur, intensity);

          el.style.background = gradient;
          // el.style.backdropFilter = `blur(${lerp(0, 24, intensity)}px)`;
          el.style.filter =
            maxBlur > 0 ? `blur(${blurValue.toFixed(1)}px)` : "none";

          el.style.backdropFilter =
            backdropBlur > 0 ? `blur(${backdropValue.toFixed(1)}px)` : "none";
          el.style.opacity = lerp(minOpacity, maxOpacity, intensity).toFixed(3);
        },
      );
    });

    const controls = animate(progress, 1, {
      duration: 2.1,
      ease: "linear", // bell curve handles the easing feel naturally
      repeat: Infinity,
      repeatType: "loop",
    });

    return () => {
      unsub();
      controls.stop();
    };
  }, []);

  return (
    <div className="relative w-full max-w-[840px] h-[135px] sm:h-[140px] flex items-center justify-center overflow-visible">
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,

          overflow: "visible",
        }}
      >
        {layers.map(({ ref, maxOpacity, minOpacity }, i) => (
          <div
            key={i}
            ref={ref}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 36,
              //   transform: `scaleY(${1 + i * 0.08})`,
              background: buildGradient(0),
              opacity: minOpacity,
              mixBlendMode: layers[i].mixBlendMode,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 z-10 mt-[3px]">
        <PromptInput />
      </div>
    </div>
  );
}
