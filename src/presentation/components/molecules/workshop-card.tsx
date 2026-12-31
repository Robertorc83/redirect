import { seatsLeft, type Workshop } from "@/domain/entities/workshop";
import { Badge } from "@/presentation/components/atoms/badge";
import { ButtonLink } from "@/presentation/components/atoms/button";
import { Heading } from "@/presentation/components/atoms/heading";
import { cn } from "@/presentation/lib/cn";
import {
  formatDateParts,
  formatMoney,
  formatSeatsLeft,
  formatTimeRange,
} from "@/presentation/lib/format";

interface WorkshopCardProps {
  workshop: Workshop;
  /** Green treatment, used for the next workshop on the calendar. */
  highlighted?: boolean;
}

export function WorkshopCard({ workshop, highlighted = false }: WorkshopCardProps) {
  const { day, weekday, month } = formatDateParts(workshop.startsAt);
  const secondaryText = highlighted ? undefined : "text-muted";

  return (
    <article
      className={cn(
        "flex h-full flex-col gap-3.5 rounded-card p-6",
        highlighted
          ? "bg-primary text-primary-foreground [--focus:var(--primary-foreground)]"
          : "bg-surface",
      )}
    >
      <time dateTime={workshop.startsAt} className="flex items-center gap-3.5">
        <span className="font-display text-[4rem] leading-[0.85]">{day}</span>{" "}
        <span className="leading-tight font-semibold">
          {weekday} <br />
          {month}
        </span>
      </time>
      <Heading as="h3" size="sm">
        {workshop.title}
      </Heading>
      <p className={cn("flex-1", secondaryText)}>{workshop.description}</p>
      <p className={secondaryText}>
        {formatTimeRange(workshop.startsAt, workshop.durationMinutes)}
        <br />
        {workshop.location.venue}, {workshop.location.city}
      </p>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[1.375rem] font-semibold">{formatMoney(workshop.price)}</p>
        <Badge>{formatSeatsLeft(seatsLeft(workshop))}</Badge>
      </div>
      <ButtonLink href={`/workshops/${workshop.slug}`} variant={highlighted ? "accent" : "primary"}>
        View workshop<span className="sr-only">: {workshop.title}</span>
      </ButtonLink>
    </article>
  );
}
