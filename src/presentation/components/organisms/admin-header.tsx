import Link from "next/link";

import { Button } from "@/presentation/components/atoms/button";
import { Container } from "@/presentation/components/atoms/container";

const links = [
  { label: "Products", href: "/admin/products" },
  { label: "Workshops", href: "/admin/workshops" },
  { label: "View site", href: "/" },
];

export function AdminHeader({ logout }: { logout: () => Promise<void> }) {
  return (
    <header className="bg-surface">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-3">
        <nav aria-label="Admin">
          <ul className="flex flex-wrap gap-5">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <form action={logout}>
          <Button type="submit" variant="outline">
            Log out
          </Button>
        </form>
      </Container>
    </header>
  );
}
