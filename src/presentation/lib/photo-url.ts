import type { Photo } from "@/domain/entities/photo";

export function photoUrl({ key }: Pick<Photo, "key">): string {
  return `/photos/${key}`;
}
