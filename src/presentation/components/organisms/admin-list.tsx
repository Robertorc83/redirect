import Image from "next/image";
import Link from "next/link";

import type { Photo } from "@/domain/entities/photo";
import type { PublicationStatus } from "@/domain/entities/publication";
import { Badge } from "@/presentation/components/atoms/badge";
import { formatStatus } from "@/presentation/lib/format";
import { photoUrl } from "@/presentation/lib/photo-url";

interface AdminListItem {
  id: string;
  href: string;
  title: string;
  details: string;
  status: PublicationStatus;
  cover?: Photo;
}

interface AdminListProps {
  items: AdminListItem[];
  emptyMessage: string;
}

export function AdminList({ items, emptyMessage }: AdminListProps) {
  if (items.length === 0) return <p className="text-muted">{emptyMessage}</p>;

  return (
    <ul className="grid gap-3">
      {items.map(({ id, href, title, details, status, cover }) => (
        <li key={id} className="relative flex items-center gap-4 rounded-2xl bg-surface p-4">
          {cover ? (
            <Image
              src={photoUrl(cover)}
              alt=""
              width={56}
              height={56}
              className="size-14 rounded-lg object-cover"
            />
          ) : (
            <div className="size-14 shrink-0 rounded-lg bg-background" />
          )}
          <div className="min-w-0 flex-1">
            <Link
              href={href}
              className="font-semibold underline-offset-4 after:absolute after:inset-0 hover:underline"
            >
              {title}
            </Link>
            <p className="text-sm text-muted">{details}</p>
          </div>
          <Badge
            className={status === "published" ? "bg-primary text-primary-foreground" : undefined}
          >
            {formatStatus(status)}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
