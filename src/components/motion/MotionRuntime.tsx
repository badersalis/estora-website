"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { revealIn } from "@/lib/reveal";

declare global {
  interface Window {
    __fxReady?: boolean;
  }
}

/** Runs the reveal observer on every route and lazy-loads Lenis on fine pointers when motion is allowed (D-013). */
export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    window.__fxReady = true;
    revealIn(document);
  }, [pathname]);

  useEffect(() => {
    if (document.documentElement.classList.contains("capture")) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let lenis: { destroy(): void } | null = null;
    let cancelled = false;
    const start = async () => {
      if (lenis || reduce.matches || !fine.matches) return;
      const { default: Lenis } = await import("lenis");
      if (cancelled || lenis || reduce.matches) return;
      // Wheel events inside [data-lenis-prevent] (mobile menu, lightbox) stay native.
      lenis = new Lenis({ autoRaf: true, syncTouch: false, anchors: true });
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };
    const onChange = () => (reduce.matches || !fine.matches ? stop() : void start());
    const idle: (cb: () => void) => void = window.requestIdleCallback ?? ((cb) => window.setTimeout(cb, 200));
    idle(() => void start());
    reduce.addEventListener("change", onChange);
    fine.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      reduce.removeEventListener("change", onChange);
      fine.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return null;
}
