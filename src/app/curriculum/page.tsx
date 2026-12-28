import type { Metadata } from "next";

import { DocsLayout } from "@/components/layouts/DocsLayout";
import { Breadcrumb } from "@/components/docs/Breadcrumb";
import { RoadmapTimeline } from "@/components/roadmap";
import { primaryNavLinks, footerColumns } from "@/config/navigation";
import { roadmapSteps } from "@/config/roadmap";
import { buildPageMetadata } from "@/lib/seo/build-page-metadata";
import type { Heading } from "@/types/navigation";

export const metadata: Metadata = buildPageMetadata({
  title: "Roadmap Belajar Git & GitHub",
  description:
    "Peta belajar Git dan GitHub dalam 4 tahap: Fondasi, Harian & Cabang, Kolaborasi GitHub, hingga Lanjut & Otomasi.",
  path: "/curriculum",
});

const stageHeadings: Heading[] = Array.from(
  new Map(roadmapSteps.map((s) => [s.stage, s.stageLabel])).entries()
).map(([stage, label]) => ({
  id: `tahap-${stage}`,
  text: label,
  level: 2,
}));

export default function CurriculumPage() {
  return (
    <DocsLayout primaryNavLinks={primaryNavLinks} footerColumns={footerColumns} headings={stageHeadings}>
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Roadmap", href: "/curriculum" },
        ]}
      />

      <h1>Roadmap Belajar Git &amp; GitHub</h1>
      <p className="lead text-lg text-foreground-muted">
        Urutan belajar dari nol sampai siap berkolaborasi dan mengotomasi proyekmu. Ikuti Tahap 1
        dan 2 dulu agar fondasimu kuat, lalu lanjut ke Tahap 3 dan 4 sesuai kebutuhan.
      </p>

      <div className="not-prose mt-10">
        <RoadmapTimeline steps={roadmapSteps} />
      </div>
    </DocsLayout>
  );
}
