"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { field, jsonField, toFormState } from "@/app/admin/_lib/form-data";
import { requireAdmin } from "@/app/admin/_lib/session";
import { isUuid } from "@/app/admin/_lib/uuid";
import { workshopInputSchema } from "@/application/validation/catalogue";
import { workshopUseCases } from "@/infrastructure/container";
import type { FormState } from "@/presentation/lib/form-state";
import { zonedInputToIso } from "@/presentation/lib/zoned-time";

function parse(formData: FormData) {
  return workshopInputSchema.safeParse({
    title: field(formData, "title"),
    description: field(formData, "description"),
    level: field(formData, "level"),
    startsAt: zonedInputToIso(field(formData, "startsAt")),
    durationMinutes: field(formData, "durationMinutes"),
    price: field(formData, "price"),
    capacity: field(formData, "capacity"),
    seatsTaken: field(formData, "seatsTaken"),
    location: {
      venue: field(formData, "venue"),
      address: field(formData, "address"),
      city: field(formData, "city"),
      mapUrl: field(formData, "mapUrl"),
      notes: field(formData, "notes"),
    },
    photos: jsonField(formData, "photos"),
    status: field(formData, "status"),
  });
}

export async function createWorkshop(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const input = parse(formData);
  if (!input.success) return toFormState(input.error);

  await workshopUseCases.create(input.data);
  revalidatePath("/", "layout");
  redirect("/admin/workshops");
}

export async function updateWorkshop(
  id: string,
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  if (!isUuid(id)) return { message: "This workshop no longer exists." };
  const input = parse(formData);
  if (!input.success) return toFormState(input.error);

  if (!(await workshopUseCases.update(id, input.data))) {
    return { message: "This workshop no longer exists." };
  }
  revalidatePath("/", "layout");
  redirect("/admin/workshops");
}
