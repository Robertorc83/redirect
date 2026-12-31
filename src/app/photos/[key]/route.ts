import { photoStorage } from "@/infrastructure/container";

export async function GET(_: Request, { params }: RouteContext<"/photos/[key]">) {
  const bytes = await photoStorage.read((await params).key);
  if (!bytes) return new Response("Not found", { status: 404 });

  return new Response(bytes, {
    headers: {
      "Content-Type": "image/webp",
      // Keys are random and never reused.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
