import { uniqueSlug } from "@/application/slug";
import { isPublished } from "@/domain/entities/publication";
import { isUpcoming, type Workshop, type WorkshopInput } from "@/domain/entities/workshop";
import type { Clock } from "@/domain/ports/clock";
import type { WorkshopRepository } from "@/domain/ports/workshop-repository";

export function createWorkshopUseCases(workshops: WorkshopRepository, clock: Clock) {
  return {
    async getBySlug(slug: string): Promise<Workshop | null> {
      const workshop = await workshops.findBySlug(slug);
      return workshop && isPublished(workshop) ? workshop : null;
    },

    /** Soonest first. */
    async listUpcoming(limit?: number): Promise<Workshop[]> {
      const now = clock.now();
      const all = await workshops.findAll();
      return all
        .filter((workshop) => isPublished(workshop) && isUpcoming(workshop, now))
        .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
        .slice(0, limit);
    },

    /** Admin only: includes drafts, archived and past workshops. */
    listAll: (): Promise<Workshop[]> => workshops.findAll(),
    getById: (id: string): Promise<Workshop | null> => workshops.findById(id),

    async create(input: WorkshopInput): Promise<void> {
      const slug = await uniqueSlug(
        input.title,
        async (candidate) => (await workshops.findBySlug(candidate)) !== null,
      );
      await workshops.create(slug, input);
    },

    /** The slug stays as it was, so existing links keep working. */
    update: (id: string, input: WorkshopInput): Promise<boolean> => workshops.update(id, input),
  };
}
