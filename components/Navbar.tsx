"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ROUTES, PROFILE } from "@/lib/portfolio-data";

function isRouteActive(pathname: string, href: string, activeSectionId: string | null): boolean {
  if (pathname === "/" || pathname === "/portfolio") {
    if (activeSectionId) {
      const target = NAV_ROUTES.find((route) => route.id === activeSectionId);
      return target ? target.href === href : href === "/";
    }
    return href === "/";
  }
  if (href === "/projects") {
    return pathname === "/projects" || pathname.startsWith("/projects/");
  }
  return pathname === href;
}

export default function Navbar() {
  const pathname = usePathname();
  const isScrollHome = pathname === "/" || pathname === "/portfolio";
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    if (!isScrollHome) return;

    const sectionElements = NAV_ROUTES.map((route) => document.getElementById(route.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    for (const el of sectionElements) observer.observe(el);
    return () => observer.disconnect();
  }, [isScrollHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenForPath(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const activeRoute =
    NAV_ROUTES.find((route) => isRouteActive(pathname, route.href, isScrollHome ? activeSectionId : null)) ??
    NAV_ROUTES[0];

  const toggleMenu = () => {
    setOpenForPath((current) => (current === pathname ? null : pathname));
  };

  return (
    <header ref={containerRef} className="sticky top-0 z-40 border-b border-sky-100 bg-white/95 backdrop-blur-sm">
      <nav aria-label="Primary" className="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href={isScrollHome ? "#home" : "/"}
            className="interactive-link inline-block rounded-md px-1.5 py-1 text-base font-semibold tracking-tight text-sky-800 hover:text-sky-700 active:text-sky-900"
          >
            {PROFILE.name}
          </Link>
          <span className="hidden text-xs font-medium text-sky-700 sm:inline" aria-hidden="true">
            / {activeRoute.label}
          </span>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="site-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="interactive-btn inline-flex items-center gap-2 rounded-md border border-sky-200 bg-white px-3.5 py-1.5 text-sm font-medium text-sky-800 hover:border-sky-300 hover:bg-sky-50 active:bg-sky-100"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4 text-sky-700"
          >
            {menuOpen ? (
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            )}
          </svg>
        </button>

        {menuOpen && (
          <div
            id="site-nav-menu"
            className="absolute left-4 right-4 top-full mt-2 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-xl border border-sky-200 bg-white p-2 shadow-lg shadow-sky-950/10 sm:left-auto sm:right-6 sm:w-72"
          >
            <ul className="space-y-1">
              {NAV_ROUTES.map((route) => {
                const active = route.href === activeRoute.href;
                const destination = pathname === "/portfolio" ? `/portfolio#${route.id}` : `/#${route.id}`;
                return (
                  <li key={route.href}>
                    <Link
                      href={destination}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenForPath(null)}
                      className={`interactive-link flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                        active
                          ? "bg-sky-50 text-sky-900 ring-1 ring-sky-200"
                          : "text-slate-700 hover:bg-sky-50/80 hover:text-sky-800 active:bg-sky-100"
                      }`}
                    >
                      <span>{route.label}</span>
                      {active && <span className="text-xs font-semibold text-sky-700">Current</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
