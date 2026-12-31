import type { ComponentProps } from "react";

import { cn } from "@/presentation/lib/cn";

const base =
  "min-h-12 w-full rounded-xl border-2 border-border bg-white px-4 py-2 text-foreground aria-invalid:border-red-700";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(base, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={4} className={cn(base, className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(base, className)} {...props} />;
}
