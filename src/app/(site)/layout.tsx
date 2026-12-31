import type { ReactNode } from "react";

import { SiteLayout } from "@/presentation/components/templates/site-layout";

/** Read from the database on every visit, so admin changes show up at once. */
export const dynamic = "force-dynamic";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}
