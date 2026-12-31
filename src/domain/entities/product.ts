import type { Money } from "./money";
import type { Photo } from "./photo";
import type { PublicationStatus } from "./publication";

export const productCategories = ["mug", "bowl", "vase", "plate", "jar", "teapot"] as const;

export type ProductCategory = (typeof productCategories)[number];

export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  /** Short material and size line, e.g. "Stoneware, 350 ml". */
  readonly specs: string;
  readonly category: ProductCategory;
  readonly price: Money;
  readonly stock: number;
  readonly featured: boolean;
  /** The first photo is the cover. */
  readonly photos: readonly Photo[];
  readonly status: PublicationStatus;
}

/** What an admin edits. The id and slug are assigned by the application. */
export type ProductInput = Omit<Product, "id" | "slug">;

export function isInStock(product: Product): boolean {
  return product.stock > 0;
}

export function isLastOne(product: Product): boolean {
  return product.stock === 1;
}
