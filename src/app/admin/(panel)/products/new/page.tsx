import type { Metadata } from "next";

import { createProduct } from "@/app/admin/_actions/products";
import { requireAdmin } from "@/app/admin/_lib/session";
import { ProductForm } from "@/presentation/components/organisms/product-form";
import { AdminPageTemplate } from "@/presentation/components/templates/admin-page-template";

export const metadata: Metadata = { title: "Add product" };

/** Always waits for the session check, so navigation here is not instant. */
export const instant = false;

export default async function NewProductPage() {
  await requireAdmin();

  return (
    <AdminPageTemplate title="Add product">
      <ProductForm action={createProduct} />
    </AdminPageTemplate>
  );
}
