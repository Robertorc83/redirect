import { env } from "cloudflare:workers";

import type { PhotoStorage } from "@/domain/ports/photo-storage";

const KEY_PATTERN = /^[0-9a-f-]{36}\.webp$/;
const ACCEPTED_FORMATS = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_SIDE = 2000;

const toStream = (bytes: BlobPart) => new Blob([bytes]).stream();

/** The binding is missing until R2 is turned on. See cloudflare.config.ts. */
function bucket(): R2Bucket {
  const { PHOTOS } = env as { PHOTOS?: R2Bucket };
  if (!PHOTOS) throw new Error("Photo storage is not set up: the PHOTOS bucket is missing.");
  return PHOTOS;
}

async function readInfo(bytes: BlobPart) {
  try {
    const info = await env.IMAGES.info(toStream(bytes));
    return "width" in info ? info : null;
  } catch {
    return null;
  }
}

export const r2PhotoStorage: PhotoStorage = {
  async save(bytes) {
    const source = new Uint8Array(bytes);
    const original = await readInfo(source);
    if (!original || !ACCEPTED_FORMATS.has(original.format)) return null;

    // Re-encoding also drops metadata such as GPS coordinates.
    const output = await env.IMAGES.input(toStream(source))
      .transform({ width: MAX_SIDE, height: MAX_SIDE, fit: "scale-down" })
      .output({ format: "image/webp", quality: 82, anim: false });
    const webp = await output.response().arrayBuffer();

    // Measured after encoding, because rotation can swap the sides.
    const info = await readInfo(webp);
    if (!info) throw new Error("The re-encoded photo could not be read.");

    const key = `${crypto.randomUUID()}.webp`;
    await bucket().put(key, webp, { httpMetadata: { contentType: "image/webp" } });
    return { key, width: info.width, height: info.height };
  },
  async read(key) {
    if (!KEY_PATTERN.test(key)) return null;
    const object = await bucket().get(key);
    return object && new Uint8Array(await object.arrayBuffer());
  },
};
