import Image from "next/image";

import type { Photo } from "@/domain/entities/photo";
import type { ProductCategory } from "@/domain/entities/product";
import {
  VesselIllustration,
  type VesselColors,
  type VesselShape,
} from "@/presentation/components/atoms/vessel-illustration";
import { cn } from "@/presentation/lib/cn";
import { photoUrl } from "@/presentation/lib/photo-url";

interface CategoryLook extends VesselColors {
  shape: VesselShape;
  background: string;
  texture?: "speckled" | "ribbed";
}

const looks: Record<ProductCategory, CategoryLook> = {
  mug: {
    shape: "mug",
    background: "bg-primary",
    clay: "#e9d3be",
    glaze: "#fff3ec",
    shade: "#cdb3a0",
    texture: "speckled",
  },
  vase: {
    shape: "vase",
    background: "bg-accent",
    clay: "#c97b63",
    glaze: "#0f5b43",
    shade: "#08382a",
    texture: "ribbed",
  },
  bowl: {
    shape: "bowl",
    background: "bg-surface",
    clay: "#e9d3be",
    glaze: "#e8604a",
    shade: "#8f2e1f",
  },
  plate: {
    shape: "plate",
    background: "bg-coral",
    clay: "#e9d3be",
    glaze: "#fff3ec",
    shade: "#e3c9b8",
  },
  jar: {
    shape: "jar",
    background: "bg-surface",
    clay: "#c97b63",
    glaze: "#ffc93c",
    shade: "#97700c",
  },
  teapot: {
    shape: "teapot",
    background: "bg-accent",
    clay: "#e9d3be",
    glaze: "#f0897a",
    shade: "#8f3e31",
  },
};

interface ProductMediaProps {
  category: ProductCategory;
  photo?: Photo;
  className?: string;
}

/** Shows the photo, or an illustration of the category when there is none. */
export function ProductMedia({ category, photo, className }: ProductMediaProps) {
  if (photo) {
    return (
      <div className={cn("relative aspect-square w-full overflow-hidden rounded-full", className)}>
        <Image
          src={photoUrl(photo)}
          alt={photo.alt}
          fill
          sizes="(min-width: 768px) 23rem, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  const { background, ...vessel } = looks[category];

  return (
    <div
      className={cn(
        "flex aspect-square w-full items-center justify-center rounded-full",
        background,
        className,
      )}
    >
      <VesselIllustration {...vessel} className="w-2/3" />
    </div>
  );
}
