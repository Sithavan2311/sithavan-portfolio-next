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
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const lastScrollY = useRef(0);
  const containerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 48) {
        setHiddenOnScroll(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (delta > 10) {
        setHiddenOnScroll(true);
      } else if (delta < -10) {
        setHiddenOnScroll(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const navVisible = menuOpen || !hiddenOnScroll;

  return (
    <header
      ref={containerRef}
      className={`sticky top-0 z-40 border-b border-blue-100/90 bg-white/90 shadow-[0_6px_20px_-12px_rgba(15,41,74,0.16)] backdrop-blur-md transition-transform duration-300 ease-out ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav aria-label="Primary" className="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href={isScrollHome ? "#home" : "/"}
            className="interactive-link inline-block rounded-md px-1.5 py-1 text-base font-bold tracking-tight text-[#0f294a] hover:text-blue-700 active:text-blue-900"
          >
            {PROFILE.name}
          </Link>
          <span className="hidden text-xs font-medium text-blue-700 sm:inline" aria-hidden="true">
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
          className="interactive-btn inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-3.5 py-1.5 text-sm font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4 text-blue-700"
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
          <>
            <div
              aria-hidden="true"
              onClick={() => setOpenForPath(null)}
              className="fixed inset-0 top-[61px] z-40 bg-[#0c1f3d]/20 backdrop-blur-[2px]"
            />
            <aside
              id="site-nav-menu"
              aria-label="Side navigation menu"
              className="fixed right-3 top-[69px] z-50 w-[min(21rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-5.25rem)] overflow-y-auto rounded-2xl border border-blue-200/90 bg-gradient-to-b from-white to-slate-50/95 p-3 shadow-[0_24px_48px_-14px_rgba(12,31,61,0.28),inset_0_1px_0_rgba(255,255,255,0.95)] sm:right-6"
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-blue-100 px-2 pb-2">
                <span className="text-xs font-semibold tracking-wider text-blue-800 uppercase">Navigation</span>
                <span className="text-xs text-slate-500">{NAV_ROUTES.length} sections</span>
              </div>
              <ul className="space-y-1.5">
                {NAV_ROUTES.map((route) => {
                  const active = route.href === activeRoute.href;
                  const destination = pathname === "/portfolio" ? `/portfolio#${route.id}` : `/#${route.id}`;
                  return (
                    <li key={route.href}>
                      <Link
                        href={destination}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpenForPath(null)}
                        className={`interactive-link flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                          active
                            ? "nav-item-3d-active border-blue-300 bg-gradient-to-r from-blue-50 to-sky-50 text-[#0f294a]"
                            : "nav-item-3d border-slate-200/80 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50/70 hover:text-[#0f294a]"
                        }`}
                      >
                        <div>
                          <p className="font-semibold">{route.label}</p>
                          <p className="text-xs text-slate-500">{route.description}</p>
                        </div>
                        {active && (
                          <span className="rounded-md bg-blue-700 px-2 py-0.5 text-[11px] font-semibold text-white">
                            Active
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </>
        )}
      </nav>
    </header>
  );
}
