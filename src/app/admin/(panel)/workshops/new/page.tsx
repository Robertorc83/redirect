import type { Metadata } from "next";

import { createWorkshop } from "@/app/admin/_actions/workshops";
import { requireAdmin } from "@/app/admin/_lib/session";
import { WorkshopForm } from "@/presentation/components/organisms/workshop-form";
import { AdminPageTemplate } from "@/presentation/components/templates/admin-page-template";

export const metadata: Metadata = { title: "Add workshop" };

/** Always waits for the session check, so navigation here is not instant. */
export const instant = false;

export default async function NewWorkshopPage() {
  await requireAdmin();

  return (
    <AdminPageTemplate title="Add workshop">
      <WorkshopForm action={createWorkshop} />
    </AdminPageTemplate>
  );
}
