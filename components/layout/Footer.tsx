import { FaInstagram, FaWhatsapp, FaPhone } from "react-icons/fa6";
import { site, navLinks, whatsappUrl } from "@/data/site";

/**
 * Minimal, reverent footer — sits beneath the finale on the deep twilight sky.
 */
export function Footer() {
  const year = 2026;

  return (
    <footer className="relative z-10 border-t border-white/10 bg-twilight/80 px-6 py-14 text-cream/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-2xl tracking-wide text-cream">{site.nameHindi}</span>
          <span className="text-xs uppercase tracking-eyebrow text-gold">{site.tagline}</span>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-cream/70 transition-colors hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <a href={site.socials.hityatra.url} target="_blank" rel="noopener noreferrer" aria-label="Hit Yatra on Instagram" className="text-cream/70 transition-colors hover:text-gold">
            <FaInstagram size={20} />
          </a>
          <a href={site.socials.akshay.url} target="_blank" rel="noopener noreferrer" aria-label="Akshay Harivanshi on Instagram" className="text-cream/70 transition-colors hover:text-gold">
            <FaInstagram size={20} />
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-cream/70 transition-colors hover:text-gold">
            <FaWhatsapp size={20} />
          </a>
          <a href={site.contact.phoneHref} aria-label="Call Hit Yatra" className="text-cream/70 transition-colors hover:text-gold">
            <FaPhone size={18} />
          </a>
        </div>

        <p className="font-quote text-lg italic text-gold">राधे राधे 🌸</p>

        <p className="text-xs text-cream/50">
          © {year} {site.name}. Made with devotion for the land of Braj.
        </p>
      </div>
    </footer>
  );
}
