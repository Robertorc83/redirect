import type { Money } from "./money";
import type { Photo } from "./photo";
import type { PublicationStatus } from "./publication";

export const workshopLevels = ["beginner", "intermediate", "all-levels"] as const;

export type WorkshopLevel = (typeof workshopLevels)[number];

export interface WorkshopLocation {
  readonly venue: string;
  readonly address: string;
  readonly city: string;
  readonly mapUrl: string | null;
  /** Arrival notes, e.g. parking or which door to use. */
  readonly notes: string | null;
}

export interface Workshop {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly level: WorkshopLevel;
  /** ISO 8601 instant. */
  readonly startsAt: string;
  readonly durationMinutes: number;
  readonly price: Money;
  readonly capacity: number;
  readonly seatsTaken: number;
  readonly location: WorkshopLocation;
  /** The first photo is the cover. */
  readonly photos: readonly Photo[];
  readonly status: PublicationStatus;
}

/** What an admin edits. The id and slug are assigned by the application. */
export type WorkshopInput = Omit<Workshop, "id" | "slug">;

export function seatsLeft(workshop: Workshop): number {
  return Math.max(0, workshop.capacity - workshop.seatsTaken);
}

export function isUpcoming(workshop: Workshop, now: Date): boolean {
  return new Date(workshop.startsAt).getTime() > now.getTime();
}
