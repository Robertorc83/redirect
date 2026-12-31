import assert from "node:assert/strict";
import { test } from "node:test";

import { slugify, uniqueSlug } from "@/application/slug";
import { productInputSchema, workshopInputSchema } from "@/application/validation/catalogue";
import { isoToZonedInput, zonedInputToIso } from "@/presentation/lib/zoned-time";

const product = {
  name: "Mug",
  description: "A mug",
  specs: "Stoneware",
  category: "mug",
  price: "34.5",
  stock: "2",
  featured: false,
  photos: [],
  status: "draft",
};

const workshop = {
  title: "Wheel",
  description: "Throwing",
  level: "beginner",
  startsAt: "2027-02-01T10:00:00.000Z",
  durationMinutes: "180",
  price: "75",
  capacity: "8",
  seatsTaken: "0",
  location: { venue: "Studio", address: "1 Street", city: "City", mapUrl: "", notes: "" },
  photos: [],
  status: "draft",
};

test("prices become whole cents", () => {
  assert.equal(productInputSchema.parse(product).price.amount, 3450);
  assert.equal(productInputSchema.parse({ ...product, price: "19.99" }).price.amount, 1999);
  for (const price of ["", "-1", "1.234", "abc"]) {
    assert.equal(productInputSchema.safeParse({ ...product, price }).success, false);
  }
});

test("workshops need a location, enough capacity and a web map link", () => {
  assert.equal(workshopInputSchema.parse(workshop).location.mapUrl, null);
  const rejects = (change: object) =>
    assert.equal(workshopInputSchema.safeParse({ ...workshop, ...change }).success, false);
  rejects({ seatsTaken: "9" });
  rejects({ startsAt: "" });
  rejects({ location: { ...workshop.location, address: " " } });
  rejects({ location: { ...workshop.location, mapUrl: "javascript:alert(1)" } });
});

test("slugs are readable and unique", async () => {
  assert.equal(slugify("  Café & Crème! "), "cafe-creme");
  assert.equal(await uniqueSlug("Mug", async (slug) => ["mug", "mug-2"].includes(slug)), "mug-3");
});

test("local times convert across daylight saving", () => {
  const zone = "America/New_York";
  assert.equal(zonedInputToIso("2027-01-15T10:00", zone), "2027-01-15T15:00:00.000Z");
  assert.equal(zonedInputToIso("2027-07-15T10:00", zone), "2027-07-15T14:00:00.000Z");
  assert.equal(zonedInputToIso("2027-03-14T03:30", zone), "2027-03-14T07:30:00.000Z");
  assert.equal(isoToZonedInput("2027-07-15T14:00:00.000Z", zone), "2027-07-15T10:00");
  assert.equal(zonedInputToIso("not a date", zone), "");
});
