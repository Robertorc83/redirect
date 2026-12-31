import { desc, eq } from "drizzle-orm";

import type { Workshop, WorkshopInput } from "@/domain/entities/workshop";
import type { WorkshopRepository } from "@/domain/ports/workshop-repository";
import { getDatabase } from "@/infrastructure/db/client";
import { workshops } from "@/infrastructure/db/schema";

function toWorkshop({
  priceCents,
  startsAt,
  createdAt: _,
  ...row
}: typeof workshops.$inferSelect): Workshop {
  return {
    ...row,
    startsAt: startsAt.toISOString(),
    price: { amount: priceCents, currency: "USD" },
  };
}

function toRow({ price, startsAt, ...input }: WorkshopInput) {
  return { ...input, startsAt: new Date(startsAt), priceCents: price.amount };
}

export const postgresWorkshopRepository: WorkshopRepository = {
  async findAll() {
    const rows = await getDatabase().select().from(workshops).orderBy(desc(workshops.startsAt));
    return rows.map(toWorkshop);
  },
  async findBySlug(slug) {
    const [row] = await getDatabase().select().from(workshops).where(eq(workshops.slug, slug));
    return row ? toWorkshop(row) : null;
  },
  async findById(id) {
    const [row] = await getDatabase().select().from(workshops).where(eq(workshops.id, id));
    return row ? toWorkshop(row) : null;
  },
  async create(slug, input) {
    await getDatabase()
      .insert(workshops)
      .values({ slug, ...toRow(input) });
  },
  async update(id, input) {
    const updated = await getDatabase()
      .update(workshops)
      .set(toRow(input))
      .where(eq(workshops.id, id))
      .returning({ id: workshops.id });
    return updated.length > 0;
  },
};
