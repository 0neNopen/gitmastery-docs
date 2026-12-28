"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/useTheme";

/**
 * Simple two-state theme toggle (Light <-> Dark).
 * On first visit before the reader picks a preference, ThemeProvider
 * follows the device's prefers-color-scheme automatically. Clicking
 * always flips cleanly between Light and Dark and remembers the choice.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const currentLabel = isDark ? "Gelap" : "Terang";
  const nextLabel = isDark ? "Terang" : "Gelap";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Tema saat ini: ${currentLabel}. Klik untuk beralih ke mode ${nextLabel}.`}
      title={`Ganti ke mode ${nextLabel}`}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-transparent text-foreground-muted transition-colors hover:border-border hover:bg-surface-high hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {isDark ? (
        <Moon className="h-4 w-4" aria-hidden />
      ) : (
        <Sun className="h-4 w-4" aria-hidden />
      )}
    </button>
  );
}
