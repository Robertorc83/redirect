import { getDatabase } from "@/infrastructure/db/client";
import { postgresProductRepository } from "@/infrastructure/repositories/postgres-product-repository";
import { postgresWorkshopRepository } from "@/infrastructure/repositories/postgres-workshop-repository";
import { sampleProducts } from "@/infrastructure/sample-data/products";
import { buildSampleWorkshops } from "@/infrastructure/sample-data/workshops";

/** Adds the sample catalogue. Items whose slug already exists are left alone. */
for (const { slug, ...product } of sampleProducts) {
  if (!(await postgresProductRepository.findBySlug(slug))) {
    await postgresProductRepository.create(slug, product);
  }
}
for (const { slug, ...workshop } of buildSampleWorkshops(new Date())) {
  if (!(await postgresWorkshopRepository.findBySlug(slug))) {
    await postgresWorkshopRepository.create(slug, workshop);
  }
}
await getDatabase().$client.end();
console.log("Sample catalogue added.");
