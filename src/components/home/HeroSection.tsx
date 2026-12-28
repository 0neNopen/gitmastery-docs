import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { cn } from "@/lib/utils/cn";
import { GridBackground } from "./GridBackground";
import { HeroTerminal } from "./HeroTerminal";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-border/80 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20"
    >
      <GridBackground />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1
          id="hero-heading"
          className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Kuasai kontrol versi dengan{" "}
          <span className="bg-gradient-to-r from-primary to-[#c84d16] bg-clip-text text-transparent dark:from-primary dark:to-[#f59f4d]">
            rapi.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
          Dokumentasi Git dan GitHub berbahasa Indonesia yang disusun bertahap dari fondasi lokal
          hingga kolaborasi tim dan otomasi, lengkap dengan direktori perintah Git dan GitHub CLI.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/docs/git/introduction"
            className={cn(
              "group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-[background-color,box-shadow,transform] duration-150 sm:w-auto sm:text-base",
              "hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            )}
          >
            <span>Mulai Belajar</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/curriculum"
            className={cn(
              "group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface-low/90 px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-150 sm:w-auto sm:text-base",
              "hover:border-accent-blue/50 hover:bg-surface-high/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            )}
          >
            <Compass
              className="h-4 w-4 text-accent-blue transition-transform duration-150 group-hover:rotate-12"
              aria-hidden="true"
            />
            <span>Lihat Roadmap</span>
          </Link>
        </div>

        <HeroTerminal />
      </div>
    </section>
  );
}
