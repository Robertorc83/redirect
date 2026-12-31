import { R2_URL } from "@/infrastructure/cloudflare";

import type { PhotoFiles } from "./photo-storage";

export const r2PhotoFiles: PhotoFiles = {
  async write(key, bytes) {
    const response = await fetch(new URL(key, R2_URL), { method: "PUT", body: bytes });
    if (!response.ok) throw new Error(`Saving a photo to R2 failed: ${response.status}`);
  },
  async read(key) {
    const response = await fetch(new URL(key, R2_URL), { cache: "no-store" });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Reading a photo from R2 failed: ${response.status}`);
    return new Uint8Array(await response.arrayBuffer());
  },
};
