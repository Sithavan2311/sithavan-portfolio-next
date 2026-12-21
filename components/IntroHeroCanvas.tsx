"use client";

import { useEffect, useRef } from "react";

const BAND_COUNT = 3;

export default function IntroHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.className = "h-full w-full block";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 420;
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const drawAurora = (elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let band = 0; band < BAND_COUNT; band += 1) {
        const baseY = height * (0.44 + band * 0.14) + pointerY * (10 + band * 6);
        const speed = 0.55 + band * 0.22;
        const amp = 26 + band * 8;
        const freq = 0.0065 + band * 0.0018;
        const alpha = 0.14 - band * 0.03;

        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width + 24; x += 24) {
          const phase = x * freq + elapsedSec * speed + band * 1.4 + pointerX * 0.35;
          const y = baseY + Math.sin(phase) * amp + Math.cos(phase * 0.55) * (amp * 0.35);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - amp, 0, height);
        grad.addColorStop(0, `rgba(125, 211, 252, ${alpha})`);
        grad.addColorStop(0.5, `rgba(56, 189, 248, ${alpha * 0.7})`);
        grad.addColorStop(1, "rgba(15, 41, 74, 0)");
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawAurora(0);
      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        canvas.remove();
      };
    }

    let frameId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      drawAurora((now - startTime) / 1000);
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.remove();
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
