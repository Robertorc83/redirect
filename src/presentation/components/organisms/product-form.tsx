"use client";

import { productCategories, type Product } from "@/domain/entities/product";
import { Input, Select, Textarea } from "@/presentation/components/atoms/control";
import { FormField } from "@/presentation/components/molecules/form-field";
import { CatalogueForm } from "@/presentation/components/organisms/catalogue-form";
import type { FormAction } from "@/presentation/lib/form-state";
import { formatCategory, toPriceInput } from "@/presentation/lib/format";

interface ProductFormProps {
  action: FormAction;
  /** Leave out to create a new product. */
  product?: Product;
}

export function ProductForm({ action, product }: ProductFormProps) {
  return (
    <CatalogueForm
      action={action}
      cancelHref="/admin/products"
      photos={product?.photos}
      status={product?.status}
    >
      {(errors) => (
        <>
          <FormField name="name" label="Name" error={errors.name}>
            {(control) => (
              <Input {...control} maxLength={100} defaultValue={product?.name} required />
            )}
          </FormField>
          <FormField name="description" label="Description" error={errors.description}>
            {(control) => (
              <Textarea
                {...control}
                maxLength={2000}
                defaultValue={product?.description}
                required
              />
            )}
          </FormField>
          <FormField
            name="specs"
            label="Material and size"
            hint="For example: Stoneware, 350 ml"
            error={errors.specs}
          >
            {(control) => (
              <Input {...control} maxLength={150} defaultValue={product?.specs} required />
            )}
          </FormField>
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField name="category" label="Category" error={errors.category}>
              {(control) => (
                <Select {...control} defaultValue={product?.category}>
                  {productCategories.map((option) => (
                    <option key={option} value={option}>
                      {formatCategory(option)}
                    </option>
                  ))}
                </Select>
              )}
            </FormField>
            <FormField name="price" label="Price (USD)" error={errors.price}>
              {(control) => (
                <Input
                  {...control}
                  inputMode="decimal"
                  defaultValue={product && toPriceInput(product.price)}
                  required
                />
              )}
            </FormField>
            <FormField name="stock" label="Pieces in stock" error={errors.stock}>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min={0}
                  max={100000}
                  defaultValue={product?.stock ?? 1}
                  required
                />
              )}
            </FormField>
          </div>
          <label className="flex min-h-11 items-center gap-3 font-semibold">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={product?.featured}
              className="size-5 accent-primary"
            />
            Show on the home page
          </label>
        </>
      )}
    </CatalogueForm>
  );
}
