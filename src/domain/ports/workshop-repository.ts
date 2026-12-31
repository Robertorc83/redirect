import type { Workshop, WorkshopInput } from "@/domain/entities/workshop";

export interface WorkshopRepository {
  findAll(): Promise<Workshop[]>;
  findBySlug(slug: string): Promise<Workshop | null>;
  findById(id: string): Promise<Workshop | null>;
  create(slug: string, input: WorkshopInput): Promise<void>;
  /** Returns false when there is no such workshop. */
  update(id: string, input: WorkshopInput): Promise<boolean>;
}
