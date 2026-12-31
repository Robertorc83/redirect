import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { updateProduct } from "@/app/admin/_actions/products";
import { requireAdmin } from "@/app/admin/_lib/session";
import { isUuid } from "@/app/admin/_lib/uuid";
import { productUseCases } from "@/infrastructure/container";
import { ProductForm } from "@/presentation/components/organisms/product-form";
import { AdminPageTemplate } from "@/presentation/components/templates/admin-page-template";

export const metadata: Metadata = { title: "Edit product" };

/** Always waits for the session check, so navigation here is not instant. */
export const instant = false;

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const product = isUuid(id) ? await productUseCases.getById(id) : null;
  if (!product) notFound();

  return (
    <AdminPageTemplate title={`Edit ${product.name}`}>
      <ProductForm action={updateProduct.bind(null, product.id)} product={product} />
    </AdminPageTemplate>
  );
}
