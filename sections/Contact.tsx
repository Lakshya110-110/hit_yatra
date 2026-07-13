"use client";

import { FaInstagram, FaWhatsapp, FaPhone } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { site, whatsappUrl } from "@/data/site";

/**
 * Contact — a glass panel of warm, glowing links: both Instagram handles, the
 * phone line, and a prominent WhatsApp CTA (mirrored by the floating button).
 */
export function Contact() {
  const links = [
    {
      icon: FaInstagram,
      label: site.socials.akshay.label,
      value: site.socials.akshay.handle,
      href: site.socials.akshay.url,
      external: true,
    },
    {
      icon: FaInstagram,
      label: site.socials.hityatra.label,
      value: site.socials.hityatra.handle,
      href: site.socials.hityatra.url,
      external: true,
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: site.contact.phone,
      href: site.contact.phoneHref,
      external: false,
    },
  ];

  return (
    <section id="contact" className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Walk with us" title="Begin Your Yatra" />

        <Reveal className="mt-12">
          <GlassCard className="p-8 sm:p-10">
            <p className="mb-8 text-center font-quote text-xl italic text-brown-muted">
              Reach out, and let us welcome you into the divine family of Braj.
            </p>

            <ul className="flex flex-col gap-3">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-transparent bg-white/40 px-5 py-4 transition-all duration-500 ease-divine hover:border-gold/50 hover:bg-white/70 hover:shadow-glow"
                    >
                      <span className="flex items-center gap-4">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-saffron/10 text-saffron transition-colors group-hover:bg-saffron group-hover:text-cream">
                          <Icon size={18} />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-eyebrow text-gold">{link.label}</span>
                          <span className="font-medium text-brown">{link.value}</span>
                        </span>
                      </span>
                      <FiArrowUpRight className="text-brown-muted transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-saffron" />
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 font-medium text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,0.7)] transition-transform duration-500 ease-divine hover:scale-[1.02]"
            >
              <FaWhatsapp size={22} /> Message us on WhatsApp
            </a>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
