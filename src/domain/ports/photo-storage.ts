import type { Photo } from "@/domain/entities/photo";

export interface PhotoStorage {
  /** Returns null when the bytes are not an accepted image. */
  save(bytes: Uint8Array): Promise<Omit<Photo, "alt"> | null>;
  read(key: string): Promise<Uint8Array<ArrayBuffer> | null>;
}
