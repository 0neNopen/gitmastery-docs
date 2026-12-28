import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CardTitle, CardDescription } from "@/components/ui/Card";
import type { LearningCategory } from "@/config/homepage";

export function CategoryCard({ title, description, href, icon: Icon }: LearningCategory) {
  return (
    <Link
      href={href}
      className="group flex h-full w-full flex-col justify-between rounded-lg border border-border bg-surface-low p-6 transition-colors duration-150 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <div>
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface-dim text-primary">
          <Icon className="h-5 w-5" aria-hidden />
        </div>

        <CardTitle className="mb-2 flex items-center justify-between gap-2 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
          <span>{title}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-foreground-muted transition-colors group-hover:text-primary"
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
