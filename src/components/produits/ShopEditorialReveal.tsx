"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ShopEditorialReveal({ children, className }: { children: ReactNode; className?: string }) {
  const section = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = section.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || reduced.matches || !("IntersectionObserver" in window)) return;

    let cancelled = false;
    let revert: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void import("gsap").then(({ gsap }) => {
        if (cancelled || reduced.matches) return;
        const context = gsap.context(() => {
          gsap.fromTo(node, { y: 8 }, { y: 0, duration: 0.4, ease: "power3.out", clearProps: "transform" });
        }, node);
        revert = () => context.revert();
      }).catch(() => undefined);
    }, { threshold: 0.12 });
    observer.observe(node);
    const handlePreference = () => { if (reduced.matches) revert?.(); };
    reduced.addEventListener("change", handlePreference);
    return () => {
      cancelled = true;
      observer.disconnect();
      reduced.removeEventListener("change", handlePreference);
      revert?.();
    };
  }, []);

  return <div className={className} ref={section}>{children}</div>;
}
