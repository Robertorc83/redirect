import type { Workshop } from "@/domain/entities/workshop";
import { WorkshopCard } from "@/presentation/components/molecules/workshop-card";

export function WorkshopList({ workshops }: { workshops: Workshop[] }) {
  if (workshops.length === 0) {
    return <p className="text-muted">There are no workshops scheduled right now.</p>;
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      {workshops.map((workshop, index) => (
        <li key={workshop.id}>
          <WorkshopCard workshop={workshop} highlighted={index === 0} />
        </li>
      ))}
    </ul>
  );
}
