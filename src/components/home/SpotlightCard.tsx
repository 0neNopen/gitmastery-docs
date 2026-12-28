import React from "react";
import { cn } from "@/lib/utils/cn";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  className?: string;
}

/**
 * Flat bordered card container replacing the old cursor-glow wrapper.
 * Kept under the same export name for compatibility with any caller.
 */
export function SpotlightCard({
  children,
  className,
  ...props
}: SpotlightCardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-lg border border-border bg-surface-low p-6 transition-colors duration-150",
        "hover:border-primary/45",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
