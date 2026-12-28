import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Info, Lightbulb, AlertTriangle, HelpCircle } from "lucide-react";

import { cn } from "@/lib/utils/cn";

const calloutVariants = cva(
  "not-prose flex items-start gap-3.5 rounded-lg border p-4 text-sm leading-relaxed sm:p-5",
  {
    variants: {
      variant: {
        info: "border-accent-blue/25 bg-accent-blue/[0.06] text-foreground",
        tip: "border-accent-yellow/25 bg-accent-yellow/[0.06] text-foreground",
        warning: "border-accent-red/30 bg-accent-red/[0.07] text-foreground",
        quiz: "border-primary/25 bg-primary/[0.06] text-foreground",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
);

const iconColorVariants = {
  info: "text-accent-blue",
  tip: "text-accent-yellow",
  warning: "text-accent-red",
  quiz: "text-primary",
} as const;

const iconByVariant = {
  info: Info,
  tip: Lightbulb,
  warning: AlertTriangle,
  quiz: HelpCircle,
} as const;

export interface CalloutProps extends VariantProps<typeof calloutVariants> {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Callout({ variant = "info", title, children, className }: CalloutProps) {
  const safeVariant = variant ?? "info";
  const Icon = iconByVariant[safeVariant];
  const iconColor = iconColorVariants[safeVariant];

  return (
    <div role="note" className={cn(calloutVariants({ variant: safeVariant }), className)}>
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", iconColor)} aria-hidden />
      <div className="min-w-0 flex-1">
        {title && (
          <p className="mb-1 text-sm font-semibold text-foreground">
            {title}
          </p>
        )}
        <div className="text-foreground/90 [&_p+p]:mt-2 [&_p]:my-0 [&_code]:rounded [&_code]:border [&_code]:border-border [&_code]:bg-surface-low [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:font-medium [&_code]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </div>
  );
}
