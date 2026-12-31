import type { ComponentProps } from "react";

import { cn } from "@/presentation/lib/cn";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[85rem] px-4 sm:px-10", className)} {...props} />;
}
