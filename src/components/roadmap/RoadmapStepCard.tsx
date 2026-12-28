import Link from "next/link";

import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import type { LessonLevel } from "@/types/lesson";
import type { RoadmapStep } from "@/types/roadmap";

export interface RoadmapStepCardProps {
  step: RoadmapStep;
  index: number;
}

const LEVEL_BADGE_CLASS: Record<LessonLevel, string> = {
  Pemula: "border-accent-green/30 bg-accent-green/[0.08] text-accent-green",
  Menengah: "border-accent-blue/30 bg-accent-blue/[0.08] text-accent-blue",
  Lanjut: "border-primary/30 bg-primary/[0.08] text-primary",
};

export function RoadmapStepCard({ step, index }: RoadmapStepCardProps) {
  return (
    <div className="relative flex gap-4 sm:gap-5">
      <div
        className="tabular-nums flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-low font-mono text-xs font-semibold text-foreground sm:h-10 sm:w-10 sm:text-sm"
        aria-hidden
      >
        {index}
      </div>

      <Card asChild className="group flex-1 hover:border-primary/45">
        <Link href={step.href}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle as="h3" className="transition-colors group-hover:text-primary">
              {step.title}
            </CardTitle>
            <span
              className={cn(
                "inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium",
                LEVEL_BADGE_CLASS[step.level]
              )}
            >
              {step.level}
            </span>
          </div>
          <CardDescription className="mt-1.5">{step.description}</CardDescription>
        </Link>
      </Card>
    </div>
  );
}
