import Link from "next/link";

import { siteConfig } from "@/presentation/config/site";

export function NavLinks({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex gap-4 sm:gap-8">
        {siteConfig.navigation.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
