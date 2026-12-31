import type { Metadata } from "next";

import { getUpcomingWorkshops } from "@/app/_queries/workshops";
import { PotJourney } from "@/presentation/components/organisms/pot-journey";
import { WorkshopList } from "@/presentation/components/organisms/workshop-list";
import { ListingTemplate } from "@/presentation/components/templates/listing-template";

export const metadata: Metadata = { title: "Workshops" };

/** Waits for the current catalogue instead of showing a placeholder. */
export const instant = false;

export default async function WorkshopsPage() {
  return (
    <>
      <ListingTemplate title="Workshops" description="Small groups, with all materials included.">
        <WorkshopList workshops={await getUpcomingWorkshops()} />
      </ListingTemplate>
      <PotJourney />
    </>
  );
}
