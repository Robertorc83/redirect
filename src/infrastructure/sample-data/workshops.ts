import type { WorkshopInput } from "@/domain/entities/workshop";

type SampleWorkshop = WorkshopInput & { slug: string };

type WorkshopTemplate = Omit<SampleWorkshop, "startsAt" | "location" | "photos" | "status"> & {
  daysFromNow: number;
  hourUtc: number;
};

const location = {
  venue: "Clay Studio",
  address: "1 Example Street",
  city: "Example City",
  mapUrl: null,
  notes: null,
};

const templates: WorkshopTemplate[] = [
  {
    slug: "first-time-on-the-wheel",
    title: "First time on the wheel",
    description: "Learn to centre, open and pull a cylinder. Two finished pots each.",
    level: "beginner",
    daysFromNow: 9,
    hourUtc: 10,
    durationMinutes: 180,
    price: { amount: 7500, currency: "USD" },
    capacity: 8,
    seatsTaken: 5,
  },
  {
    slug: "hand-built-planters",
    title: "Hand-built planters",
    description: "Slabs, coils and a drainage hole. No wheel needed.",
    level: "all-levels",
    daysFromNow: 17,
    hourUtc: 11,
    durationMinutes: 180,
    price: { amount: 6500, currency: "USD" },
    capacity: 10,
    seatsTaken: 4,
  },
  {
    slug: "glaze-night",
    title: "Glaze night",
    description: "Dip, pour and brush the pots you made earlier.",
    level: "all-levels",
    daysFromNow: 21,
    hourUtc: 18,
    durationMinutes: 150,
    price: { amount: 4500, currency: "USD" },
    capacity: 8,
    seatsTaken: 7,
  },
  {
    slug: "make-a-teapot",
    title: "Make a teapot",
    description: "Body, lid, spout and handle. For people who can already throw.",
    level: "intermediate",
    daysFromNow: 30,
    hourUtc: 10,
    durationMinutes: 360,
    price: { amount: 14000, currency: "USD" },
    capacity: 6,
    seatsTaken: 6,
  },
];

/** Dates are relative to `now` so a fresh seed always has upcoming workshops. */
export function buildSampleWorkshops(now: Date): SampleWorkshop[] {
  return templates.map(({ daysFromNow, hourUtc, ...workshop }) => ({
    ...workshop,
    location,
    photos: [],
    status: "published" as const,
    startsAt: new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysFromNow, hourUtc),
    ).toISOString(),
  }));
}
