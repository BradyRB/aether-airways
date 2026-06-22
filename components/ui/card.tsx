import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border/80 bg-white/62 shadow-soft backdrop-blur transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-gold",
        className
      )}
      {...props}
    />
  );
}
