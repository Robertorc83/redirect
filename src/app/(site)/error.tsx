"use client";

import { useEffect } from "react";

import { Button } from "@/presentation/components/atoms/button";
import { ListingTemplate } from "@/presentation/components/templates/listing-template";

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ListingTemplate title="This page couldn't load" description="Try loading it again.">
      <Button onClick={() => retry()}>Try again</Button>
    </ListingTemplate>
  );
}
