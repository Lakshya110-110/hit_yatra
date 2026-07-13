# /public/images

Drop your real Hit Yatra photos here, then reference them from `/data`:

- **Sacred Places** → set `image` on each entry in `data/places.ts`
  (e.g. `"/images/places/barsana.jpg"`), and fill `gallery: []` with more paths.
- **Gallery** → set `src` on each entry in `data/gallery.ts`.
- **Hero poster** → pass `image`/`poster` to `<MediaBackground>` in `sections/Hero.tsx`.

Until a path is provided, the site renders an animated SVG scene automatically,
so everything looks finished with zero photos.

Suggested free sources: Pexels, Unsplash, Pixabay (search "Vrindavan", "temple
diya", "marigold", "Braj", "aarti").
