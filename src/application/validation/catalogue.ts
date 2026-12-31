import { z } from "zod";

import type { Money } from "@/domain/entities/money";
import { MAX_PHOTOS } from "@/domain/entities/photo";
import { productCategories, type ProductInput } from "@/domain/entities/product";
import { publicationStatuses } from "@/domain/entities/publication";
import { workshopLevels, type WorkshopInput } from "@/domain/entities/workshop";

/** Schemas take the raw strings a form submits and return domain values. */

const text = (max: number) =>
  z.string().trim().min(1, "This field is required.").max(max, `Use ${max} characters or fewer.`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or fewer.`)
    .transform((value) => value || null);

const wholeNumber = (min: number, max: number) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, "Enter a whole number.")
    .transform(Number)
    .pipe(z.number().min(min, `Must be at least ${min}.`).max(max, `Must be at most ${max}.`));

const price = z
  .string()
  .trim()
  .regex(/^\d{1,6}(\.\d{1,2})?$/, "Enter an amount such as 34 or 34.50.")
  .transform((value): Money => {
    const [units, cents = ""] = value.split(".");
    return { amount: Number(units) * 100 + Number(cents.padEnd(2, "0")), currency: "USD" };
  });

const photos = z
  .array(
    z.object({
      key: z.string().regex(/^[0-9a-f-]{36}\.webp$/),
      alt: z
        .string()
        .trim()
        .min(1, "Describe every photo.")
        .max(200, "Use 200 characters or fewer."),
      width: z.int().positive(),
      height: z.int().positive(),
    }),
  )
  .max(MAX_PHOTOS, `Use ${MAX_PHOTOS} photos or fewer.`);

export const productInputSchema: z.ZodType<ProductInput, unknown> = z.object({
  name: text(100),
  description: text(2000),
  specs: text(150),
  category: z.enum(productCategories),
  price,
  stock: wholeNumber(0, 100_000),
  featured: z.boolean(),
  photos,
  status: z.enum(publicationStatuses),
});

export const workshopInputSchema: z.ZodType<WorkshopInput, unknown> = z
  .object({
    title: text(100),
    description: text(2000),
    level: z.enum(workshopLevels),
    startsAt: z.iso.datetime("Enter a date and time."),
    durationMinutes: wholeNumber(15, 1440),
    price,
    capacity: wholeNumber(1, 1000),
    seatsTaken: wholeNumber(0, 1000),
    location: z.object({
      venue: text(120),
      address: text(200),
      city: text(100),
      mapUrl: z
        .union([z.literal(""), z.url({ protocol: /^https?$/, error: "Enter a full web address." })])
        .transform((value) => value || null),
      notes: optionalText(500),
    }),
    photos,
    status: z.enum(publicationStatuses),
  })
  .refine((workshop) => workshop.seatsTaken <= workshop.capacity, {
    path: ["seatsTaken"],
    error: "Can't be more than the capacity.",
  });
