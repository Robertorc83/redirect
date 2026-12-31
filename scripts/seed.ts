import { sqliteProductRepository } from "@/infrastructure/repositories/sqlite-product-repository";
import { sqliteWorkshopRepository } from "@/infrastructure/repositories/sqlite-workshop-repository";
import { sampleProducts } from "@/infrastructure/sample-data/products";
import { buildSampleWorkshops } from "@/infrastructure/sample-data/workshops";

/** Adds the sample catalogue. Items whose slug already exists are left alone. */
for (const { slug, ...product } of sampleProducts) {
  if (!(await sqliteProductRepository.findBySlug(slug))) {
    await sqliteProductRepository.create(slug, product);
  }
}
for (const { slug, ...workshop } of buildSampleWorkshops(new Date())) {
  if (!(await sqliteWorkshopRepository.findBySlug(slug))) {
    await sqliteWorkshopRepository.create(slug, workshop);
  }
}
console.log("Sample catalogue added.");
