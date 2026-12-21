"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ROUTES, PROFILE } from "@/lib/portfolio-data";

const DESKTOP_PILL_IDS = new Set(["home", "about", "experience", "skills", "projects", "resume"]);

function isRouteActive(pathname: string, href: string, activeSectionId: string | null): boolean {
  if (pathname === "/portfolio") {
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
  const isScrollHome = pathname === "/portfolio";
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
  const desktopRoutes = NAV_ROUTES.filter((route) => DESKTOP_PILL_IDS.has(route.id));

  const getSectionHref = (routeId: string) => {
    if (routeId === "home") return pathname === "/portfolio" ? "/portfolio#home" : "/";
    return `/portfolio#${routeId}`;
  };

  return (
    <header
      ref={containerRef}
      className={`sticky top-0 z-40 px-3 pt-3 transition-transform duration-300 ease-out sm:px-6 ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav
        aria-label="Primary"
        className="relative mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border border-sky-300/25 bg-[#0a1d3b]/85 px-3 py-2 shadow-[0_14px_34px_-10px_rgba(2,6,23,0.65),inset_0_1px_0_rgba(147,197,253,0.22)] backdrop-blur-md sm:px-4"
      >
        <Link
          href="/"
          className="interactive-link inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-[#102b54] px-3.5 py-1.5 text-xs font-bold tracking-wide text-white uppercase hover:bg-blue-800"
        >
          <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
          <span>{PROFILE.name}</span>
        </Link>

        {pathname !== "/" && (
          <ul className="hidden items-center gap-1 md:flex">
            {desktopRoutes.map((route) => {
              const active = route.href === activeRoute.href;
              const destination = getSectionHref(route.id);
              return (
                <li key={route.href}>
                  <Link
                    href={destination}
                    aria-current={active ? "page" : undefined}
                    className={`interactive-link rounded-full px-3 py-1.5 text-xs font-semibold ${
                      active
                        ? "bg-sky-400/20 text-white ring-1 ring-sky-300/40"
                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {route.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex items-center gap-2">
          <Link
            href="/portfolio#contact"
            className="interactive-btn hidden items-center justify-center rounded-full border border-sky-300/50 bg-gradient-to-b from-sky-400 to-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:from-sky-300 hover:to-blue-500 sm:inline-flex"
          >
            Contact Me
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="site-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="interactive-btn inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-[#12315e]/85 px-3 py-1.5 text-xs font-semibold text-white hover:border-sky-300/60"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5 text-sky-300">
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
        </div>

        {menuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setOpenForPath(null)}
              className="fixed inset-0 top-[68px] z-40 bg-[#0c1f3d]/25 backdrop-blur-[2px]"
            />
            <aside
              id="site-nav-menu"
              aria-label="Side navigation menu"
              className="fixed right-3 top-[74px] z-50 w-[min(21rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-sky-300/25 bg-gradient-to-b from-[#0e2447]/95 to-[#071327]/95 p-3 text-white shadow-[0_24px_48px_-14px_rgba(2,6,23,0.75),inset_0_1px_0_rgba(147,197,253,0.22)] backdrop-blur-xl sm:right-6"
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-sky-300/15 px-2 pb-2">
                <span className="text-xs font-semibold tracking-wider text-sky-300 uppercase">Navigation</span>
                <span className="text-xs text-slate-300">{NAV_ROUTES.length} sections</span>
              </div>
              <ul className="space-y-1.5">
                {NAV_ROUTES.map((route) => {
                  const active = route.href === activeRoute.href;
                  const destination = getSectionHref(route.id);
                  return (
                    <li key={route.href}>
                      <Link
                        href={destination}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpenForPath(null)}
                        className={`interactive-link flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                          active
                            ? "nav-item-3d-active border-sky-300/50 bg-sky-400/20 text-white"
                            : "nav-item-3d border-sky-300/15 bg-white/5 text-slate-200 hover:border-sky-300/40 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <div>
                          <p className="font-semibold">{route.label}</p>
                          <p className="text-xs text-slate-300">{route.description}</p>
                        </div>
                        {active && (
                          <span className="rounded-md bg-sky-400 px-2 py-0.5 text-[11px] font-semibold text-slate-950">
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
