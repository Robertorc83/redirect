import type { Metadata } from "next";

import { requireAdmin } from "@/app/admin/_lib/session";
import { productUseCases } from "@/infrastructure/container";
import { AdminList } from "@/presentation/components/organisms/admin-list";
import { AdminPageTemplate } from "@/presentation/components/templates/admin-page-template";
import { formatMoney } from "@/presentation/lib/format";

export const metadata: Metadata = { title: "Manage products" };

/** Always waits for the session check, so navigation here is not instant. */
export const instant = false;

export default async function AdminProductsPage() {
  await requireAdmin();
  const products = await productUseCases.listAll();

  return (
    <AdminPageTemplate
      title="Products"
      action={{ label: "Add product", href: "/admin/products/new" }}
    >
      <AdminList
        emptyMessage="No products yet."
        items={products.map((item) => ({
          id: item.id,
          href: `/admin/products/${item.id}`,
          title: item.name,
          details: `${formatMoney(item.price)} · ${item.stock} in stock`,
          status: item.status,
          cover: item.photos[0],
        }))}
      />
    </AdminPageTemplate>
  );
}
