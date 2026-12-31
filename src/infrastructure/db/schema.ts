import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { Photo } from "@/domain/entities/photo";
import { productCategories } from "@/domain/entities/product";
import { publicationStatuses } from "@/domain/entities/publication";
import { workshopLevels, type WorkshopLocation } from "@/domain/entities/workshop";

const id = () =>
  text()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());

/** Stored as milliseconds since 1970. */
const instant = () => integer({ mode: "timestamp_ms" }).notNull();

/** A function, because Drizzle ties constraint names to the first table that uses a column. */
const catalogueColumns = () => ({
  id: id(),
  slug: text().notNull().unique(),
  description: text().notNull(),
  /** US cents. */
  priceCents: integer().notNull(),
  photos: text({ mode: "json" }).$type<readonly Photo[]>().notNull(),
  status: text({ enum: publicationStatuses }).notNull(),
  createdAt: instant().$defaultFn(() => new Date()),
});

export const products = sqliteTable("products", {
  ...catalogueColumns(),
  name: text().notNull(),
  specs: text().notNull(),
  category: text({ enum: productCategories }).notNull(),
  stock: integer().notNull(),
  featured: integer({ mode: "boolean" }).notNull(),
});

export const workshops = sqliteTable(
  "workshops",
  {
    ...catalogueColumns(),
    title: text().notNull(),
    level: text({ enum: workshopLevels }).notNull(),
    startsAt: instant(),
    durationMinutes: integer().notNull(),
    capacity: integer().notNull(),
    seatsTaken: integer().notNull(),
    location: text({ mode: "json" }).$type<WorkshopLocation>().notNull(),
  },
  (table) => [index("workshops_starts_at_index").on(table.startsAt)],
);

export const admins = sqliteTable("admins", {
  id: id(),
  email: text().notNull().unique(),
  passwordHash: text().notNull(),
  sessionVersion: integer().notNull().default(1),
});

export const loginAttempts = sqliteTable("login_attempts", {
  email: text().primaryKey(),
  attempts: integer().notNull(),
  windowStartedAt: instant().$defaultFn(() => new Date()),
});
