export const publicationStatuses = ["draft", "published", "archived"] as const;

/** Only published items appear on the public site. */
export type PublicationStatus = (typeof publicationStatuses)[number];

export function isPublished(item: { readonly status: PublicationStatus }): boolean {
  return item.status === "published";
}
