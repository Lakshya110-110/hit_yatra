"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "@/data/site";

/**
 * Persistent floating WhatsApp CTA — calm and still by default; it gently pops
 * and radiates a pulse only on hover.
 */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hit Yatra on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-300 ease-divine hover:scale-110"
    >
      {/* pulse ring — only animates while hovered */}
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40 opacity-0 transition-opacity duration-300 group-hover:animate-ping group-hover:opacity-100" />
      <FaWhatsapp size={28} className="relative" />
    </a>
  );
}
