"use client";

import { Check, Copy, Terminal } from "lucide-react";

import { cn } from "@/lib/utils/cn";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { getCopyableCode, highlightCode, inferCodeLanguage } from "./code-highlight";

export interface CodeBlockProps {
  code: string;
  label?: string;
  className?: string;
}

export function CodeBlock({ code, label, className }: CodeBlockProps) {
  const { copied, copy } = useCopyToClipboard();
  const language = inferCodeLanguage(label);
  const copyableCode = getCopyableCode(code, language);
  const isTerminalCommand = language === "bash";

  return (
    <div className={cn("not-prose overflow-hidden rounded-lg border border-code-border bg-code-surface", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-code-border bg-code-header px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          {isTerminalCommand && (
            <Terminal className="h-3.5 w-3.5 shrink-0 text-code-muted" aria-hidden />
          )}
          <span className="truncate font-mono text-xs text-code-muted">
            {label ?? "kode"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => copy(copyableCode)}
          className="flex shrink-0 items-center gap-1.5 rounded px-2 py-1 text-xs text-code-muted transition-colors hover:bg-code-border/50 hover:text-code-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={copied ? "Disalin ke clipboard" : "Salin ke clipboard"}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-accent-green" aria-hidden />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden />
          )}
          {copied ? "Disalin" : "Salin"}
        </button>
      </div>

      <pre className="m-0 overflow-x-auto bg-transparent p-4">
        <code className="block whitespace-pre font-mono text-sm leading-relaxed text-code-text">
          {highlightCode(code, language)}
        </code>
      </pre>
    </div>
  );
}
