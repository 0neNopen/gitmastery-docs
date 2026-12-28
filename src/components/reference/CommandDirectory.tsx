"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Search } from "lucide-react";

import { CopyCommandButton } from "@/components/docs/CopyCommandButton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { cn } from "@/lib/utils/cn";
import type {
  CommandCategoryMeta,
  CommandCategorySlug,
  CommandEntry,
  CommandTool,
} from "@/types/cheat-sheet";
import type { LessonLevel } from "@/types/lesson";

export interface CommandDirectoryProps {
  categories: CommandCategoryMeta[];
  commands: CommandEntry[];
}

const LEVEL_BADGE_CLASS: Record<LessonLevel, string> = {
  Pemula: "border-accent-green/30 bg-accent-green/[0.08] text-accent-green",
  Menengah: "border-accent-blue/30 bg-accent-blue/[0.08] text-accent-blue",
  Lanjut: "border-primary/30 bg-primary/[0.08] text-primary",
};

export function CommandDirectory({ categories, commands }: CommandDirectoryProps) {
  const [toolFilter, setToolFilter] = useState<"all" | CommandTool>("all");
  const [levelFilter, setLevelFilter] = useState<"all" | LessonLevel>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | CommandCategorySlug>("all");
  const [query, setQuery] = useState("");

  const availableCategories = useMemo(
    () =>
      toolFilter === "all"
        ? categories
        : categories.filter((category) => category.tool === toolFilter),
    [categories, toolFilter]
  );

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commands.filter((cmd) => {
      if (toolFilter !== "all" && cmd.tool !== toolFilter) return false;
      if (levelFilter !== "all" && cmd.level !== levelFilter) return false;
      if (categoryFilter !== "all" && cmd.category !== categoryFilter) return false;
      if (q) {
        const hay = `${cmd.command} ${cmd.description} ${(cmd.keywords ?? []).join(" ")}`.toLowerCase();
        return q.split(/\s+/).every((term) => hay.includes(term));
      }
      return true;
    });
  }, [commands, toolFilter, levelFilter, categoryFilter, query]);

  const groupedSections = useMemo(
    () =>
      availableCategories
        .map((category) => ({
          meta: category,
          rows: filteredCommands.filter((cmd) => cmd.category === category.slug),
        }))
        .filter((group) => group.rows.length > 0),
    [availableCategories, filteredCommands]
  );

  const hasActiveFilter =
    toolFilter !== "all" ||
    levelFilter !== "all" ||
    categoryFilter !== "all" ||
    query.trim().length > 0;

  function resetFilters() {
    setToolFilter("all");
    setLevelFilter("all");
    setCategoryFilter("all");
    setQuery("");
  }

  return (
    <div className="not-prose mt-8 min-w-0 max-w-full">
      {/* Filter Toolbar */}
      <div className="rounded-lg border border-border bg-surface-low p-4">
        <div className="relative w-full">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Saring perintah (contoh: rebase, stash, gh pr create)..."
            aria-label="Saring direktori perintah"
            className="h-10 w-full min-w-0 rounded-md border border-border bg-surface pl-9 pr-3 text-sm text-foreground placeholder:text-foreground-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>

        <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { value: "all", label: "Semua" },
                { value: "git", label: "Git" },
                { value: "gh", label: "GitHub CLI (gh)" },
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setToolFilter(option.value);
                  setCategoryFilter("all");
                }}
                aria-pressed={toolFilter === option.value}
                className={cn(
                  "h-8 rounded-md border px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  toolFilter === option.value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-foreground-muted hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <select
              id="cmd-level-filter"
              aria-label="Filter level"
              value={levelFilter}
              onChange={(event) => setLevelFilter(event.target.value as "all" | LessonLevel)}
              className="h-8 min-w-0 rounded-md border border-border bg-surface px-2.5 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="all">Semua Level</option>
              <option value="Pemula">Pemula</option>
              <option value="Menengah">Menengah</option>
              <option value="Lanjut">Lanjut</option>
            </select>

            <select
              id="cmd-category-filter"
              aria-label="Filter kategori"
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value as "all" | CommandCategorySlug)
              }
              className="h-8 w-full min-w-0 max-w-full rounded-md border border-border bg-surface px-2.5 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-auto sm:max-w-[260px]"
            >
              <option value="all">Semua Kategori</option>
              {availableCategories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-3 sm:ml-auto sm:justify-end">
            <span className="tabular-nums text-xs text-foreground-muted" aria-live="polite">
              {filteredCommands.length} dari {commands.length} perintah
            </span>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <RotateCcw className="h-3 w-3" aria-hidden />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {groupedSections.length === 0 && (
        <div className="mt-8 rounded-lg border border-border bg-surface-low p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            Tidak ada perintah yang cocok dengan filter kamu.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-primary hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            Tampilkan semua perintah
          </button>
        </div>
      )}

      {/* Command Sections */}
      {groupedSections.map(({ meta, rows }) => (
        <section
          key={meta.slug}
          id={meta.slug}
          aria-labelledby={`heading-${meta.slug}`}
          className="mt-10 min-w-0 scroll-mt-24"
        >
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <div className="min-w-0">
              <h2
                id={`heading-${meta.slug}`}
                className="text-xl font-bold tracking-tight text-foreground"
              >
                {meta.title}
              </h2>
              <p className="mt-1 text-sm text-foreground-muted">{meta.intro}</p>
            </div>
            <span className="tabular-nums shrink-0 rounded border border-border bg-surface-low px-2 py-0.5 text-[11px] font-medium text-foreground-muted">
              {rows.length} perintah
            </span>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Perintah &amp; Fungsi</TableHead>
                <TableHead className="hidden w-28 sm:table-cell">Level</TableHead>
                <TableHead className="w-20 text-right">
                  <span className="sr-only">Salin</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="min-w-0 align-top">
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="break-all font-mono text-xs font-semibold text-primary sm:break-normal sm:text-[13px]">
                        {row.command}
                      </code>
                      {row.risky && (
                        <span
                          className="inline-flex shrink-0 items-center gap-1 rounded border border-accent-red/30 bg-accent-red/[0.08] px-1.5 py-0.5 text-[10px] font-semibold text-accent-red"
                          title="Berpotensi menghapus perubahan atau menimpa riwayat"
                        >
                          <AlertTriangle className="h-3 w-3" aria-hidden />
                          Hati-hati
                        </span>
                      )}
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10px] font-medium sm:hidden",
                          LEVEL_BADGE_CLASS[row.level]
                        )}
                      >
                        {row.level}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                      {row.description}
                      {row.docHref && (
                        <>
                          {" "}
                          <Link
                            href={row.docHref}
                            className="inline-block whitespace-nowrap text-xs font-medium text-primary hover:underline"
                          >
                            Buka materi
                          </Link>
                        </>
                      )}
                    </p>
                  </TableCell>
                  <TableCell className="hidden align-top sm:table-cell">
                    <span
                      className={cn(
                        "inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium",
                        LEVEL_BADGE_CLASS[row.level]
                      )}
                    >
                      {row.level}
                    </span>
                  </TableCell>
                  <TableCell className="align-top text-right">
                    <CopyCommandButton command={row.command} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      ))}
    </div>
  );
}
