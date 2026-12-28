"use client";

import { useId, useState } from "react";
import { Check, Copy, Terminal as TerminalIcon, GitBranch, GitCommitHorizontal } from "lucide-react";

import { highlightCode } from "@/components/docs/code-highlight";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { cn } from "@/lib/utils/cn";

interface TerminalSnippet {
  id: string;
  tabLabel: string;
  icon: typeof TerminalIcon;
  branch: string;
  summaryText: string;
  commands: {
    command: string;
    output?: string[];
  }[];
}

const TERMINAL_SNIPPETS: TerminalSnippet[] = [
  {
    id: "init",
    tabLabel: "Alur Dasar",
    icon: TerminalIcon,
    branch: "main",
    summaryText: "1 commit tersimpan",
    commands: [
      {
        command: "git init",
        output: ["Initialized empty Git repository in /home/developer/proyek/.git/"],
      },
      {
        command: "git add .",
      },
      {
        command: 'git commit -m "feat: struktur awal proyek"',
        output: [
          "[main (root-commit) 8b4c29a] feat: struktur awal proyek",
          " 3 files changed, 62 insertions(+)",
        ],
      },
    ],
  },
  {
    id: "branch",
    tabLabel: "Branching",
    icon: GitBranch,
    branch: "feat/halaman-utama",
    summaryText: "berpindah branch",
    commands: [
      {
        command: "git switch -c feat/halaman-utama",
        output: ["Switched to a new branch 'feat/halaman-utama'"],
      },
      {
        command: "git status -s",
        output: [
          " M src/components/HeroSection.tsx",
          " A src/components/CategoryCard.tsx",
          "?? src/styles/tokens.css",
        ],
      },
    ],
  },
  {
    id: "sync",
    tabLabel: "Push Remote",
    icon: GitCommitHorizontal,
    branch: "main",
    summaryText: "tersinkron ke remote",
    commands: [
      {
        command: "git remote add origin https://github.com/kamu/proyek-pertama.git",
      },
      {
        command: "git push -u origin main",
        output: [
          "To https://github.com/kamu/proyek-pertama.git",
          " * [new branch]      main -> main",
          "branch 'main' set up to track 'origin/main'.",
        ],
      },
    ],
  },
];

function renderOutputLine(line: string) {
  if (
    line.startsWith("[main") ||
    line.startsWith("Switched to") ||
    line.startsWith("branch 'main' set up")
  ) {
    return <span className="text-accent-green">{line}</span>;
  }

  if (line.startsWith(" M ")) {
    return (
      <>
        <span className="font-semibold text-accent-yellow"> M </span>
        <span className="text-code-text/85">{line.slice(3)}</span>
      </>
    );
  }

  if (line.startsWith(" A ")) {
    return (
      <>
        <span className="font-semibold text-accent-green"> A </span>
        <span className="text-code-text/85">{line.slice(3)}</span>
      </>
    );
  }

  if (line.startsWith("?? ")) {
    return (
      <>
        <span className="font-semibold text-accent-red">?? </span>
        <span className="text-code-text/85">{line.slice(3)}</span>
      </>
    );
  }

  if (line.startsWith(" * [new branch]") || line.startsWith("To https://")) {
    return <span className="text-accent-blue">{line}</span>;
  }

  return <span>{line}</span>;
}

export function HeroTerminal() {
  const [activeTabId, setActiveTabId] = useState<string>("init");
  const { copied, copy, reset } = useCopyToClipboard();
  const tabBaseId = useId();

  const activeSnippet: TerminalSnippet =
    TERMINAL_SNIPPETS.find((s) => s.id === activeTabId) ?? TERMINAL_SNIPPETS[0]!;

  const fullRawCommands = activeSnippet.commands.map((c) => c.command).join("\n");

  function selectTab(id: string) {
    setActiveTabId(id);
    reset();
  }

  return (
    <div className="relative mx-auto mt-10 w-full max-w-3xl text-left">
      {/* Subtle restrained halo behind the focal terminal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl opacity-80 dark:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 68% 58% at 50% 50%, hsl(var(--primary) / 0.14), hsl(var(--accent-blue) / 0.08) 52%, transparent 80%)",
        }}
      />

      <div className="overflow-hidden rounded-xl border border-code-border bg-code-surface shadow-[0_18px_45px_-22px_rgba(15,23,42,0.18)] dark:shadow-[0_24px_56px_-20px_rgba(0,0,0,0.75)]">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-code-border bg-code-header px-3 py-2">
          <div
            role="tablist"
            aria-label="Contoh alur kerja Git"
            className="flex flex-wrap items-center gap-1"
          >
            {TERMINAL_SNIPPETS.map((snippet) => {
              const Icon = snippet.icon;
              const isSelected = snippet.id === activeTabId;
              return (
                <button
                  key={snippet.id}
                  id={`${tabBaseId}-tab-${snippet.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`${tabBaseId}-panel`}
                  onClick={() => selectTab(snippet.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isSelected
                      ? "border-code-border bg-code-surface text-primary shadow-sm shadow-black/5 dark:shadow-none"
                      : "border-transparent text-code-muted hover:bg-code-border/35 hover:text-code-text"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{snippet.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => copy(fullRawCommands)}
            aria-label={copied ? "Perintah berhasil disalin" : "Salin perintah terminal"}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-code-muted transition-colors hover:bg-code-border/50 hover:text-code-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-accent-green" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? "Disalin" : "Salin"}</span>
          </button>
        </div>

        {/* Terminal Body */}
        <div
          id={`${tabBaseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-tab-${activeSnippet.id}`}
          className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-code-text sm:p-5"
        >
          <div className="space-y-3.5">
            {activeSnippet.commands.map((item) => (
              <div key={item.command} className="space-y-1.5">
                <div className="flex items-start gap-2 whitespace-nowrap">
                  <span className="select-none font-semibold text-primary" aria-hidden="true">
                    $
                  </span>
                  <div className="min-w-0 font-medium text-code-text">
                    {highlightCode(item.command, "bash")}
                  </div>
                </div>
                {item.output && (
                  <div className="space-y-0.5 border-l-2 border-primary/25 pl-3.5 text-xs text-code-muted sm:text-[13px]">
                    {item.output.map((line) => (
                      <div key={line} className="whitespace-pre leading-snug">
                        {renderOutputLine(line)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Minimal Footer Status */}
        <div className="flex items-center justify-between border-t border-code-border bg-code-header/60 px-4 py-1.5 font-mono text-[11px] text-code-muted">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="h-3 w-3 text-primary" aria-hidden="true" />
            <span className="text-code-text/90">{activeSnippet.branch}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-green" aria-hidden="true" />
            <span>{activeSnippet.summaryText}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
