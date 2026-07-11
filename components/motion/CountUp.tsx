"use client";

import { useEffect, useRef, useState } from "react";

// Note: comma-containing values ("1,200", "3,5×") are not supported — use
// plain "." decimals and unseparated integers, as all current metrics do.
function parseValue(value: string) {
  const m = value.match(/^([^0-9]*)([0-9]+(?:[.,][0-9]+)?)(.*)$/);
  if (!m) return null;
  const numStr = m[2].replace(",", ".");
  return {
    prefix: m[1],
    num: parseFloat(numStr),
    suffix: m[3],
    decimals: (numStr.split(".")[1] ?? "").length,
  };
}

/**
 * Animates the numeric part of a display value ("$100M+", "42ms", "99.98%")
 * from 0 to its final number when scrolled into view. SSR and no-JS render the
 * final value (no CLS, SEO-safe). Respects prefers-reduced-motion.
 */
export default function CountUp({ value, duration = 1200 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseValue(value);
    const el = ref.current;
    if (!parsed || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(`${parsed.prefix}${(parsed.num * eased).toFixed(parsed.decimals)}${parsed.suffix}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return (
    <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      {display}
    </span>
  );
}
