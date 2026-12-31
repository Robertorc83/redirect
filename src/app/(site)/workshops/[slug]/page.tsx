import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getUpcomingWorkshops, getWorkshop } from "@/app/_queries/workshops";
import { seatsLeft } from "@/domain/entities/workshop";
import { WheelIllustration } from "@/presentation/components/atoms/wheel-illustration";
import { PhotoGallery } from "@/presentation/components/molecules/photo-gallery";
import { WorkshopAddress } from "@/presentation/components/molecules/workshop-address";
import { DetailTemplate } from "@/presentation/components/templates/detail-template";
import {
  formatDate,
  formatDuration,
  formatLevel,
  formatMoney,
  formatSeatsLeft,
  formatTimeRange,
} from "@/presentation/lib/format";

export async function generateStaticParams() {
  const workshops = await getUpcomingWorkshops();
  // The build fails on an empty list. The placeholder resolves to "not found".
  return workshops.length > 0 ? workshops.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/workshops/[slug]">): Promise<Metadata> {
  const workshop = await getWorkshop((await params).slug);
  return workshop ? { title: workshop.title, description: workshop.description } : {};
}

export default async function WorkshopPage({ params }: PageProps<"/workshops/[slug]">) {
  const workshop = await getWorkshop((await params).slug);
  if (!workshop) notFound();

  return (
    <DetailTemplate
      title={workshop.title}
      description={workshop.description}
      price={formatMoney(workshop.price)}
      media={
        workshop.photos.length > 0 ? (
          <PhotoGallery photos={workshop.photos} />
        ) : (
          <WheelIllustration />
        )
      }
      facts={[
        { label: "Date", value: formatDate(workshop.startsAt) },
        { label: "Time", value: formatTimeRange(workshop.startsAt, workshop.durationMinutes) },
        { label: "Duration", value: formatDuration(workshop.durationMinutes) },
        { label: "Location", value: <WorkshopAddress location={workshop.location} /> },
        { label: "Level", value: formatLevel(workshop.level) },
        { label: "Seats", value: formatSeatsLeft(seatsLeft(workshop)) },
      ]}
    />
  );
}
