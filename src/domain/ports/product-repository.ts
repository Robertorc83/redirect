import type { Product, ProductInput } from "@/domain/entities/product";

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  findBySlug(slug: string): Promise<Product | null>;
  findById(id: string): Promise<Product | null>;
  create(slug: string, input: ProductInput): Promise<void>;
  /** Returns false when there is no such product. */
  update(id: string, input: ProductInput): Promise<boolean>;
}
