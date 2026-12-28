import { Fragment } from "react";
import { ArrowDown } from "lucide-react";

export interface VerticalFlowDiagramProps {
  steps: string[];
}

export function VerticalFlowDiagram({ steps }: VerticalFlowDiagramProps) {
  return (
    <div className="not-prose my-2 flex flex-col items-center gap-2 text-sm">
      {steps.map((step, index) => (
        <Fragment key={`${step}-${index}`}>
          <div className="min-w-[12rem] rounded-lg border border-border bg-surface-low px-5 py-2.5 text-center font-semibold text-foreground">
            {step}
          </div>
          {index < steps.length - 1 && (
            <ArrowDown className="h-4 w-4 text-foreground-muted" aria-hidden />
          )}
        </Fragment>
      ))}
    </div>
  );
}
