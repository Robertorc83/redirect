export const MAX_PHOTOS = 8;

export interface Photo {
  /** Storage key, e.g. "0b1c….webp". */
  readonly key: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}
