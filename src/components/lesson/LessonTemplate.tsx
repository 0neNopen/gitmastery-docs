import { DocsLayout } from "@/components/layouts/DocsLayout";
import { Breadcrumb } from "@/components/docs/Breadcrumb";
import { Callout } from "@/components/docs/Callout";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { LearningObjectives } from "./LearningObjectives";
import { DiagramFigure } from "./DiagramFigure";
import { ExerciseBlock } from "./ExerciseBlock";
import { PageNavigation } from "./PageNavigation";
import { primaryNavLinks, footerColumns } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";
import type { LessonContent, LessonLevel, LessonStage } from "@/types/lesson";
import type { AdjacentPage, Heading } from "@/types/navigation";

export interface LessonTemplateProps {
  lesson: LessonContent;
  href: string;
  categoryLabel: string;
  categoryHref: string;
  previous?: AdjacentPage;
  next?: AdjacentPage;
}

const SECTION_TITLES = {
  objectives: "Tujuan Pembelajaran",
  explanation: "Penjelasan Konsep",
  diagram: "Alur Visual",
  "code-example": "Contoh Perintah",
  output: "Hasil Eksekusi",
  tips: "Tips Praktis",
  "common-mistakes": "Kesalahan Umum & Peringatan",
  summary: "Rangkuman Inti",
  exercise: "Tantangan Latihan",
} as const;

type SectionId = keyof typeof SECTION_TITLES;

const LEVEL_BADGE_CLASS: Record<LessonLevel, string> = {
  Pemula: "border-accent-green/30 bg-accent-green/[0.08] text-accent-green",
  Menengah: "border-accent-blue/30 bg-accent-blue/[0.08] text-accent-blue",
  Lanjut: "border-primary/30 bg-primary/[0.08] text-primary",
};

const STAGE_LABELS: Record<LessonStage, string> = {
  1: "Tahap 1: Fondasi",
  2: "Tahap 2: Harian & Cabang",
  3: "Tahap 3: Kolaborasi GitHub",
  4: "Tahap 4: Lanjut & Otomasi",
};

function buildHeadings(lesson: LessonContent): Heading[] {
  const sections: SectionId[] = [
    "objectives",
    "explanation",
    ...(lesson.diagram ? (["diagram"] as const) : []),
    "code-example",
    ...(lesson.output ? (["output"] as const) : []),
    ...(lesson.tips ? (["tips"] as const) : []),
    ...(lesson.commonMistakes ? (["common-mistakes"] as const) : []),
    "summary",
    "exercise",
  ];

  return sections.map((id) => ({ id, text: SECTION_TITLES[id], level: 2 }));
}

export function LessonTemplate({
  lesson,
  href,
  categoryLabel,
  categoryHref,
  previous,
  next,
}: LessonTemplateProps) {
  const headings = buildHeadings(lesson);

  return (
    <DocsLayout primaryNavLinks={primaryNavLinks} footerColumns={footerColumns} headings={headings}>
      <Breadcrumb
        items={[
          { label: "Dokumentasi", href: "/docs/git/introduction" },
          { label: categoryLabel, href: categoryHref },
          { label: lesson.title, href },
        ]}
      />

      {(lesson.level || lesson.stage) && (
        <div className="not-prose mb-3 flex flex-wrap items-center gap-2">
          {lesson.level && (
            <span
              className={cn(
                "inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium",
                LEVEL_BADGE_CLASS[lesson.level]
              )}
            >
              {lesson.level}
            </span>
          )}
          {lesson.stage && (
            <span className="inline-flex items-center rounded border border-border bg-surface-low px-2 py-0.5 text-xs font-medium text-foreground-muted">
              {STAGE_LABELS[lesson.stage]}
            </span>
          )}
        </div>
      )}

      <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {lesson.title}
      </h1>
      <p className="lead mb-8 mt-2 text-lg leading-relaxed text-foreground-muted">
        {lesson.description}
      </p>

      <section aria-labelledby="objectives" className="mb-10">
        <h2 id="objectives" className="mb-4 text-xl font-bold tracking-tight text-foreground">
          Tujuan Pembelajaran
        </h2>
        <LearningObjectives items={lesson.objectives} />
      </section>

      <section aria-labelledby="explanation" className="mb-10">
        <h2 id="explanation" className="mb-4 text-xl font-bold tracking-tight text-foreground">
          Penjelasan Konsep
        </h2>
        <div className="text-base leading-relaxed text-foreground/90">{lesson.explanation}</div>
      </section>

      {lesson.diagram && (
        <section aria-labelledby="diagram" className="mb-10">
          <h2 id="diagram" className="mb-4 text-xl font-bold tracking-tight text-foreground">
            Alur Visual
          </h2>
          <DiagramFigure caption={lesson.diagram.caption}>{lesson.diagram.content}</DiagramFigure>
        </section>
      )}

      <section aria-labelledby="code-example" className="mb-10">
        <h2 id="code-example" className="mb-4 text-xl font-bold tracking-tight text-foreground">
          Contoh Perintah
        </h2>
        <CodeBlock label={lesson.codeExample.label ?? "bash"} code={lesson.codeExample.code} />
      </section>

      {lesson.output && (
        <section aria-labelledby="output" className="mb-10">
          <h2 id="output" className="mb-4 text-xl font-bold tracking-tight text-foreground">
            Hasil Eksekusi
          </h2>
          <CodeBlock label={lesson.output.label ?? "output"} code={lesson.output.code} />
        </section>
      )}

      {lesson.tips && (
        <section aria-labelledby="tips" className="mb-8">
          <h2 id="tips" className="mb-4 text-xl font-bold tracking-tight text-foreground">
            Tips Praktis
          </h2>
          <Callout variant="tip">{lesson.tips}</Callout>
        </section>
      )}

      {lesson.commonMistakes && (
        <section aria-labelledby="common-mistakes" className="mb-10">
          <h2 id="common-mistakes" className="mb-4 text-xl font-bold tracking-tight text-foreground">
            Kesalahan Umum &amp; Peringatan
          </h2>
          <Callout variant="warning">{lesson.commonMistakes}</Callout>
        </section>
      )}

      <section aria-labelledby="summary" className="mb-10">
        <h2 id="summary" className="mb-4 text-xl font-bold tracking-tight text-foreground">
          Rangkuman Inti
        </h2>
        <div className="text-base leading-relaxed text-foreground/90">{lesson.summary}</div>
      </section>

      <section aria-labelledby="exercise" className="mb-12">
        <h2 id="exercise" className="mb-4 text-xl font-bold tracking-tight text-foreground">
          Tantangan Latihan
        </h2>
        <ExerciseBlock>{lesson.exercise}</ExerciseBlock>
      </section>

      <PageNavigation previous={previous} next={next} />
    </DocsLayout>
  );
}
