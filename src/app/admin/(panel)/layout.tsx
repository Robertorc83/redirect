import type { ReactNode } from "react";

import { logout } from "@/app/admin/_actions/auth";
import { AdminHeader } from "@/presentation/components/organisms/admin-header";

/** Holds no private data. Each page checks the session before it loads anything. */
export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AdminHeader logout={logout} />
      <main>{children}</main>
    </>
  );
}
