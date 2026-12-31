import type { Money } from "@/domain/entities/money";
import type { ProductCategory } from "@/domain/entities/product";
import type { PublicationStatus } from "@/domain/entities/publication";
import type { WorkshopLevel } from "@/domain/entities/workshop";
import { siteConfig } from "@/presentation/config/site";

export function formatMoney({ amount, currency }: Money): string {
  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency,
    trailingZeroDisplay: "stripIfInteger",
  }).format(amount / 100);
}

function dateFormat(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  return new Intl.DateTimeFormat(siteConfig.locale, { ...options, timeZone: siteConfig.timeZone });
}

export function formatDate(iso: string): string {
  return dateFormat({ dateStyle: "full" }).format(new Date(iso));
}

/** Separate pieces for layouts that set the day number apart. */
export function formatDateParts(iso: string) {
  const date = new Date(iso);
  return {
    day: dateFormat({ day: "numeric" }).format(date),
    weekday: dateFormat({ weekday: "short" }).format(date),
    month: dateFormat({ month: "short" }).format(date),
  };
}

export function formatTimeRange(startsAt: string, durationMinutes: number): string {
  const start = new Date(startsAt);
  const end = new Date(start.getTime() + durationMinutes * 60_000);
  return dateFormat({ timeStyle: "short" }).formatRange(start, end);
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours} h`, rest && `${rest} min`].filter(Boolean).join(" ");
}

export function formatSeatsLeft(seats: number): string {
  if (seats === 0) return "Sold out";
  return seats === 1 ? "1 seat left" : `${seats} seats left`;
}

const levelLabels: Record<WorkshopLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  "all-levels": "All levels",
};

export function formatLevel(level: WorkshopLevel): string {
  return levelLabels[level];
}

const categoryLabels: Record<ProductCategory, string> = {
  mug: "Mug",
  bowl: "Bowl",
  vase: "Vase",
  plate: "Plate",
  jar: "Jar",
  teapot: "Teapot",
};

export function formatCategory(category: ProductCategory): string {
  return categoryLabels[category];
}

const statusLabels: Record<PublicationStatus, string> = {
  draft: "Draft",
  published: "Published",
  archived: "Archived",
};

export function formatStatus(status: PublicationStatus): string {
  return statusLabels[status];
}

/** Plain decimal for a price input, e.g. "34.50". */
export function toPriceInput({ amount }: Money): string {
  return (amount / 100).toFixed(2);
}
