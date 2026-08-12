"use client";

import { useEffect, useState } from "react";
import { site, navLinks } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Transparent at the crest of the hero, frosting into glass as you descend.
 * Auto-hides on scroll-down and reveals on scroll-up so the experience stays
 * immersive without ever trapping the visitor.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY && y > 320 && !open);
      lastY = y;
    };
    // Reveal the header whenever the pointer nears the top edge of the screen,
    // even after it has auto-hidden on scroll-down.
    const onMouseMove = (e: MouseEvent) => {
      if (e.clientY < 80) setHidden(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [open]);

  // Smooth-scroll to a section. First unlocks the intro (which otherwise holds
  // the page at the top and swallows anchor clicks), then scrolls via Lenis —
  // falling back to native smooth scroll if Lenis isn't active yet.
  const goTo = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    e.stopPropagation();
    setOpen(false);
    window.dispatchEvent(new Event("braj:skip-intro"));

    const target = href === "#top" ? null : document.querySelector(href);
    if (href !== "#top" && !target) return;

    // Unlocking the intro mounts Lenis a few frames later. Poll briefly for it
    // and scroll through Lenis (so it doesn't override us); if it never appears
    // (reduced-motion / smooth scroll disabled), fall back to native scrolling.
    const scrollNow = (lenis?: { scrollTo: (t: number | HTMLElement, o?: object) => void }) => {
      if (href === "#top") {
        if (lenis) lenis.scrollTo(0, { duration: 1.2 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (target) {
        if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -72, duration: 1.2 });
        else (target as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    let tries = 0;
    const run = () => {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number | HTMLElement, o?: object) => void } }).__lenis;
      if (lenis || tries >= 14) scrollNow(lenis);
      else {
        tries += 1;
        window.setTimeout(run, 35);
      }
    };
    requestAnimationFrame(run);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-divine",
        hidden ? "-translate-y-full" : "translate-y-0",
        // Inset the floating pill from the screen edges when scrolled — as header
        // padding, so the nav below stays centered via mx-auto instead of being
        // pushed left by a fixed margin.
        scrolled && "px-4 sm:px-6"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 py-4 transition-all duration-500 sm:px-8",
          scrolled &&
            "mt-2 rounded-full border border-white/40 bg-white/40 py-3 shadow-glass backdrop-blur-xl"
        )}
      >
        <a href="#top" onClick={(e) => goTo(e, "#top")} className="flex flex-col leading-none" aria-label="Hit Yatra — home">
          <span className="font-display text-lg font-semibold tracking-wide text-brown">
            {site.nameHindi}
          </span>
          <span className="text-[0.6rem] uppercase tracking-eyebrow text-gold">
            Hit Yatra
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => goTo(e, link.href)}
                className="group relative text-base font-medium text-brown-muted transition-colors hover:text-brown"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-saffron transition-all duration-500 ease-divine group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={(e) => goTo(e, "#contact")}
          className="hidden rounded-full bg-brown px-5 py-2 text-base font-medium text-cream transition-colors duration-500 hover:bg-saffron md:inline-block"
        >
          Join the Yatra
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={cn("h-px w-6 bg-brown transition-transform duration-300", open && "translate-y-[7px] rotate-45")} />
          <span className={cn("h-px w-6 bg-brown transition-opacity duration-300", open && "opacity-0")} />
          <span className={cn("h-px w-6 bg-brown transition-transform duration-300", open && "-translate-y-[7px] -rotate-45")} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "mx-4 overflow-hidden rounded-3xl border border-white/40 bg-white/70 backdrop-blur-2xl transition-all duration-500 ease-divine md:hidden",
          open ? "mt-2 max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <ul className="flex flex-col gap-1 p-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => goTo(e, link.href)}
                className="block rounded-xl px-4 py-3 text-brown transition-colors hover:bg-beige/60"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={(e) => goTo(e, "#contact")}
              className="mt-1 block rounded-xl bg-brown px-4 py-3 text-center font-medium text-cream"
            >
              Join the Yatra
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
