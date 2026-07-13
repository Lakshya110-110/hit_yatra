# PROJECT_CONTEXT.md — Hit Yatra

> **Handoff document for a new machine / new Claude Code session.**
> Everything needed to continue development without the previous chat.
> Last updated: 2026-07-11.

---

## 1. Project Overview & Goals

**Hit Yatra — "The Experience of Braj."** A cinematic, scroll-driven storytelling
website for a spiritual pilgrimage (yatra) through the sacred land of Braj
(Vrindavan, Barsana, Nandgaon, Govardhan). It is a *digital pilgrimage*, not a
typical website — the whole page tells a story as you scroll, in the spirit of
Apple product pages and Awwwards-winning sites.

- **Mission:** spread the love, devotion and experience of Hit Yatra; connect
  devotees with Braj through Bhakti, Seva, Satsang and Radha Naam.
- **Mood:** elegant, spiritual, premium, minimal, warm, divine, immersive.
- **Audience:** devotees (India-first, English content), viewed on web + mobile.
- **Primary goal now:** a polished, production-ready marketing/experience site.
  A CMS (Supabase) and real media are planned but not yet wired.

The project location on the old machine was **`D:\lakshya\HIT YATRA`**.

---

## 2. Current Architecture

**Frontend-only application.** There is **no backend, no database, and no API
layer yet.**

- **Frontend:** Next.js 15 (App Router) single-page cinematic site + one extra
  route (`/experience`).
- **Backend:** none. No `/app/api` routes exist.
- **Database:** none. All content is typed TypeScript data in `/data/*.ts`.
- **Services/integrations:** none active. Cloudinary and Supabase are
  *scaffolded but not connected* (see §16).
- **Rendering:** fully static — all routes prerender at build (`○ (Static)`).
- **State:** local component state + custom window events for cross-component
  coordination (see the Lenis intro-gating in §11). No global store.

Data flow: `data/*.ts` → section components → rendered UI. The single seam for a
future backend is `lib/supabase.ts` (swap local data for DB queries there without
touching any UI).

---

## 3. Tech Stack & Versions

From `package.json` (exact pinned ranges):

