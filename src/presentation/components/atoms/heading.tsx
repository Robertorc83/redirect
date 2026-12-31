import type { ComponentProps } from "react";

import { cn } from "@/presentation/lib/cn";

const sizes = {
  xl: "text-[3.375rem] leading-[0.98] tracking-[-0.015em] md:text-[4.25rem] xl:text-[5.5rem]",
  lg: "text-[2.625rem] leading-none md:text-6xl md:leading-none",
  md: "text-4xl leading-none md:text-[2.875rem] md:leading-none",
  sm: "text-[1.3125rem] leading-[1.1] md:text-[1.6875rem] md:leading-[1.1]",
} as const;

interface HeadingProps extends ComponentProps<"h2"> {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizes;
}

/** `as` sets the document outline; `size` sets the look. */
export function Heading({ as: Tag = "h2", size = "lg", className, ...props }: HeadingProps) {
  return <Tag className={cn("font-display text-balance", sizes[size], className)} {...props} />;
}
