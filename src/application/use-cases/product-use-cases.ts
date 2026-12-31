import { uniqueSlug } from "@/application/slug";
import type { Product, ProductInput } from "@/domain/entities/product";
import { isPublished } from "@/domain/entities/publication";
import type { ProductRepository } from "@/domain/ports/product-repository";

export function createProductUseCases(products: ProductRepository) {
  const listPublished = async () => (await products.findAll()).filter(isPublished);

  return {
    list: (): Promise<Product[]> => listPublished(),

    async getBySlug(slug: string): Promise<Product | null> {
      const product = await products.findBySlug(slug);
      return product && isPublished(product) ? product : null;
    },

    async listFeatured(limit: number): Promise<Product[]> {
      return (await listPublished()).filter((product) => product.featured).slice(0, limit);
    },

    /** Admin only: includes drafts and archived products. */
    listAll: (): Promise<Product[]> => products.findAll(),
    getById: (id: string): Promise<Product | null> => products.findById(id),

    async create(input: ProductInput): Promise<void> {
      const slug = await uniqueSlug(
        input.name,
        async (candidate) => (await products.findBySlug(candidate)) !== null,
      );
      await products.create(slug, input);
    },

    /** The slug stays as it was, so existing links keep working. */
    update: (id: string, input: ProductInput): Promise<boolean> => products.update(id, input),
  };
}
