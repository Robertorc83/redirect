import { randomUUID } from "node:crypto";

import type { PhotoStorage } from "@/domain/ports/photo-storage";

import { toWebp } from "./to-webp";

const KEY_PATTERN = /^[0-9a-f-]{36}\.webp$/;

/** Where the encoded files are kept. */
export interface PhotoFiles {
  write(key: string, bytes: Uint8Array<ArrayBuffer>): Promise<void>;
  /** Returns null when there is no such file. */
  read(key: string): Promise<Uint8Array<ArrayBuffer> | null>;
}

export function createPhotoStorage(files: PhotoFiles): PhotoStorage {
  return {
    async save(bytes) {
      const image = await toWebp(bytes);
      if (!image) return null;
      const key = `${randomUUID()}.webp`;
      await files.write(key, new Uint8Array(image.data));
      return { key, width: image.info.width, height: image.info.height };
    },
    async read(key) {
      return KEY_PATTERN.test(key) ? files.read(key) : null;
    },
  };
}
