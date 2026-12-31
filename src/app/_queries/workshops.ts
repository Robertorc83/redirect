import { cacheLife, cacheTag } from "next/cache";

import { workshopUseCases } from "@/infrastructure/container";

export async function getUpcomingWorkshops(limit?: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("workshops");
  return workshopUseCases.listUpcoming(limit);
}

export async function getWorkshop(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("workshops");
  return workshopUseCases.getBySlug(slug);
}
