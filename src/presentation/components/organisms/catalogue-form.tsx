"use client";

import { startTransition, useActionState, useState, type ReactNode } from "react";

import type { Photo } from "@/domain/entities/photo";
import { publicationStatuses, type PublicationStatus } from "@/domain/entities/publication";
import { Button, ButtonLink } from "@/presentation/components/atoms/button";
import { Select } from "@/presentation/components/atoms/control";
import { RemountOnHide } from "@/presentation/components/atoms/remount-on-hide";
import { FormField } from "@/presentation/components/molecules/form-field";
import { PhotoField } from "@/presentation/components/molecules/photo-field";
import type { FormAction } from "@/presentation/lib/form-state";
import { formatStatus } from "@/presentation/lib/format";

interface CatalogueFormProps {
  action: FormAction;
  cancelHref: string;
  photos?: readonly Photo[];
  status?: PublicationStatus;
  /** The fields specific to a product or a workshop. */
  children: (errors: Record<string, string>) => ReactNode;
}

function CatalogueFormFields({
  action,
  cancelHref,
  photos = [],
  status = "draft",
  children,
}: CatalogueFormProps) {
  const [state, dispatch, pending] = useActionState(action, {});
  const [uploading, setUploading] = useState(false);
  const errors = state.errors ?? {};

  return (
    <form
      action={dispatch}
      // React clears a form after its action runs. Submitting by hand keeps what was typed
      // when validation fails.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => dispatch(formData));
      }}
      className="grid max-w-3xl gap-6 rounded-card bg-surface p-6"
    >
      {children(errors)}
      <PhotoField defaultPhotos={photos} error={errors.photos} onUploadingChange={setUploading} />
      <FormField
        name="status"
        label="Status"
        hint="Only published items appear on the site."
        error={errors.status}
      >
        {(control) => (
          <Select {...control} defaultValue={status}>
            {publicationStatuses.map((option) => (
              <option key={option} value={option}>
                {formatStatus(option)}
              </option>
            ))}
          </Select>
        )}
      </FormField>
      {state.message && (
        <p role="alert" className="font-semibold text-red-800">
          {state.message}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending || uploading}>
          {pending ? "Saving…" : "Save"}
        </Button>
        <ButtonLink href={cancelHref} variant="outline">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}

export function CatalogueForm(props: CatalogueFormProps) {
  return (
    <RemountOnHide>
      <CatalogueFormFields {...props} />
    </RemountOnHide>
  );
}
