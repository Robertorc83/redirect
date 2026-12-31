"use client";

import Image from "next/image";
import { useState } from "react";

import { MAX_PHOTOS, type Photo } from "@/domain/entities/photo";
import { Input } from "@/presentation/components/atoms/control";
import { photoUrl } from "@/presentation/lib/photo-url";

const smallButton =
  "min-h-10 rounded-full border-2 border-foreground px-3 text-sm font-semibold disabled:opacity-40";

async function upload(file: File): Promise<Photo> {
  const body = new FormData();
  body.set("photo", file);
  const response = await fetch("/api/admin/photos", { method: "POST", body });
  const result = await response.json<Omit<Photo, "alt"> & { message?: string }>().catch(() => null);
  if (!response.ok || !result) throw new Error(result?.message ?? "The upload failed. Try again.");
  const { key, width, height } = result;
  return { key, width, height, alt: "" };
}

interface PhotoFieldProps {
  defaultPhotos: readonly Photo[];
  error?: string;
  onUploadingChange: (uploading: boolean) => void;
}

export function PhotoField({ defaultPhotos, error, onUploadingChange }: PhotoFieldProps) {
  const [photos, setPhotos] = useState(defaultPhotos);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string>();
  const message = uploadError ?? error;

  async function addFiles(files: File[]) {
    const room = MAX_PHOTOS - photos.length;
    setUploadError(files.length > room ? `Only ${MAX_PHOTOS} photos fit.` : undefined);
    setUploading(true);
    onUploadingChange(true);
    try {
      for (const file of files.slice(0, room)) {
        const photo = await upload(file);
        setPhotos((current) => [...current, photo]);
      }
    } catch (failure) {
      setUploadError(failure instanceof Error ? failure.message : "The upload failed. Try again.");
    } finally {
      setUploading(false);
      onUploadingChange(false);
    }
  }

  function describe(key: string, alt: string) {
    setPhotos((current) => current.map((photo) => (photo.key === key ? { ...photo, alt } : photo)));
  }

  function moveEarlier(index: number) {
    setPhotos((current) => {
      const next = [...current];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  }

  return (
    <fieldset>
      <legend className="mb-1.5 font-semibold">Photos</legend>
      <input type="hidden" name="photos" value={JSON.stringify(photos)} />
      <ul className="grid gap-3">
        {photos.map((photo, index) => (
          <li key={photo.key} className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-3">
            <Image
              src={photoUrl(photo)}
              alt=""
              width={80}
              height={80}
              className="size-20 rounded-lg object-cover"
            />
            <div className="min-w-48 flex-1">
              <label htmlFor={`alt-${photo.key}`} className="text-sm">
                {index === 0 ? "Cover photo description" : `Photo ${index + 1} description`}
              </label>
              <Input
                id={`alt-${photo.key}`}
                value={photo.alt}
                maxLength={200}
                required
                onChange={(event) => describe(photo.key, event.target.value)}
              />
            </div>
            <button
              type="button"
              className={smallButton}
              disabled={index === 0}
              aria-label={`Move photo ${index + 1} earlier`}
              onClick={() => moveEarlier(index)}
            >
              Move up
            </button>
            <button
              type="button"
              className={smallButton}
              aria-label={`Remove photo ${index + 1}`}
              onClick={() => setPhotos((current) => current.filter(({ key }) => key !== photo.key))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <Input
        type="file"
        aria-label="Add photos"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="mt-3"
        disabled={uploading || photos.length >= MAX_PHOTOS}
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          event.target.value = "";
          void addFiles(files);
        }}
      />
      <p className="mt-1 text-sm text-muted" role="status">
        {uploading
          ? "Uploading…"
          : `Up to ${MAX_PHOTOS} JPEG, PNG or WebP photos, 15 MB each. The first is the cover.`}
      </p>
      {message && (
        <p role="alert" className="mt-1 text-sm font-semibold text-red-800">
          {message}
        </p>
      )}
    </fieldset>
  );
}
