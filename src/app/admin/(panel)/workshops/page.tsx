import type { Metadata } from "next";

import { requireAdmin } from "@/app/admin/_lib/session";
import { seatsLeft } from "@/domain/entities/workshop";
import { workshopUseCases } from "@/infrastructure/container";
import { AdminList } from "@/presentation/components/organisms/admin-list";
import { AdminPageTemplate } from "@/presentation/components/templates/admin-page-template";
import { formatDate, formatSeatsLeft } from "@/presentation/lib/format";

export const metadata: Metadata = { title: "Manage workshops" };

/** Always waits for the session check, so navigation here is not instant. */
export const instant = false;

export default async function AdminWorkshopsPage() {
  await requireAdmin();
  const workshops = await workshopUseCases.listAll();

  return (
    <AdminPageTemplate
      title="Workshops"
      action={{ label: "Add workshop", href: "/admin/workshops/new" }}
    >
      <AdminList
        emptyMessage="No workshops yet."
        items={workshops.map((item) => ({
          id: item.id,
          href: `/admin/workshops/${item.id}`,
          title: item.title,
          details: `${formatDate(item.startsAt)} · ${item.location.city} · ${formatSeatsLeft(seatsLeft(item))}`,
          status: item.status,
          cover: item.photos[0],
        }))}
      />
    </AdminPageTemplate>
  );
}
