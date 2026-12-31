import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { PhotoFiles } from "./photo-storage";

function directory(): string {
  return (
    process.env.PHOTO_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), ".data/photos")
  );
}

export const diskPhotoFiles: PhotoFiles = {
  async write(key, bytes) {
    await mkdir(directory(), { recursive: true });
    await writeFile(path.join(directory(), key), bytes);
  },
  async read(key) {
    try {
      return new Uint8Array(await readFile(path.join(directory(), key)));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  },
};
