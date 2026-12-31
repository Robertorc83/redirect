import { randomUUID } from "node:crypto";

import { sampleProducts } from "@/infrastructure/sample-data/products";
import { buildSampleWorkshops } from "@/infrastructure/sample-data/workshops";

import { d1, quote, target } from "./d1";

const now = Date.now();

/** Items whose slug already exists are left alone. */
function insert(table: string, row: Record<string, string | number | boolean>): string {
  const values = Object.values(row).map(quote).join(", ");
  return `INSERT INTO ${table} (${Object.keys(row).join(", ")}) VALUES (${values}) ON CONFLICT (slug) DO NOTHING;`;
}

const products = sampleProducts.map(({ price, photos, ...product }, index) =>
  insert("products", {
    id: randomUUID(),
    ...product,
    price_cents: price.amount,
    photos: JSON.stringify(photos),
    created_at: now + index,
  }),
);

const workshops = buildSampleWorkshops(new Date(now)).map(
  ({ price, photos, location, startsAt, durationMinutes, seatsTaken, ...workshop }, index) =>
    insert("workshops", {
      id: randomUUID(),
      ...workshop,
      price_cents: price.amount,
      photos: JSON.stringify(photos),
      location: JSON.stringify(location),
      starts_at: Date.parse(startsAt),
      duration_minutes: durationMinutes,
      seats_taken: seatsTaken,
      created_at: now + index,
    }),
);

d1(["raw"], "--sql", [...products, ...workshops].join("\n"));
console.log(`Sample catalogue added to ${target}.`);
