import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/presentation/lib/cn";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full border-2 px-6 py-2 text-center font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
  accent: "border-accent bg-accent text-accent-foreground hover:bg-accent/90",
  outline: "border-foreground text-foreground hover:bg-surface",
} as const;

interface ButtonStyleProps {
  variant?: keyof typeof variants;
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyleProps) {
  return <button type={type} className={cn(base, variants[variant], className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & ButtonStyleProps) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
