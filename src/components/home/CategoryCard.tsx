import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CardTitle, CardDescription } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import type { LearningCategory } from "@/config/homepage";

const accentStyles: Record<
  LearningCategory["accent"],
  {
    cardHover: string;
    wash: string;
    iconWrap: string;
    titleHover: string;
    arrowHover: string;
  }
> = {
  primary: {
    cardHover: "hover:border-primary/45",
    wash: "bg-[radial-gradient(ellipse_at_top_left,hsl(var(--primary)/0.08),transparent_65%)]",
    iconWrap:
      "border-primary/20 bg-primary/10 text-primary group-hover:bg-primary/15",
    titleHover: "group-hover:text-primary",
    arrowHover: "group-hover:text-primary",
  },
  blue: {
    cardHover: "hover:border-accent-blue/45",
    wash: "bg-[radial-gradient(ellipse_at_top_left,hsl(var(--accent-blue)/0.09),transparent_65%)]",
    iconWrap:
      "border-accent-blue/20 bg-accent-blue/10 text-accent-blue group-hover:bg-accent-blue/15",
    titleHover: "group-hover:text-accent-blue",
    arrowHover: "group-hover:text-accent-blue",
  },
};

export function CategoryCard({
  title,
  description,
  href,
  icon: Icon,
  accent,
}: LearningCategory) {
  const style = accentStyles[accent];

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface-low p-6 shadow-sm shadow-black/[0.03] transition-[border-color,transform] duration-150 hover:-translate-y-0.5 dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        style.cardHover
      )}
    >
      {/* Pure-CSS subtle accent wash visible on hover */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100",
          style.wash
        )}
      />

      <div className="relative">
        <div
          className={cn(
            "mb-4 flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150",
            style.iconWrap
          )}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </div>

        <CardTitle
          className={cn(
            "mb-2 flex items-center justify-between gap-2 text-base font-semibold text-foreground transition-colors duration-150",
            style.titleHover
          )}
        >
          <span>{title}</span>
          <ArrowRight
            className={cn(
              "h-4 w-4 shrink-0 text-foreground-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5",
              style.arrowHover
            )}
            aria-hidden
          />
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed text-foreground-muted">
          {description}
        </CardDescription>
      </div>
    </Link>
  );
}
