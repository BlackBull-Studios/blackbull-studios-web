// Builds web brand assets from the approved logo references in docs/brand/.
// Usage: node scripts/build-brand.mjs
import sharp from "sharp";

const HORIZONTAL = "docs/brand/reference-logo-horizontal.png";
const STACKED = "docs/brand/reference-logo-stacked.png";
// Option sheet for StrongSoul by BlackBull Studios; the approved mark is option 03 (bottom left).
const STRONGSOUL = "docs/brand/strongsoul-logo-options.png";
const BLACK = { r: 0, g: 0, b: 0, alpha: 1 };

/** Crops `region` from `file`, trims the pure-black background and adds `pad` px back. */
async function crop(file, region, pad) {
  const extracted = await sharp(file).extract(region).png().toBuffer();
  return sharp(extracted)
    .trim({ background: "#000000", threshold: 18 })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: BLACK })
    .png()
    .toBuffer();
}

/**
 * The references sit on pure black. Converting "black" to transparency (alpha = brightest
 * channel, colour un-premultiplied) keeps the glow and the facets exactly as they look on
 * black, but lets the artwork sit on any dark background without a visible box.
 */
async function blackToAlpha(buffer) {
  const { data, info } = await sharp(buffer)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const a = Math.max(data[i], data[i + 1], data[i + 2]);
    const k = a === 0 ? 0 : 255 / a;
    out[j] = Math.min(255, Math.round(data[i] * k));
    out[j + 1] = Math.min(255, Math.round(data[i + 1] * k));
    out[j + 2] = Math.min(255, Math.round(data[i + 2] * k));
    out[j + 3] = a < 10 ? 0 : a;
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9, palette: false })
    .toBuffer();
}

// Horizontal lockup (isotype + BLACKBULL. / STUDIOS) for header, footer and OG image.
const lockup = await crop(HORIZONTAL, { left: 0, top: 0, width: 1280, height: 720 }, 6);
await sharp(await blackToAlpha(lockup)).toFile("src/assets/brand/lockup.png");

// Isotype seen from the front (stacked logo without the wordmark) for the hero.
const mark = await crop(STACKED, { left: 0, top: 0, width: 1280, height: 575 }, 0);
await sharp(await blackToAlpha(mark)).toFile("src/assets/brand/mark.png");

// Square favicons from the front isotype.
const meta = await sharp(mark).metadata();
const side = Math.max(meta.width, meta.height) + 80;
const square = await sharp(mark)
  .extend({
    top: Math.floor((side - meta.height) / 2),
    bottom: Math.ceil((side - meta.height) / 2),
    left: Math.floor((side - meta.width) / 2),
    right: Math.ceil((side - meta.width) / 2),
    background: BLACK,
  })
  .png()
  .toBuffer();
await sharp(square).resize(192, 192).png().toFile("src/app/icon.png");
await sharp(square).resize(180, 180).png().toFile("src/app/apple-icon.png");
await sharp(square).resize(512, 512).png().toFile("public/brand/blackbull-isotype.png");

// StrongSoul (Labs product): helmet mark and full lockup with wordmark, option 03.
const ssLockup = await crop(STRONGSOUL, { left: 150, top: 505, width: 580, height: 440 }, 4);
await sharp(await blackToAlpha(ssLockup)).toFile("src/assets/brand/strongsoul-lockup.png");
const ssMark = await crop(STRONGSOUL, { left: 150, top: 505, width: 580, height: 345 }, 4);
await sharp(await blackToAlpha(ssMark)).toFile("src/assets/brand/strongsoul-mark.png");

for (const f of [
  "src/assets/brand/lockup.png",
  "src/assets/brand/mark.png",
  "src/assets/brand/strongsoul-lockup.png",
  "src/assets/brand/strongsoul-mark.png",
]) {
  const m = await sharp(f).metadata();
  console.log(f, `${m.width}x${m.height}`);
}
