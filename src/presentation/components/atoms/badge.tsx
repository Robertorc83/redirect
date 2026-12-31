import type { ComponentProps } from "react";

import { cn } from "@/presentation/lib/cn";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full bg-accent px-2.5 py-1 text-sm font-semibold whitespace-nowrap text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}
