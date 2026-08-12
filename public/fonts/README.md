# /public/fonts — fonts for Hit Yatra

## Glook (primary site typeface) — DROP FILES HERE

Glook is the site's primary font. It is **self-hosted** (not a Google font), and
it is already fully wired up: the `@font-face` blocks at the top of
`app/globals.css` and the `--font-glook` token point every piece of type at
Glook, falling back to the SF Pro / Inter system stack until the files exist.

**To activate Glook, drop the weight files into this folder using these exact
names** (`.woff2` preferred):

| Weight | Filename            |
|--------|---------------------|
| 300    | `Glook-Light.woff2`    |
| 400    | `Glook-Regular.woff2`  |
| 500    | `Glook-Medium.woff2`   |
| 600    | `Glook-SemiBold.woff2` |
| 700    | `Glook-Bold.woff2`     |

Notes:
- Ship only the weights you have — delete the unused `@font-face` blocks in
  `app/globals.css` so the browser doesn't 404 on missing files.
- If your files are `.ttf`/`.otf` instead of `.woff2`, or use different names,
  update the `url()`/`format()` in the `@font-face` blocks to match (or tell me
  the names and I'll adjust them).
- No component edits are needed — Glook leads the `--font-glook` stack, so it
  takes over site-wide the moment the files are present.

---

## /public/fonts — using real SF Pro everywhere (fallback)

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
