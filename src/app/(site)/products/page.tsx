import type { Metadata } from "next";

import { getProducts } from "@/app/_queries/products";
import { ProductGrid } from "@/presentation/components/organisms/product-grid";
import { ListingTemplate } from "@/presentation/components/templates/listing-template";

export const metadata: Metadata = { title: "Shop" };

/** Waits for the current catalogue instead of showing a placeholder. */
export const instant = false;

export default async function ProductsPage() {
  return (
    <ListingTemplate title="Shop" description="Pieces made in small batches in the studio.">
      <ProductGrid products={await getProducts()} />
    </ListingTemplate>
  );
}
