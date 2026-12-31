import type { WorkshopLocation } from "@/domain/entities/workshop";

export function WorkshopAddress({ location }: { location: WorkshopLocation }) {
  return (
    <>
      <address className="not-italic">
        {location.venue}
        <br />
        {location.address}, {location.city}
      </address>
      {location.mapUrl && (
        <a
          href={location.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          Open map
        </a>
      )}
      {location.notes && <p className="text-muted">{location.notes}</p>}
    </>
  );
}
