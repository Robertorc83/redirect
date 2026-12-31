export function slugify(text: string): string {
  const slug = text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "");
  return slug || "item";
}

/** Appends -2, -3… until the slug is free. */
export async function uniqueSlug(
  text: string,
  isTaken: (slug: string) => Promise<boolean>,
): Promise<string> {
  const base = slugify(text);
  let slug = base;
  for (let suffix = 2; await isTaken(slug); suffix++) slug = `${base}-${suffix}`;
  return slug;
}
