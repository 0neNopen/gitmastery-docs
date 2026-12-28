import { CheckCircle2 } from "lucide-react";

export interface LearningObjectivesProps {
  items: string[];
}

export function LearningObjectives({ items }: LearningObjectivesProps) {
  return (
    <ul className="not-prose space-y-2.5 rounded-lg border border-border bg-surface-low p-4 sm:p-5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90 sm:text-base [&_code]:rounded [&_code]:border [&_code]:border-border [&_code]:bg-surface-high [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:font-medium [&_code]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground"
        >
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
