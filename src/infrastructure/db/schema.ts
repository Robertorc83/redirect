import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import type { Photo } from "@/domain/entities/photo";
import { productCategories } from "@/domain/entities/product";
import { publicationStatuses } from "@/domain/entities/publication";
import { workshopLevels, type WorkshopLocation } from "@/domain/entities/workshop";

/** A function, because Drizzle ties constraint names to the first table that uses a column. */
const catalogueColumns = () => ({
  id: uuid().primaryKey().defaultRandom(),
  slug: text().notNull().unique(),
  description: text().notNull(),
  /** US cents. */
  priceCents: integer().notNull(),
  photos: jsonb().$type<readonly Photo[]>().notNull(),
  status: text({ enum: publicationStatuses }).notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export const products = pgTable("products", {
  ...catalogueColumns(),
  name: text().notNull(),
  specs: text().notNull(),
  category: text({ enum: productCategories }).notNull(),
  stock: integer().notNull(),
  featured: boolean().notNull(),
});

export const workshops = pgTable(
  "workshops",
  {
    ...catalogueColumns(),
    title: text().notNull(),
    level: text({ enum: workshopLevels }).notNull(),
    startsAt: timestamp({ withTimezone: true }).notNull(),
    durationMinutes: integer().notNull(),
    capacity: integer().notNull(),
    seatsTaken: integer().notNull(),
    location: jsonb().$type<WorkshopLocation>().notNull(),
  },
  (table) => [index().on(table.startsAt)],
);

export const admins = pgTable("admins", {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
  passwordHash: text().notNull(),
  sessionVersion: integer().notNull().default(1),
});

export const loginAttempts = pgTable("login_attempts", {
  email: text().primaryKey(),
  attempts: integer().notNull(),
  windowStartedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
