import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getProduct, getProducts } from "@/app/_queries/products";
import { isInStock } from "@/domain/entities/product";
import { PhotoGallery } from "@/presentation/components/molecules/photo-gallery";
import { ProductMedia } from "@/presentation/components/molecules/product-media";
import { DetailTemplate } from "@/presentation/components/templates/detail-template";
import { formatMoney } from "@/presentation/lib/format";

export async function generateStaticParams() {
  const products = await getProducts();
  // The build fails on an empty list. The placeholder resolves to "not found".
  return products.length > 0 ? products.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  return (
    <DetailTemplate
      title={product.name}
      description={product.description}
      price={formatMoney(product.price)}
      facts={[
        { label: "Details", value: product.specs },
        {
          label: "Availability",
          value: isInStock(product) ? `${product.stock} in stock` : "Sold out",
        },
      ]}
      media={
        product.photos.length > 0 ? (
          <PhotoGallery photos={product.photos} />
        ) : (
          <ProductMedia category={product.category} />
        )
      }
    />
  );
}
