# /public/fonts — using real SF Pro everywhere

SF Pro is **Apple's proprietary font**. The site already uses it via a system
font stack (`--font-sf` in `app/globals.css`), so:

- **Apple devices (macOS / iOS / iPadOS):** real **SF Pro** renders automatically.
- **Windows / Android / Linux:** falls back to **Inter** (near-identical, already
  bundled) — because SF Pro isn't installed there.

## To force SF Pro on every platform (self-hosting)

Only do this if your Apple Developer license permits redistribution. Add the
font files here (e.g. `SFPro-Regular.woff2`, `SFPro-Medium.woff2`,
`SFPro-Semibold.woff2`, `SFPro-Bold.woff2`) and paste this at the top of
`app/globals.css`:

```css
@font-face {
  font-family: "SF Pro Display";
  src: url("/fonts/SFPro-Regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: "SF Pro Display";
  src: url("/fonts/SFPro-Medium.woff2") format("woff2");
  font-weight: 500;
  font-display: swap;
}
@font-face {
  font-family: "SF Pro Display";
  src: url("/fonts/SFPro-Semibold.woff2") format("woff2");
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: "SF Pro Display";
  src: url("/fonts/SFPro-Bold.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}
```

Because `--font-sf` already lists `"SF Pro Display"` first, these `@font-face`
declarations take over on all platforms as soon as the files are present — no
other change needed.
