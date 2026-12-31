import Image from "next/image";

import type { Photo } from "@/domain/entities/photo";
import { photoUrl } from "@/presentation/lib/photo-url";

/** Cover photo in full, the rest as a grid below it. */
export function PhotoGallery({ photos }: { photos: readonly Photo[] }) {
  const [cover, ...others] = photos;

  return (
    <div className="grid gap-3">
      <Image
        src={photoUrl(cover)}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        sizes="(min-width: 768px) 32rem, 100vw"
        className="h-auto w-full rounded-card"
      />
      {others.length > 0 && (
        <ul className="grid grid-cols-2 gap-3">
          {others.map((photo) => (
            <li key={photo.key} className="relative aspect-square">
              <Image
                src={photoUrl(photo)}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 16rem, 50vw"
                className="rounded-card object-cover"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
