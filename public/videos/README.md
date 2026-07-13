# /public/videos

Optional cinematic hero footage. Add e.g. `braj-dawn.mp4` (H.264/webm, muted,
loopable, ideally under ~6 MB), then in `sections/Hero.tsx` pass it to the
`<MediaBackground>` component:

```tsx
<MediaBackground video="/videos/braj-dawn.mp4" poster="/images/hero-poster.jpg" ... />
```

No video? The layered SVG dawn scene (sky, clouds, god-rays, temple skyline,
petals) plays automatically.

Suggested free sources: Pexels Video, Pixabay Video (search "temple", "incense",
"sunrise", "river aarti", "clouds timelapse").
