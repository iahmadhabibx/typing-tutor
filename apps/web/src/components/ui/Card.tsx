import { cn } from "@/lib/cn";
import { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-elevated p-5 shadow-soft md:p-6",
        className,
      )}
      {...props}
    />
  );
}
