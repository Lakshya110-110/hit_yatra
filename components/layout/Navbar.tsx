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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-divine",
        hidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 py-4 transition-all duration-500 sm:px-8",
          scrolled &&
            "mt-2 rounded-full border border-white/40 bg-white/40 py-3 shadow-glass backdrop-blur-xl sm:mx-6"
        )}
      >
        <a href="#top" className="flex flex-col leading-none" aria-label="Hit Yatra — home">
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
                className="group relative text-sm font-medium text-brown-muted transition-colors hover:text-brown"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-saffron transition-all duration-500 ease-divine group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-brown px-5 py-2 text-sm font-medium text-cream transition-colors duration-500 hover:bg-saffron md:inline-block"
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
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-brown transition-colors hover:bg-beige/60"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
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
