import { cache } from "react";

import { workshopUseCases } from "@/infrastructure/container";

export const getUpcomingWorkshops = (limit?: number) => workshopUseCases.listUpcoming(limit);

/** Cached for one request, because the page and its metadata both need it. */
export const getWorkshop = cache((slug: string) => workshopUseCases.getBySlug(slug));
