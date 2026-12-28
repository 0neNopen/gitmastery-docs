import { ArrowRight } from "lucide-react";

export interface WorkflowStep {
  label: string;
  description?: string;
}

export interface WorkflowDiagramProps {
  steps: WorkflowStep[];
}

export function WorkflowDiagram({ steps }: WorkflowDiagramProps) {
  return (
    <ol className="not-prose my-2 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
      {steps.map((step, index) => (
        <li
          key={`${step.label}-${index}`}
          className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-3"
        >
          <div className="flex min-w-[10.5rem] flex-col items-center gap-0.5 rounded-lg border border-border bg-surface-low px-4 py-3 text-center sm:min-w-[9.5rem]">
            <span className="text-sm font-semibold text-foreground">{step.label}</span>
            {step.description && (
              <span className="text-xs text-foreground-muted">{step.description}</span>
            )}
          </div>
          {index < steps.length - 1 && (
            <ArrowRight
              className="h-4 w-4 shrink-0 rotate-90 text-foreground-muted sm:rotate-0"
              aria-hidden
            />
          )}
        </li>
      ))}
    </ol>
  );
}
