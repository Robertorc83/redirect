import sharp from "sharp";

const ACCEPTED_FORMATS = new Set(["jpeg", "png", "webp"]);
const MAX_SIDE = 2000;
const MAX_PIXELS = 60_000_000;

/** Returns null when the bytes are not an accepted image. */
export async function toWebp(bytes: Uint8Array) {
  try {
    const { format } = await sharp(bytes).metadata();
    if (!ACCEPTED_FORMATS.has(format)) return null;
    // Re-encoding also drops metadata such as GPS coordinates.
    return await sharp(bytes, { limitInputPixels: MAX_PIXELS })
      .rotate()
      .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    return null;
  }
}
