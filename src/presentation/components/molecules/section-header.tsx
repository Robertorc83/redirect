import Link from "next/link";

import { Heading } from "@/presentation/components/atoms/heading";

interface SectionHeaderProps {
  title: string;
  link: { label: string; href: string };
}

export function SectionHeader({ title, link }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <Heading>{title}</Heading>
      <Link
        href={link.href}
        className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
      >
        {link.label}
      </Link>
    </div>
  );
}
