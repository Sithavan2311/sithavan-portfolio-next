"use client";

import Link from "next/link";
import type { ReactNode } from "react";

const MAX_TILT_DEG = 1.5;

function applyPointerTilt(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const px = (event.clientX - rect.left) / rect.width - 0.5;
  const py = (event.clientY - rect.top) / rect.height - 0.5;

  const rotateX = (-py * 2 * MAX_TILT_DEG).toFixed(2);
  const rotateY = (px * 2 * MAX_TILT_DEG).toFixed(2);

  target.style.setProperty("--tilt-x", `${rotateX}deg`);
  target.style.setProperty("--tilt-y", `${rotateY}deg`);
}

function resetPointerTilt(event: React.PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  target.style.setProperty("--tilt-x", "1.2deg");
  target.style.setProperty("--tilt-y", "0deg");
}

interface DepthCardProps {
  as?: "div" | "article" | "section" | "aside" | "li";
  className?: string;
  children: ReactNode;
}

export function DepthCard({ as = "div", className = "", children }: DepthCardProps) {
  const Tag = as;
  return (
    <Tag
      onPointerMove={applyPointerTilt}
      onPointerLeave={resetPointerTilt}
      onPointerCancel={resetPointerTilt}
      className={className}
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
      onPointerMove={applyPointerTilt}
      onPointerLeave={resetPointerTilt}
      onPointerCancel={resetPointerTilt}
      className={className}
    >
      {children}
    </Link>
  );
}
