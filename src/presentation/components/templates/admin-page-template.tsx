import type { ReactNode } from "react";

import { ButtonLink } from "@/presentation/components/atoms/button";
import { Container } from "@/presentation/components/atoms/container";
import { Heading } from "@/presentation/components/atoms/heading";

interface AdminPageTemplateProps {
  title: string;
  action?: { label: string; href: string };
  children: ReactNode;
}

export function AdminPageTemplate({ title, action, children }: AdminPageTemplateProps) {
  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Heading as="h1" size="md">
          {title}
        </Heading>
        {action && <ButtonLink href={action.href}>{action.label}</ButtonLink>}
      </div>
      {children}
    </Container>
  );
}
