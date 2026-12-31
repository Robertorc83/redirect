import type { ReactNode } from "react";

import { Container } from "@/presentation/components/atoms/container";
import { Heading } from "@/presentation/components/atoms/heading";

interface ListingTemplateProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function ListingTemplate({ title, description, children }: ListingTemplateProps) {
  return (
    <Container className="py-12 md:py-20">
      <div className="mb-10 flex flex-col gap-3">
        <Heading as="h1">{title}</Heading>
        <p className="max-w-prose text-lg text-muted">{description}</p>
      </div>
      {children}
    </Container>
  );
}
