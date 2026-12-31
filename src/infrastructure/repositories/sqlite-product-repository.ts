import { asc, eq, sql } from "drizzle-orm";

import type { Product, ProductInput } from "@/domain/entities/product";
import type { ProductRepository } from "@/domain/ports/product-repository";
import { getDatabase } from "@/infrastructure/db/client";
import { products } from "@/infrastructure/db/schema";

function toProduct({ priceCents, createdAt: _, ...row }: typeof products.$inferSelect): Product {
  return { ...row, price: { amount: priceCents, currency: "USD" } };
}

function toRow({ price, ...input }: ProductInput) {
  return { ...input, priceCents: price.amount };
}

export const sqliteProductRepository: ProductRepository = {
  async findAll() {
    const rows = await getDatabase()
      .select()
      .from(products)
      // rowid keeps insertion order for products created in the same millisecond.
      .orderBy(asc(products.createdAt), sql`rowid`);
    return rows.map(toProduct);
  },
  async findBySlug(slug) {
    const [row] = await getDatabase().select().from(products).where(eq(products.slug, slug));
    return row ? toProduct(row) : null;
  },
  async findById(id) {
    const [row] = await getDatabase().select().from(products).where(eq(products.id, id));
    return row ? toProduct(row) : null;
  },
  async create(slug, input) {
    await getDatabase()
      .insert(products)
      .values({ slug, ...toRow(input) });
  },
  async update(id, input) {
    const updated = await getDatabase()
      .update(products)
      .set(toRow(input))
      .where(eq(products.id, id))
      .returning({ id: products.id });
    return updated.length > 0;
  },
};
