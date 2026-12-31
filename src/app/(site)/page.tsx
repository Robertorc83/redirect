import { HomeTemplate } from "@/presentation/components/templates/home-template";

import { getFeaturedProducts } from "@/app/_queries/products";
import { getUpcomingWorkshops } from "@/app/_queries/workshops";

export default async function HomePage() {
  const [products, workshops] = await Promise.all([
    getFeaturedProducts(6),
    getUpcomingWorkshops(4),
  ]);

  return <HomeTemplate products={products} workshops={workshops} />;
}
