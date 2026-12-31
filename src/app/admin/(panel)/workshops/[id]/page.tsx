import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { updateWorkshop } from "@/app/admin/_actions/workshops";
import { requireAdmin } from "@/app/admin/_lib/session";
import { isUuid } from "@/app/admin/_lib/uuid";
import { workshopUseCases } from "@/infrastructure/container";
import { WorkshopForm } from "@/presentation/components/organisms/workshop-form";
import { AdminPageTemplate } from "@/presentation/components/templates/admin-page-template";

export const metadata: Metadata = { title: "Edit workshop" };

/** Always waits for the session check, so navigation here is not instant. */
export const instant = false;

export default async function EditWorkshopPage({ params }: PageProps<"/admin/workshops/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const workshop = isUuid(id) ? await workshopUseCases.getById(id) : null;
  if (!workshop) notFound();

  return (
    <AdminPageTemplate title={`Edit ${workshop.title}`}>
      <WorkshopForm action={updateWorkshop.bind(null, workshop.id)} workshop={workshop} />
    </AdminPageTemplate>
  );
}
