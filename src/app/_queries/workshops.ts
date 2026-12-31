import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";

import { workshopUseCases } from "@/infrastructure/container";

async function cachedUpcomingWorkshops(limit?: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("workshops");
  return workshopUseCases.listUpcoming(limit);
}

async function cachedWorkshop(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("workshops");
  return workshopUseCases.getBySlug(slug);
}

// connection() keeps these out of the build, which has no access to the production database.

export async function getUpcomingWorkshops(limit?: number) {
  await connection();
  return cachedUpcomingWorkshops(limit);
}

export async function getWorkshop(slug: string) {
  await connection();
  return cachedWorkshop(slug);
}
