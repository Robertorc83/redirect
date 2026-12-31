import type { ReactNode } from "react";

import { SiteLayout } from "@/presentation/components/templates/site-layout";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}
