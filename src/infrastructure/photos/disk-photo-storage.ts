import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import sharp from "sharp";

import type { PhotoStorage } from "@/domain/ports/photo-storage";

const KEY_PATTERN = /^[0-9a-f-]{36}\.webp$/;
const ACCEPTED_FORMATS = new Set(["jpeg", "png", "webp"]);
const MAX_SIDE = 2000;
const MAX_PIXELS = 60_000_000;

function directory(): string {
  return (
    process.env.PHOTO_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), ".data/photos")
  );
}

async function toWebp(bytes: Uint8Array) {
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

export const diskPhotoStorage: PhotoStorage = {
  async save(bytes) {
    const image = await toWebp(bytes);
    if (!image) return null;
    const key = `${randomUUID()}.webp`;
    await mkdir(directory(), { recursive: true });
    await writeFile(path.join(directory(), key), image.data);
    return { key, width: image.info.width, height: image.info.height };
  },
  async read(key) {
    if (!KEY_PATTERN.test(key)) return null;
    try {
      return new Uint8Array(await readFile(path.join(directory(), key)));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  },
};
