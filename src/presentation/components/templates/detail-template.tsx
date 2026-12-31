import type { ReactNode } from "react";

import { Container } from "@/presentation/components/atoms/container";
import { Heading } from "@/presentation/components/atoms/heading";

interface DetailTemplateProps {
  title: string;
  description: string;
  price: string;
  facts: { label: string; value: ReactNode }[];
  media: ReactNode;
}

export function DetailTemplate({ title, description, price, facts, media }: DetailTemplateProps) {
  return (
    <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
      <div className="mx-auto w-full max-w-lg">{media}</div>
      <div className="flex flex-col gap-6">
        <Heading as="h1">{title}</Heading>
        <p className="text-2xl font-semibold">{price}</p>
        <p className="max-w-prose text-lg">{description}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 rounded-card bg-surface p-6">
          {facts.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  );
}
