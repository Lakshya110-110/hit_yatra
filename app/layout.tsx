import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/data/site";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollBackdrop } from "@/components/ui/ScrollBackdrop";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { GrainOverlay } from "@/components/backgrounds/GrainOverlay";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { MusicButton } from "@/components/ui/MusicButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Hit Yatra",
    "Braj",
    "Vrindavan",
    "Barsana",
    "Radha Vallabh",
    "Bhakti",
    "Kirtan",
    "Spiritual pilgrimage",
    "Radha Naam",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: site.url },
};

export const viewport: Viewport = {
  themeColor: "#faf6ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SmoothScrollProvider>
          {/* Ambient persistent layers */}
          <ScrollBackdrop />
          <ScrollProgress />
          <GrainOverlay />
          <CustomCursor />

          <Navbar />
          <main>{children}</main>
          <Footer />

          {/* Floating controls */}
          <MusicButton />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
