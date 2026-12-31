"use client";

import { workshopLevels, type Workshop } from "@/domain/entities/workshop";
import { Input, Select, Textarea } from "@/presentation/components/atoms/control";
import { FormField } from "@/presentation/components/molecules/form-field";
import { CatalogueForm } from "@/presentation/components/organisms/catalogue-form";
import { siteConfig } from "@/presentation/config/site";
import type { FormAction } from "@/presentation/lib/form-state";
import { formatLevel, toPriceInput } from "@/presentation/lib/format";
import { isoToZonedInput } from "@/presentation/lib/zoned-time";

interface WorkshopFormProps {
  action: FormAction;
  /** Leave out to create a new workshop. */
  workshop?: Workshop;
}

export function WorkshopForm({ action, workshop }: WorkshopFormProps) {
  return (
    <CatalogueForm
      action={action}
      cancelHref="/admin/workshops"
      photos={workshop?.photos}
      status={workshop?.status}
    >
      {(errors) => (
        <>
          <FormField name="title" label="Title" error={errors.title}>
            {(control) => (
              <Input {...control} maxLength={100} defaultValue={workshop?.title} required />
            )}
          </FormField>
          <FormField name="description" label="Description" error={errors.description}>
            {(control) => (
              <Textarea
                {...control}
                maxLength={2000}
                defaultValue={workshop?.description}
                required
              />
            )}
          </FormField>
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField name="level" label="Level" error={errors.level}>
              {(control) => (
                <Select {...control} defaultValue={workshop?.level}>
                  {workshopLevels.map((option) => (
                    <option key={option} value={option}>
                      {formatLevel(option)}
                    </option>
                  ))}
                </Select>
              )}
            </FormField>
            <FormField
              name="startsAt"
              label="Date and time"
              hint={`Time zone: ${siteConfig.timeZone}`}
              error={errors.startsAt}
            >
              {(control) => (
                <Input
                  {...control}
                  type="datetime-local"
                  defaultValue={workshop && isoToZonedInput(workshop.startsAt)}
                  required
                />
              )}
            </FormField>
            <FormField
              name="durationMinutes"
              label="Duration in minutes"
              error={errors.durationMinutes}
            >
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min={15}
                  max={1440}
                  defaultValue={workshop?.durationMinutes ?? 180}
                  required
                />
              )}
            </FormField>
            <FormField name="price" label="Price per person (USD)" error={errors.price}>
              {(control) => (
                <Input
                  {...control}
                  inputMode="decimal"
                  defaultValue={workshop && toPriceInput(workshop.price)}
                  required
                />
              )}
            </FormField>
            <FormField name="capacity" label="Capacity" error={errors.capacity}>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min={1}
                  max={1000}
                  defaultValue={workshop?.capacity ?? 8}
                  required
                />
              )}
            </FormField>
            <FormField name="seatsTaken" label="Seats taken" error={errors.seatsTaken}>
              {(control) => (
                <Input
                  {...control}
                  type="number"
                  min={0}
                  max={1000}
                  defaultValue={workshop?.seatsTaken ?? 0}
                  required
                />
              )}
            </FormField>
          </div>
          <fieldset className="grid gap-6">
            <legend className="mb-3 font-display text-2xl">Location</legend>
            <FormField name="venue" label="Venue name" error={errors.venue}>
              {(control) => (
                <Input
                  {...control}
                  maxLength={120}
                  defaultValue={workshop?.location.venue}
                  required
                />
              )}
            </FormField>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="address" label="Address" error={errors.address}>
                {(control) => (
                  <Input
                    {...control}
                    maxLength={200}
                    defaultValue={workshop?.location.address}
                    required
                  />
                )}
              </FormField>
              <FormField name="city" label="City" error={errors.city}>
                {(control) => (
                  <Input
                    {...control}
                    maxLength={100}
                    defaultValue={workshop?.location.city}
                    required
                  />
                )}
              </FormField>
            </div>
            <FormField name="mapUrl" label="Map link (optional)" error={errors.mapUrl}>
              {(control) => (
                <Input {...control} type="url" defaultValue={workshop?.location.mapUrl ?? ""} />
              )}
            </FormField>
            <FormField
              name="notes"
              label="Arrival notes (optional)"
              hint="Parking, which door to use, accessibility."
              error={errors.notes}
            >
              {(control) => (
                <Textarea
                  {...control}
                  maxLength={500}
                  defaultValue={workshop?.location.notes ?? ""}
                />
              )}
            </FormField>
          </fieldset>
        </>
      )}
    </CatalogueForm>
  );
}
