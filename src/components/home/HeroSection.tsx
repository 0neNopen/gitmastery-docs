import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { cn } from "@/lib/utils/cn";
import { GridBackground } from "./GridBackground";
import { HeroTerminal } from "./HeroTerminal";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-border pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pt-24"
    >
      <GridBackground />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1
          id="hero-heading"
          className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Kuasai kontrol versi dengan rapi.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
          Dokumentasi Git dan GitHub berbahasa Indonesia yang disusun bertahap dari fondasi lokal
          hingga kolaborasi tim dan otomasi, lengkap dengan direktori perintah Git dan GitHub CLI.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/docs/git/introduction"
            className={cn(
              "inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors sm:w-auto sm:text-base",
              "hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            )}
          >
            <span>Mulai Belajar</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/curriculum"
            className={cn(
              "inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface-low px-6 py-3 text-sm font-semibold text-foreground transition-colors sm:w-auto sm:text-base",
              "hover:border-foreground/30 hover:bg-surface-high/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            )}
          >
            <Compass className="h-4 w-4 text-foreground-muted" aria-hidden="true" />
            <span>Lihat Roadmap</span>
          </Link>
        </div>

        <HeroTerminal />
      </div>
    </section>
  );
}
