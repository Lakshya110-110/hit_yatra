"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Routes that manage their own scroll (e.g. the standalone scroll-to-expand
 * darshan) and must NOT be hijacked by Lenis.
 */
const NO_SMOOTH_SCROLL = ["/experience"];

/**
 * The home page opens with a scroll-to-expand video intro that owns the wheel /
 * touch scroll while the media expands. Lenis must stay OFF until that intro is
 * fully expanded, then take over for the rest of the pilgrimage. The intro
 * dispatches these window events (see sections/IntroExperience.tsx).
 */
const INTRO_EXPANDED = "braj:intro-expanded";
const INTRO_COLLAPSED = "braj:intro-collapsed";

/**
 * Lenis smooth scrolling, driven by GSAP's ticker and wired to ScrollTrigger so
 * every pinned/scrubbed animation stays in sync. Disabled for reduced-motion
 * users, on self-scrolling routes, and while the home intro is expanding.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const pathname = usePathname();
  const routeDisabled = NO_SMOOTH_SCROLL.some((p) => pathname?.startsWith(p));
  const gatedByIntro = pathname === "/";

  const [introExpanded, setIntroExpanded] = useState(false);

  // The home intro tells us when the media has fully expanded / collapsed.
  useEffect(() => {
    const onExpand = () => setIntroExpanded(true);
    const onCollapse = () => setIntroExpanded(false);
    window.addEventListener(INTRO_EXPANDED, onExpand);
    window.addEventListener(INTRO_COLLAPSED, onCollapse);
    return () => {
      window.removeEventListener(INTRO_EXPANDED, onExpand);
      window.removeEventListener(INTRO_COLLAPSED, onCollapse);
    };
  }, []);

  const active =
    !reduced && !routeDisabled && (!gatedByIntro || introExpanded);

  useEffect(() => {
    if (!active) return;

    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Expose the live instance so controls (e.g. the navbar) can scrollTo.
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // The home intro can shift layout before Lenis takes over; recalculate all
    // ScrollTrigger positions (e.g. the pinned Sacred Journey) once it's live.
    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    // Let anchor links (#about, #contact) scroll smoothly through Lenis.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(refreshId);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [active]);

  return <>{children}</>;
}
