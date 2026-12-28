import type { ReactNode } from "react";

export interface DiagramFigureProps {
  caption: string;
  children: ReactNode;
}

export function DiagramFigure({ caption, children }: DiagramFigureProps) {
  return (
    <figure className="not-prose my-2 rounded-lg border border-border bg-surface-dim p-4 sm:p-6">
      <div className="w-full overflow-x-auto">
        <div className="mx-auto flex w-fit min-w-full items-center justify-center">
          {children}
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs text-foreground-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
