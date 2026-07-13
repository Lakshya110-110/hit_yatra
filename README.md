# Hit Yatra — The Experience of Braj 🌸

A cinematic, scroll-driven digital pilgrimage. Not a website — an experience.

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · GSAP +
ScrollTrigger · Framer Motion · Lenis smooth scroll · React Icons**. Every
background is a hand-authored SVG/CSS scene that can be swapped for real photos
or video without touching component code.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start   # production
```

## The story (scroll order)

`Hero → About → Why It Began → Sacred Journey Timeline → Sacred Places →
Gallery → Testimonials → Statistics → FAQ → Contact → Finale`

The sky behind everything (`ScrollBackdrop`) warms from dawn to dusk as you
descend, so the whole page reads as one continuous passage of light.

## Project structure

```
app/            layout (fonts, SEO, providers, overlays) · page · globals · robots · sitemap
components/
  backgrounds/  MediaBackground (the swap-point) · SceneTile · Petals · LightRays
                 Fog · Clouds · TempleSilhouette · GrainOverlay
  layout/       Navbar · Footer
  providers/    SmoothScrollProvider (Lenis ⇄ GSAP)
  ui/           Reveal · SectionHeading · GlassCard · ScrollBackdrop
                 ScrollProgress · CustomCursor · MusicButton · WhatsAppButton
sections/       Hero · About · WhyBegan · Timeline · Places · Gallery
                 Testimonials · Stats · Faq · Contact · Finale
animations/     gsap (plugin registration) · variants (Framer vocabulary)
hooks/          usePrefersReducedMotion · useMediaQuery
data/           site · about · whyBegan · timeline · places · gallery
                 testimonials · stats · faq       ← all content lives here
lib/            cn · fonts · cloudinary · supabase (CMS seam)
public/         images · videos · audio           ← drop real assets here
```

## Adding your real content

Everything is **data-driven** — you rarely touch components:

| To change…            | Edit…                       |
| --------------------- | --------------------------- |
| Contact / socials / brand | `data/site.ts`          |
| Sacred Places         | `data/places.ts` (+ images) |
| Gallery               | `data/gallery.ts` (+ media) |
| Testimonials          | `data/testimonials.ts`      |
| Journey stops         | `data/timeline.ts`          |
| Statistics            | `data/stats.ts`             |
| FAQ                   | `data/faq.ts`               |
| Background music      | `public/audio/` + `site.audio` |

See the `README.md` inside each `public/*` folder for asset tips and free
sources.

## Swapping SVG scenes for real media

Backgrounds flow through `<MediaBackground image | video | poster>`. Provide a
path and it renders the media; omit it and the animated SVG scene plays. So the
site is beautiful today with zero assets and upgrades the moment you add yours.

## Ready for a CMS (Supabase / Cloudinary)

`lib/supabase.ts` is the single seam: give each `getX()` a Supabase query and the
sections keep working unchanged. `lib/cloudinary.ts` lets any data `src` be a
local path, a remote URL, or a Cloudinary public id. Add hostnames in
`next.config.mjs` when you point at a CDN.

## Accessibility & performance

- Full **reduced-motion** support — animations degrade to a calm static
  experience; the pinned timeline becomes a vertical list; the custom cursor and
  petal canvas switch off.
- Semantic landmarks, ARIA labels on all controls, keyboard-navigable lightbox
  and accordion, visible focus targets.
- `next/font` (self-hosted Cinzel / Inter / Cormorant), `next/image`, lazy media,
  code-split client sections, no heavy background libraries.

राधे राधे 🌸
