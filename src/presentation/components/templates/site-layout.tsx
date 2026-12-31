import type { ReactNode } from "react";

import { SiteFooter } from "@/presentation/components/organisms/site-footer";
import { SiteHeader } from "@/presentation/components/organisms/site-header";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
