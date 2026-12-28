import type { Metadata } from "next";

import { DocsLayout } from "@/components/layouts/DocsLayout";
import { Breadcrumb } from "@/components/docs/Breadcrumb";
import { CommandDirectory } from "@/components/reference/CommandDirectory";
import { primaryNavLinks, footerColumns } from "@/config/navigation";
import { buildPageMetadata } from "@/lib/seo/build-page-metadata";
import { commandCatalog, commandCategories } from "@/content/reference/commands-catalog";

export const metadata: Metadata = buildPageMetadata({
  title: "Direktori Perintah Git & GitHub CLI (gh)",
  description:
    "Katalog lengkap perintah Git dan GitHub CLI (gh) lengkap dengan filter alat, level, kategori, peringatan risiko, dan tombol salin.",
  path: "/reference/cheat-sheet",
});

export default function CheatSheetPage() {
  const headings = commandCategories.map((category) => ({
    id: category.slug,
    text: category.title,
    level: 2 as const,
  }));

  const gitCount = commandCatalog.filter((c) => c.tool === "git").length;
  const ghCount = commandCatalog.filter((c) => c.tool === "gh").length;

  return (
    <DocsLayout
      primaryNavLinks={primaryNavLinks}
      footerColumns={footerColumns}
      headings={headings}
      wideContent
    >
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Referensi", href: "/reference" },
          { label: "Direktori Perintah", href: "/reference/cheat-sheet" },
        ]}
      />

      <h1>Direktori Perintah Git &amp; GitHub CLI</h1>
      <p className="lead text-lg text-foreground-muted">
        Katalog terpadu berisi <strong className="tabular-nums">{gitCount} perintah Git</strong> dan{" "}
        <strong className="tabular-nums">{ghCount} perintah gh</strong>. Gunakan filter di bawah
        untuk menyaring berdasarkan alat, level belajar, atau kategori, lalu salin perintah dalam
        satu klik.
      </p>

      <CommandDirectory categories={commandCategories} commands={commandCatalog} />
    </DocsLayout>
  );
}
