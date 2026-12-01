import { cn } from "@/lib/cn";
import { InputHTMLAttributes, forwardRef } from "react";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-lg border border-border-strong bg-elevated px-3.5 text-sm text-foreground",
        "placeholder:text-muted/80 transition-shadow duration-150",
        "hover:border-foreground/30",
        "focus-visible:border-accent focus-visible:outline-none focus-visible:shadow-ring",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
