import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";

import { productUseCases } from "@/infrastructure/container";

async function cachedProducts() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productUseCases.list();
}

async function cachedFeaturedProducts(limit: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productUseCases.listFeatured(limit);
}

async function cachedProduct(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productUseCases.getBySlug(slug);
}

// connection() keeps these out of the build, which has no access to the production database.

export async function getProducts() {
  await connection();
  return cachedProducts();
}

export async function getFeaturedProducts(limit: number) {
  await connection();
  return cachedFeaturedProducts(limit);
}

export async function getProduct(slug: string) {
  await connection();
  return cachedProduct(slug);
}
