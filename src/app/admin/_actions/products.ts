"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { field, jsonField, toFormState } from "@/app/admin/_lib/form-data";
import { requireAdmin } from "@/app/admin/_lib/session";
import { isUuid } from "@/app/admin/_lib/uuid";
import { productInputSchema } from "@/application/validation/catalogue";
import { productUseCases } from "@/infrastructure/container";
import type { FormState } from "@/presentation/lib/form-state";

function parse(formData: FormData) {
  return productInputSchema.safeParse({
    name: field(formData, "name"),
    description: field(formData, "description"),
    specs: field(formData, "specs"),
    category: field(formData, "category"),
    price: field(formData, "price"),
    stock: field(formData, "stock"),
    featured: formData.has("featured"),
    photos: jsonField(formData, "photos"),
    status: field(formData, "status"),
  });
}

export async function createProduct(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const input = parse(formData);
  if (!input.success) return toFormState(input.error);

  await productUseCases.create(input.data);
  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function updateProduct(
  id: string,
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  if (!isUuid(id)) return { message: "This product no longer exists." };
  const input = parse(formData);
  if (!input.success) return toFormState(input.error);

  if (!(await productUseCases.update(id, input.data))) {
    return { message: "This product no longer exists." };
  }
  revalidatePath("/", "layout");
  redirect("/admin/products");
}
