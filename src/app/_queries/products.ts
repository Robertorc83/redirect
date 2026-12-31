import { cache } from "react";

import { productUseCases } from "@/infrastructure/container";

export const getProducts = () => productUseCases.list();

export const getFeaturedProducts = (limit: number) => productUseCases.listFeatured(limit);

/** Cached for one request, because the page and its metadata both need it. */
export const getProduct = cache((slug: string) => productUseCases.getBySlug(slug));
