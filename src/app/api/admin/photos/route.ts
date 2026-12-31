import { getAdmin } from "@/app/admin/_lib/session";
import { photoStorage } from "@/infrastructure/container";

const MAX_BYTES = 15 * 1024 * 1024;
const MULTIPART_OVERHEAD = 20 * 1024;

const failure = (status: number, message: string) => Response.json({ message }, { status });

export async function POST(request: Request) {
  if (!(await getAdmin())) return failure(401, "Your session has ended. Log in again.");

  // Checked before reading the body, so an oversized upload is never buffered.
  const length = Number(request.headers.get("content-length"));
  if (!length) return failure(411, "The upload has no size.");
  if (length > MAX_BYTES + MULTIPART_OVERHEAD) return failure(413, "Use a photo under 15 MB.");

  const file = await request.formData().then(
    (formData) => formData.get("photo"),
    () => null,
  );
  if (!(file instanceof File)) return failure(400, "No photo was sent.");

  const photo = await photoStorage.save(new Uint8Array(await file.arrayBuffer()));
  return photo ? Response.json(photo) : failure(415, "Use a JPEG, PNG or WebP photo.");
}
