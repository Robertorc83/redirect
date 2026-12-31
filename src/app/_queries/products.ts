import { cacheLife, cacheTag } from "next/cache";

import { productUseCases } from "@/infrastructure/container";

export async function getProducts() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productUseCases.list();
}

export async function getFeaturedProducts(limit: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productUseCases.listFeatured(limit);
}

export async function getProduct(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productUseCases.getBySlug(slug);
}
