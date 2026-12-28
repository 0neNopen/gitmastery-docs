import type { LessonStage } from "@/types/lesson";
import type { RoadmapStep } from "@/types/roadmap";
import { RoadmapStepCard } from "./RoadmapStepCard";

export interface RoadmapTimelineProps {
  steps: RoadmapStep[];
}

export function RoadmapTimeline({ steps }: RoadmapTimelineProps) {
  const stages = Array.from(new Set(steps.map((step) => step.stage))).sort((a, b) => a - b) as LessonStage[];
  let runningIndex = 0;

  return (
    <div className="space-y-12">
      {stages.map((stage) => {
        const stageSteps = steps.filter((step) => step.stage === stage);
        const stageLabel = stageSteps[0]?.stageLabel ?? `Tahap ${stage}`;

        return (
          <section key={stage} id={`tahap-${stage}`} aria-labelledby={`heading-tahap-${stage}`} className="scroll-mt-24">
            <h2
              id={`heading-tahap-${stage}`}
              className="mb-5 border-b border-border pb-2 text-xl font-bold tracking-tight text-foreground"
            >
              {stageLabel}
            </h2>

            <ol className="relative before:pointer-events-none before:absolute before:left-[1.125rem] before:top-5 before:h-[calc(100%-2.5rem)] before:w-px before:bg-border sm:before:left-5">
              {stageSteps.map((step) => {
                runningIndex += 1;
                return (
                  <li key={step.id} id={step.id} className="mb-4 scroll-mt-24 last:mb-0">
                    <RoadmapStepCard step={step} index={runningIndex} />
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
