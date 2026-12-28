import type { ReactNode } from "react";
import { ClipboardCheck } from "lucide-react";

export interface ExerciseBlockProps {
  children: ReactNode;
  /** Optional eyebrow label. Leave unset when already nested under a section heading. */
  label?: string;
}

export function ExerciseBlock({ children, label }: ExerciseBlockProps) {
  return (
    <div className="not-prose rounded-lg border border-border bg-surface-low p-4 sm:p-5">
      {label && (
        <div className="mb-3 flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-primary" aria-hidden />
          <span className="label-eyebrow text-primary">{label}</span>
        </div>
      )}
      <div className="text-sm leading-relaxed text-foreground/90 sm:text-base [&_p+p]:mt-2.5 [&_p]:my-0 [&_ul]:mt-2.5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ol]:mt-2.5 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_code]:rounded [&_code]:border [&_code]:border-border [&_code]:bg-surface-high [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:font-medium [&_code]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2">
        {children}
      </div>
    </div>
  );
}
