# Brand

`reference-logo-horizontal.png` and `reference-logo-stacked.png` are the approved logo
references (raster). The website uses these images directly (no redrawing):

- `scripts/build-brand.mjs` crops them, turns the pure-black background into transparency
  (alpha = brightest channel) and writes `src/assets/brand/lockup.png` (horizontal lockup),
  `src/assets/brand/mark.png` (front isotype, from the stacked logo), the favicons
  (`src/app/icon.png`, `src/app/apple-icon.png`) and `public/brand/blackbull-isotype.png`.
- `Logo` renders the lockup (header, footer); `BullMark` the isotype (About, 404).
- The hero shows the isotype with interactive vertices (`src/config/hotspots.ts`): each
  vertex links to a practice, Labs or Contact.

```bash
node scripts/build-brand.mjs
```

## Palette

| Token                      | Value                 | Use                                              |
| -------------------------- | --------------------- | ------------------------------------------------ |
| `bg`                       | `#09090B`             | Background                                       |
| `surface`                  | `#18181B`             | Cards and panels                                 |
| `text` / `muted`           | `#F4F4F5` / `#A1A1AA` | Text                                             |
| `accent`                   | `#7C3AFF`             | Brand violet (eye spark, selected states, glows) |
| `accent-soft` / `accent-2` | `#A78BFA` / `#B794FF` | Violet highlights, small labels, focus ring      |

The original brief's teal (`#00D4AA`) and indigo (`#635BFF`) accents were replaced by the
violet of the approved logo.
