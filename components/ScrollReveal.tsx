"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ScrollReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      el.classList.remove("scroll-reveal-above", "scroll-reveal-below");
      el.classList.add("scroll-reveal-visible");
      return;
    }

    const setVisibility = (visible: boolean, top: number) => {
      if (visible) {
        el.classList.remove("scroll-reveal-above", "scroll-reveal-below");
        el.classList.add("scroll-reveal-visible");
        return;
      }

      el.classList.remove("scroll-reveal-visible");
      if (top < 0) {
        el.classList.add("scroll-reveal-above");
        el.classList.remove("scroll-reveal-below");
      } else {
        el.classList.add("scroll-reveal-below");
        el.classList.remove("scroll-reveal-above");
      }
    };

    const rect = el.getBoundingClientRect();
    const initiallyVisible = rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
    setVisibility(initiallyVisible, rect.top);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisibility(entry.isIntersecting, entry.boundingClientRect.top);
        }
      },
      { threshold: 0.03, rootMargin: "-4% 0px -4% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
}
