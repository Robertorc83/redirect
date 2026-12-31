import Link from "next/link";

import { isInStock, isLastOne, type Product } from "@/domain/entities/product";
import { Badge } from "@/presentation/components/atoms/badge";
import { Heading } from "@/presentation/components/atoms/heading";
import { ProductMedia } from "@/presentation/components/molecules/product-media";
import { formatMoney } from "@/presentation/lib/format";

function stockBadge(product: Product): string | null {
  if (!isInStock(product)) return "Sold out";
  return isLastOne(product) ? "Last one" : null;
}

export function ProductCard({ product }: { product: Product }) {
  const badge = stockBadge(product);

  return (
    <article className="group relative flex flex-col items-center gap-1 rounded-card text-center has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-(--focus)">
      <div className="relative mb-3 w-full max-w-[23rem]">
        <ProductMedia
          category={product.category}
          photo={product.photos[0]}
          className="transition-transform group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        {badge && (
          <Badge className="absolute top-0 right-0 md:top-[10%] md:right-[4%]">{badge}</Badge>
        )}
      </div>
      <Heading as="h3" size="sm">
        <Link
          href={`/products/${product.slug}`}
          className="outline-none after:absolute after:inset-0"
        >
          {product.name}
        </Link>
      </Heading>
      <p className="text-muted">{product.specs}</p>
      <p className="text-lg font-semibold">{formatMoney(product.price)}</p>
    </article>
  );
}
