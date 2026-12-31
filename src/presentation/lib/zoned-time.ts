import { siteConfig } from "@/presentation/config/site";

/** Converts between instants and `<input type="datetime-local">` values in the studio's time zone. */

export function isoToZonedInput(iso: string, timeZone: string = siteConfig.timeZone): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(new Date(iso));
  const part = (type: string) => parts.find((candidate) => candidate.type === type)?.value ?? "";
  return `${part("year").padStart(4, "0")}-${part("month")}-${part("day")}T${part("hour")}:${part("minute")}`;
}

/** Returns "" when the value is not a date and time. */
export function zonedInputToIso(value: string, timeZone: string = siteConfig.timeZone): string {
  const wanted = Date.parse(`${value}Z`);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) || Number.isNaN(wanted)) return "";

  // Start as if the value were UTC, then correct by the zone's offset. The second pass
  // covers offsets that change (daylight saving) between the guess and the real instant.
  let instant = wanted;
  for (let pass = 0; pass < 2; pass++) {
    const shown = Date.parse(`${isoToZonedInput(new Date(instant).toISOString(), timeZone)}Z`);
    instant += wanted - shown;
  }
  return new Date(instant).toISOString();
}
