"use client";

import Link from "next/link";
import type { ReactNode } from "react";

function applyPointerTilt(event: React.PointerEvent<HTMLElement>, maxTiltDeg: number) {
  if (event.pointerType !== "mouse") return;
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const px = (event.clientX - rect.left) / rect.width - 0.5;
  const py = (event.clientY - rect.top) / rect.height - 0.5;

  const rotateX = (-py * 2 * maxTiltDeg).toFixed(2);
  const rotateY = (px * 2 * maxTiltDeg).toFixed(2);
  const glareX = ((px + 0.5) * 100).toFixed(1);
  const glareY = ((py + 0.5) * 100).toFixed(1);

  target.style.setProperty("--tilt-x", `${rotateX}deg`);
  target.style.setProperty("--tilt-y", `${rotateY}deg`);
  target.style.setProperty("--glare-x", `${glareX}%`);
  target.style.setProperty("--glare-y", `${glareY}%`);
}

function resetPointerTilt(event: React.PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  target.style.setProperty("--tilt-x", "1.1deg");
  target.style.setProperty("--tilt-y", "0deg");
  target.style.setProperty("--glare-x", "50%");
  target.style.setProperty("--glare-y", "0%");
}

interface DepthCardProps {
  as?: "div" | "article" | "section" | "aside" | "li";
  tilt?: boolean;
  className?: string;
  children: ReactNode;
}

export function DepthCard({ as = "div", tilt = false, className = "", children }: DepthCardProps) {
  const Tag = as;
  const maxTilt = tilt ? 4.0 : 1.9;
  const tiltClass = tilt ? "interactive-card-tilt" : "";

  return (
    <Tag
      onPointerMove={(event) => applyPointerTilt(event, maxTilt)}
      onPointerLeave={resetPointerTilt}
      onPointerCancel={resetPointerTilt}
      className={`${tiltClass} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}

interface DepthLinkCardProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function DepthLinkCard({ href, className = "", children }: DepthLinkCardProps) {
  return (
    <Link
      href={href}
      onPointerMove={(event) => applyPointerTilt(event, 2.4)}
      onPointerLeave={resetPointerTilt}
      onPointerCancel={resetPointerTilt}
      className={className}
    >
      {children}
    </Link>
  );
}
