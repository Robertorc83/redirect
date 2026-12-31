import Link from "next/link";

import { Container } from "@/presentation/components/atoms/container";
import { NavLinks } from "@/presentation/components/molecules/nav-links";
import { siteConfig } from "@/presentation/config/site";

export function SiteHeader() {
  return (
    <header className="relative z-20 pt-3 sm:pt-5">
      <Container className="max-sm:px-3">
        <div className="flex items-center justify-between gap-3 rounded-full bg-surface px-5 py-2 sm:px-7">
          <Link
            href="/"
            className="font-display text-lg whitespace-nowrap min-[360px]:text-xl sm:text-[1.5625rem]"
          >
            {siteConfig.name}
          </Link>
          <NavLinks label="Main" />
        </div>
      </Container>
    </header>
  );
}