| Package | Version | Purpose |
|---|---|---|
| next | ^15.5.20 | App Router framework (patched; 15.1.3 had a CVE) |
| react / react-dom | ^19.0.0 | UI |
| typescript | ^5.7.2 | Types |
| tailwindcss | ^3.4.17 | Styling (v3, **not** v4) |
| gsap | ^3.12.5 | ScrollTrigger pin/scrub animations |
| framer-motion | ^11.11.17 | Reveal / in-view / scroll-linked animations |
| lenis | ^1.1.18 | Smooth scrolling (package is `lenis`, not `@studio-freight/lenis`) |
| react-icons | ^5.4.0 | Icons (the project's icon standard; **not** lucide) |
| autoprefixer / postcss | ^10.4.20 / ^8.4.49 | CSS pipeline |

- **Node:** built/tested on Node 24. Node 18+ should be fine.
- **Fonts:** loaded via `next/font/google` — **only Inter** now. Typography is
  unified on an **SF Pro system stack** with Inter as the free cross-platform
  fallback (see §11). Cinzel & Cormorant were retired.

---

## 4. Folder Structure & Purpose

```
app/
  layout.tsx        Root layout: fonts, SEO metadata, providers, global overlays, Footer
  page.tsx          Homepage — composes all sections in scroll order
  globals.css       Tailwind directives, CSS tokens (--cream, --font-sf, …), keyframes
  robots.ts         SEO robots
  sitemap.ts        SEO sitemap
  experience/page.tsx   Standalone /experience route (scroll-to-expand darshan)

components/
  backgrounds/      Cinematic SVG/CSS/canvas scenes — all swappable:
                      MediaBackground (the image/video/SVG swap-point), SceneTile
                      (warmth-keyed placeholder scenes), Petals, RosePetals,
                      LightRays, Fog, Clouds, TempleSilhouette, GrainOverlay
  layout/           Navbar, Footer
  providers/        SmoothScrollProvider (Lenis ⇄ GSAP ScrollTrigger, intro-gated)
  ui/               Reveal, SectionHeading, GlassCard, ScrollBackdrop,
                      ScrollProgress, CustomCursor, MusicButton, WhatsAppButton,
                      scroll-expansion-hero (integrated component),
                      zoom-parallax (integrated component)

sections/           One file per page section (see §7 for the list & order)

animations/
  gsap.ts           Registers GSAP + ScrollTrigger once (client only)
  variants.ts       Shared Framer Motion variants + VIEWPORT config

hooks/
  useMediaQuery.ts          + useIsDesktop / useIsTouch
  usePrefersReducedMotion.ts

lib/
  cn.ts             classnames helper (no external dep)
  fonts.ts          next/font (Inter) + fontVariables
  cloudinary.ts     resolveMedia() — local path / URL / Cloudinary id
  supabase.ts       CMS-ready STUB (returns local data today)

data/                All site content (typed): about, whyBegan, timeline, places,
                     gallery, testimonials, stats, faq, site (brand/nav/contact)

public/
  images/           hit-yatra-guru.jpg, hit-yatra-charan.jpg, hit-yatra-temple.webp,
                     hit-yatra-poster.jpg, wp9418949.webp, + README
  videos/           hit-yatra-braj.mp4 (hero intro footage) + README
  audio/            (empty) — drop divine-flute.mp3 here + README
  fonts/            README only — SF Pro self-hosting recipe

hit-yatra.html      Standalone single-file version of the site (see §6/§20)
.claude/launch.json Dev-server launch config (port 3005)
```

**Naming:** integrated third-party components keep their original kebab-case
filenames (`scroll-expansion-hero.tsx`, `zoom-parallax.tsx`); everything else is
PascalCase. The `@/*` import alias maps to the project root (see `tsconfig.json`).

---

## 5. Environment Variables & Configuration

The site **runs fully with zero env vars** (all content is local). All variables
below are **optional** and only needed when connecting external services. Copy
`.env.example` → `.env.local` and fill in when ready. **No secrets are committed.**

```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=   # optional — hosted images/videos
NEXT_PUBLIC_SUPABASE_URL=            # optional — future CMS
NEXT_PUBLIC_SUPABASE_ANON_KEY=       # optional — future CMS
```

- `next.config.mjs` allow-lists remote image hosts (Cloudinary, Unsplash, Pexels,
  `**.supabase.co`). Add your CDN hostname there before using remote `next/image`.
- No API keys, DB URLs, or tokens exist yet.

---

## 6. Current Implementation Status

**Status: feature-complete v1 frontend. Production-buildable, no known errors.**

- `npm run build` passes cleanly (types + lint) — all routes prerender static.
- Runs in dev on **port 3005** (chosen to avoid a clash with another project on
  3000). Plain `npm run dev` uses 3000 — both are fine on a fresh machine.
- Real media is partially in place: guru portrait, charan (feet), temple photo,
  and a transcoded Braj video. Most gallery/places tiles still render animated
  **SVG placeholder scenes** until real photos are added.
- There is also a **standalone `hit-yatra.html`** — the entire experience
  distilled into one self-contained file (inline CSS/JS, offline-capable) for
  sharing a preview without running the dev server. It is a *separate deliverable*
  and does not need to stay in sync with the React app.

---

## 7. Features Completed

Homepage scroll order (`app/page.tsx`):

1. **IntroExperience** — scroll-to-expand video hero. Braj footage over the
   Krishna Janmabhoomi temple; the video expands to fill the screen as you
   scroll. Owns the scroll while expanding (Lenis is gated off until it finishes).
2. **About** — evenly-centred story blocks + a symmetric gold-framed pull-quote.
3. **WhyBegan** — vertical timeline (Mission/Vision/Objectives/Organisers) with a
   self-drawing gold thread and breathing nodes.
4. **Timeline (Sacred Journey)** — GSAP-pinned horizontal scrub through 7 stops;
   header in normal flow above the track (no overlap). Reduced-motion fallback is
   a vertical list.
5. **Places** — premium cards with hover zoom + expandable detail modal
   (History/Importance/Location/Map). SVG scene when no photo.
6. **Gallery** — masonry, category filters, keyboard lightbox. Real photos where
   provided, SVG scenes otherwise. Guru portrait included.
7. **GuruDarshan** — **zoom-parallax** cinematic darshan; the guru portrait zooms
   to fill, framed by temple/poster/scenes.
8. **Testimonials** — dual opposite-direction glass marquees, pause on hover.
9. **Stats** — animated count-up counters (one-shot).
10. **Faq** — accordion (one open at a time).
11. **Contact** — glass panel with both Instagram handles, phone, WhatsApp CTA.
12. **Finale** — full-bleed **charan (guru's feet)** with a **rose-petal shower**
    falling on them; closing vow + "राधे राधे 🌸".

Persistent/global (in `layout.tsx`): Navbar (auto-hide, frosts on scroll),
Footer, ScrollBackdrop (scroll-warming sky), ScrollProgress (gold thread),
GrainOverlay, **CustomCursor** (saffron dot + ring + comet trail),
**MusicButton** (never autoplays), **WhatsAppButton** (pops on hover only).

Also: `/experience` standalone route (ExperienceHero + scroll-expansion-hero).
Full **reduced-motion** support throughout. SEO metadata, robots, sitemap.
Responsive (no horizontal overflow; mobile nav menu).

---

## 8. Features In Progress

Nothing is mid-implementation — the last sessions were iterative polish. The
natural *next* work (not yet started) is real content + CMS wiring (§9, §18).

---

## 9. Planned Features / Roadmap

- **Real media pass:** replace SVG placeholder scenes in Gallery & Places with
  real Hit Yatra photos; add hero video variants; add the `divine-flute.mp3` loop.
- **Supabase CMS:** make Gallery, Testimonials, Places data-driven from a DB via
  the `lib/supabase.ts` seam (schema sketch in §13).
- **Cloudinary:** move heavy media to Cloudinary via `resolveMedia()`.
- **Registration/enquiry flow:** currently WhatsApp/Instagram only; a proper
  enquiry form + submission endpoint could be added (would introduce the first
  backend route).
- **i18n (Hindi):** content is English-first; a Hindi toggle is a likely ask.
- **Deploy:** Vercel (recommended) or static export.

---

## 10. Outstanding Bugs, Limitations & Technical Debt

- **No automated tests.** No test runner configured.
- **`sections/Hero.tsx` is dead code** — the original dawn hero, replaced on the
  homepage by `IntroExperience`. Kept intentionally in case the client wants it
  back; safe to delete otherwise.
- **`public/images/wp9418949.webp`** was added outside the assistant's changes and
  is **not referenced anywhere** — verify its purpose or remove.
- **SF Pro only renders on Apple devices** (license forbids self-hosting). On
  Windows/Android it falls back to Inter by design (see §11/§16).
- **Video weight:** `hit-yatra-braj.mp4` is ~17 MB. Fine on desktop; consider a
  smaller/720p variant for mobile.
- **`hit-yatra.html`** duplicates the site as a single file; it will drift from
  the React app unless manually updated. It's a share-only artifact.
- The zoom-parallax section is tall (`300vh`) — intentional, but long; can be
  shortened if desired.
- Stat counters and the Gallery masonry are deliberately **one-shot** (not
  bidirectional) unlike the rest of the reveals.

---

## 11. Important Design Decisions (and Why)

- **Lenis is gated on the homepage.** `IntroExperience` hijacks wheel/touch scroll
  while its video expands, which would fight Lenis. So `SmoothScrollProvider`
  keeps Lenis **off** on `/` until the intro dispatches
  **`braj:intro-expanded`** (and off again on **`braj:intro-collapsed`**). Lenis
  is fully disabled on `/experience` (in the `NO_SMOOTH_SCROLL` list). After Lenis
  starts, it calls `ScrollTrigger.refresh()` so the pinned timeline measures
  correctly.
- **Use GSAP `fromTo()`, never `.from()`** for entrance animations. Under React
  StrictMode's dev double-mount, `.from()` can leave elements stuck at their
  start (invisible). This bit the hero CTA and the timeline panels — both fixed
  with explicit `fromTo`/always-visible content.
- **Tailwind opacity modifier does NOT work on our hex CSS variables.**
  `text-gold/[0.05]` compiles to invalid CSS (needs RGB channels, not a hex) and
  silently falls back to the inherited color. Use the **`opacity-[…]` utility**
  instead (this caused the ॐ watermark to render dark brown).
- **Native cursor is hidden only via a JS-added class** (`has-custom-cursor` on
  `<html>`). If the custom cursor never mounts (touch/reduced-motion/error), the
  native cursor stays — the pointer can never fully disappear.
- **Reveals are bidirectional** (`VIEWPORT.once = false`) with a blur+rise, so
  text animates in AND out on scroll up/down — inspired by the hero.
- **SVG/CSS-first backgrounds, swappable for real media.** Every background flows
  through `MediaBackground` (image/video/SVG fallback) and `SceneTile`
  (warmth-keyed placeholder). The site looks finished with zero photos and
  upgrades by dropping files into `/public` (or Cloudinary) — no component edits.
- **Typography unified on SF Pro/Inter.** SF Pro is Apple-only + can't be legally
  self-hosted, so the stack (`--font-sf`) prefers SF Pro and falls back to the
  free, open Inter everywhere else. Cinzel/Cormorant were retired for a uniform,
  modern (Apple/Linear-style) look at the client's request.
- **react-icons, not lucide** — the codebase's icon standard.
- **`.MOV` must be transcoded.** Browsers don't reliably play `.MOV`; the client's
  `IMG_7536.MOV` was converted to `mp4` (H.264, faststart, muted) with a static
  ffmpeg binary (`ffmpeg-static` via npm; there's no system ffmpeg).

---

## 12. Coding Conventions & Standards

- **TypeScript, strict mode.** `@/*` path alias → project root.
- **Client components** (`"use client"`) for anything using GSAP/Framer/DOM;
  `app/page.tsx` & `layout.tsx` stay server components that import client sections.
- **Data-driven:** all copy/content lives in `/data/*.ts` (typed). Components
  render data; rarely hardcode text.
- **Reusable primitives:** `Reveal`, `SectionHeading`, `GlassCard`, `MediaBackground`.
- **Motion vocabulary is shared** in `animations/variants.ts` — change reveal feel
  there, it propagates site-wide.
- **Accessibility:** `aria-hidden` on decorative layers, ARIA labels on controls,
  keyboard-navigable lightbox/accordion, full reduced-motion fallbacks.
- **Tailwind tokens** map to CSS variables (colors, fonts, shadows, easing) in
  `tailwind.config.ts` + `globals.css`. Prefer tokens over ad-hoc values.
- One section per file in `/sections`; one concern per component.

---

## 13. Database Schema & Models

**No database exists.** Content is typed TypeScript in `/data`. When Supabase is
introduced, mirror these shapes (already the TS interfaces in the data files):

- **gallery** — `{ id, category (Darshan|Kirtan|Parikrama|Seva|Moments|Blessings),
  type (image|video), src, poster?, caption, span (sm|md|lg), tone (0..1) }`
- **testimonials** — `{ id, quote, name, place }`
- **places** — `{ id, name, subtitle, scene (hill|temple|river|grove), image?,
  history, importance, location, mapUrl, gallery[] }`
- **timeline (journeyStops)** — `{ id, title, caption, glyph, warmth (0..1) }`
- **stats** — `{ id, value, suffix, label }`
- **faq** — `{ id, question, answer }`
- **whyBegan** — `{ id, label, title, body, icon }`
- **about / site** — copy, brand, nav links, contact, socials, audio config.

The migration path is designed to be UI-transparent: implement `getGallery()`,
`getTestimonials()`, `getPlaces()` in `lib/supabase.ts` and the sections keep
working.

---

## 14. API Endpoints & Status

**None.** No `/app/api` routes. `lib/supabase.ts` exposes async stubs
(`getGallery`, `getTestimonials`, `getPlaces`) that currently return local data —
these are the intended insertion points for real queries, not HTTP endpoints.

---

## 15. Commands (Install / Build / Run / Test / Deploy)

```bash
# from the project root (the HIT YATRA folder)
npm install            # install dependencies

npm run dev            # dev server on http://localhost:3000
npm run dev -- -p 3005 # dev on port 3005 (what the old machine used)

npm run build          # production build (also runs lint + type-check)
npm run start          # serve the production build

npm run lint           # Next.js ESLint

# tests: none configured yet
```

**Deploy (recommended): Vercel** — import the repo, framework auto-detected as
Next.js, add any env vars, deploy. Alternatively `next build && next start` on a
Node host, or a static export.

### ⚠️ Critical dev gotcha
**Never run `npm run build` while `npm run dev` is running on the same machine.**
They share the `.next` folder; the production build corrupts the dev server's
module map and it starts throwing 500s ("Cannot find module './xxx.js'",
"SegmentViewNode"). **Fix:** stop dev, `rm -rf .next` (PowerShell:
`Remove-Item -Recurse -Force .next`), restart dev.

---

## 16. External Services & Integrations

| Service | Status | Notes |
|---|---|---|
| **Cloudinary** | scaffolded, off | `lib/cloudinary.ts` `resolveMedia()` accepts local path / URL / Cloudinary public id. Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` to enable. |
| **Supabase** | scaffolded, off | `lib/supabase.ts` stub. Set URL + anon key + implement queries. |
| **WhatsApp** | live | Deep link `wa.me/919737797935` (floating button + Contact). |
| **Instagram** | live | `@akshay_harivanshi_` and `@hityatra_` (linked). |
| **Phone** | live | `+91 97377 97935`. |
| **SF Pro font** | Apple-only | Cannot be self-hosted (Apple license). Inter is the free fallback. To force SF Pro everywhere you must legally obtain the files — recipe in `public/fonts/README.md`. |
| **ffmpeg** | build-time only | Used once to transcode the client's `.MOV`. Pulled via `ffmpeg-static` (no system install). Not a runtime dependency. |

All contact details, socials and brand config live in **`data/site.ts`**.

---

## 17. Assumptions & Business Rules (do NOT change without asking)

- **Contact details are real and fixed:** phone `+91 97377 97935`, Instagram
  `@akshay_harivanshi_` and `@hityatra_`. Sourced from the client brief.
- **Devotional integrity:** references to Shri Radha Vallabh Lal Ji, Ladli Ji,
  Lal Ji, Radha Naam, Braj places (Barsana/Vrindavan/Nandgaon/Govardhan) are
  intentional and correct — preserve spelling/terminology.
- **The guru's images** (`hit-yatra-guru.jpg`, `hit-yatra-charan.jpg`) are the
  client's own photos and are used reverently (portrait in the darshan zoom;
  charan/feet in the finale as a closing pranam). Do **not** repurpose flippantly.
- **The finale ends at the guru's charan with falling rose petals** — a deliberate
  devotional close.
- **Do not autoplay audio with sound** (accessibility + policy) — music only on
  user tap.
- **Next.js must stay on a patched version** (≥15.5.x; 15.1.3 had a CVE).

---

## 18. Prioritized TODO / Next Steps

1. **Verify on the new machine:** `npm install` → `npm run build` (should pass) →
   `npm run dev`. Hard-refresh in browser.
2. **Confirm/clean `public/images/wp9418949.webp`** (unreferenced) and decide on
   `sections/Hero.tsx` (dead code).
3. **Real content pass:** add real photos to `data/gallery.ts` &
   `data/places.ts` (drop files in `public/images`, set `src`/`image`). Add
   `divine-flute.mp3` to `public/audio` (already wired in `data/site.ts`).
4. **Mobile video:** produce a lighter (~720p) `hit-yatra-braj.mp4` variant.
5. **Supabase CMS** (if desired): create tables per §13, implement the three
   `getX()` queries in `lib/supabase.ts`.
6. **Deploy to Vercel**; add env vars; wire the custom domain (`hityatra.com` is
   the placeholder in `data/site.ts` / metadata).
7. **Optional:** Cormorant back *only* for italic quotes if the fully-uniform SF
   Pro look feels too plain (client preference).
8. **Optional:** Hindi i18n.

---

## 19. Summary of Recent Conversations That Shaped the Build

In rough order (most influential decisions):

- Built the full site in one pass (Next 15 + TS + Tailwind + GSAP + Framer +
  Lenis), SVG/CSS scenes, all sections, from a detailed wireframe brief.
- Produced a **standalone `hit-yatra.html`** single-file preview for sharing.
- Integrated a **scroll-to-expand video hero** (`scroll-expansion-hero`) using the
  client's real Braj video (transcoded from `IMG_7536.MOV`) + temple photo; first
  as `/experience`, then made it the **homepage opening** (`IntroExperience`),
  replacing the original `Hero`. This required the **Lenis intro-gating**.
- Fixed a **stale `.next` cache** issue (build-while-dev) → documented in §15.
- **Cursor saga:** the faint custom cursor was invisible; ended on a bold saffron
  dot + white/dark outline + comet trail, native hidden only via a safe class.
- Fixed the **Sacred Journey overlap** (header vs "STEP 01") by moving the header
  into normal flow; later removed fragile per-panel `.from()` reveals and added
  `ScrollTrigger.refresh()` for robustness.
- **About polish:** added the missing closing quote mark, symmetric framing,
  centered blocks; fixed the **ॐ watermark** (dark → faded gold via `opacity`
  utility; the `text-gold/[0.05]` bug).
- **WhatsApp button** changed from continuous ping/float to **hover-only** pop;
  trimmed oversized section padding site-wide.
- Made **reveals bidirectional** with blur (scroll in/out both directions).
- Integrated **zoom-parallax** as `GuruDarshan` (guru portrait as the zoom
  centre). Moved the **charan** out of the gallery/parallax into the **Finale**,
  then made the finale a **full-bleed charan with a rose-petal shower**
  (`RosePetals`).
- **Typography:** switched to an **SF Pro system stack** (Inter fallback), then
  flipped **all** tokens (headings + quotes) to it and retired Cinzel/Cormorant,
  after clarifying SF Pro's free-but-not-web-licensable status.

---

## 20. Anything Else a New Session Needs

- **This is a Windows project** (PowerShell primary; Git Bash available). Paths
  use `D:\lakshya\HIT YATRA`. On a new machine, adjust the root path accordingly.
- **The in-app browser preview was unavailable for many turns** in the prior
  session, so several changes were verified by **build + curl + reading served
  CSS/HTML** rather than screenshots. On the new machine, verify visually in a
  real browser (hard-refresh — CSS/JS cache aggressively during this project).
- **Dev port:** the old machine's launch config used **3005**; plain `npm run dev`
  is 3000. Either is fine.
- **`README.md`** in the root has a user-facing quick-start and per-folder
  `public/*/README.md` files explain how to add real assets/fonts.
- **No git repo detected** in the project folder during the build (`Is a git
  repository: false`). Consider `git init` on the new machine before continuing.
- **Memory:** the previous session saved a memory note
  (`hit-yatra-site.md`) capturing the location, stack, and the key gotchas
  (fromTo, build/dev `.next` conflict, fonts) — this document supersedes and
  expands it.
- **Golden rules to re-read before editing:** §11 (design decisions) and §15
  (the build-while-dev `.next` gotcha). They prevent the two most likely
  regressions.

राधे राधे 🌸
