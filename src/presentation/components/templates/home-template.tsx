import type { Product } from "@/domain/entities/product";
import type { Workshop } from "@/domain/entities/workshop";
import { Container } from "@/presentation/components/atoms/container";
import { SectionHeader } from "@/presentation/components/molecules/section-header";
import { HomeHero } from "@/presentation/components/organisms/home-hero";
import { PotJourney } from "@/presentation/components/organisms/pot-journey";
import { ProductGrid } from "@/presentation/components/organisms/product-grid";
import { WorkshopList } from "@/presentation/components/organisms/workshop-list";

interface HomeTemplateProps {
  products: Product[];
  workshops: Workshop[];
}

export function HomeTemplate({ products, workshops }: HomeTemplateProps) {
  return (
    <div className="overflow-x-clip">
      <HomeHero />
      <section aria-labelledby="upcoming-workshops" className="relative z-10">
        <Container className="max-sm:px-3">
          <h2 id="upcoming-workshops" className="sr-only">
            Upcoming workshops
          </h2>
          <WorkshopList workshops={workshops} />
        </Container>
      </section>
      <section className="relative z-10">
        <Container className="py-16 md:py-24">
          <SectionHeader
            title="Made here, ready to go"
            link={{ label: "All pots", href: "/products" }}
          />
          <ProductGrid products={products} />
        </Container>
      </section>
      <PotJourney />
    </div>
  );
}
