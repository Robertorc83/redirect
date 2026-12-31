import { Container } from "@/presentation/components/atoms/container";
import { NavLinks } from "@/presentation/components/molecules/nav-links";
import { siteConfig } from "@/presentation/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground [--focus:var(--primary-foreground)]">
      <Container className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 py-14">
        <div className="flex flex-col gap-3">
          <p className="font-display text-4xl">{siteConfig.name}</p>
          <p>{siteConfig.description}</p>
        </div>
        <NavLinks label="Footer" />
      </Container>
    </footer>
  );
}
