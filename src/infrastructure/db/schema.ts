import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { Photo } from "@/domain/entities/photo";
import { productCategories } from "@/domain/entities/product";
import { publicationStatuses } from "@/domain/entities/publication";
import { workshopLevels, type WorkshopLocation } from "@/domain/entities/workshop";

const id = () =>
  text()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());

const instant = (name: string) => integer(name, { mode: "timestamp_ms" }).notNull();

/** A function, because Drizzle ties constraint names to the first table that uses a column. */
const catalogueColumns = () => ({
  id: id(),
  slug: text().notNull().unique(),
  description: text().notNull(),
  /** US cents. */
  priceCents: integer("price_cents").notNull(),
  photos: text({ mode: "json" }).$type<readonly Photo[]>().notNull(),
  status: text({ enum: publicationStatuses }).notNull(),
  createdAt: instant("created_at").$defaultFn(() => new Date()),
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
    startsAt: instant("starts_at"),
    durationMinutes: integer("duration_minutes").notNull(),
    capacity: integer().notNull(),
    seatsTaken: integer("seats_taken").notNull(),
    location: text({ mode: "json" }).$type<WorkshopLocation>().notNull(),
  },
  (table) => [index("workshops_starts_at_index").on(table.startsAt)],
);

export const admins = sqliteTable("admins", {
  id: id(),
  email: text().notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  sessionVersion: integer("session_version").notNull().default(1),
});

export const loginAttempts = sqliteTable("login_attempts", {
  email: text().primaryKey(),
  attempts: integer().notNull(),
  windowStartedAt: instant("window_started_at"),
});
