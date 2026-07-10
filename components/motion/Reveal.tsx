"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

let sharedObserver: IntersectionObserver | null = null;
const onReveal = new WeakMap<Element, () => void>();

function getObserver() {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            onReveal.get(e.target)?.();
            sharedObserver!.unobserve(e.target);
            onReveal.delete(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
  }
  return sharedObserver;
}

/**
 * Scroll-reveal wrapper. SSR/no-JS renders content fully visible; on hydration,
 * elements still below the viewport get the .reveal treatment and animate in
 * on first intersection. Elements already on screen at mount are left visible
 * (no flash). prefers-reduced-motion is handled by the existing CSS rule.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"static" | "hidden" | "visible">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Already (partially) on screen at mount → don't hide what the user can see.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setPhase("hidden");
    onReveal.set(el, () => setPhase("visible"));
    const obs = getObserver();
    obs.observe(el);
    return () => {
      obs.unobserve(el);
      onReveal.delete(el);
    };
  }, []);

  const cls = [phase !== "static" ? "reveal" : "", phase === "visible" ? "visible" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div ref={ref} className={cls || undefined} style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}>
      {children}
    </div>
  );
}
