import type { LucideIcon } from "lucide-react";
import { Terminal, CloudCog, History, RefreshCw, GitMerge, BookOpen } from "lucide-react";

export interface LearningCategory {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export const learningCategories: LearningCategory[] = [
  {
    title: "Fondasi Git",
    description:
      "Pahami version control, konfigurasi identitas, staging area, commit, dan .gitignore dari nol di komputermu.",
    href: "/docs/git/introduction",
    icon: Terminal,
  },
  {
    title: "Harian & Branch",
    description:
      "Gunakan log, diff, restore, stash, branch, serta penggabungan kode dengan aman termasuk penanganan konflik.",
    href: "/docs/git/merge",
    icon: GitMerge,
  },
  {
    title: "Sinkronisasi Remote",
    description:
      "Hubungkan repositori lokal ke server remote, pahami beda fetch dan pull, lalu siapkan autentikasi SSH atau PAT.",
    href: "/docs/git/remote",
    icon: RefreshCw,
  },
  {
    title: "Kolaborasi GitHub",
    description:
      "Pelajari fork & sync, issues, pull request, code review, branch protection, release, Pages, dan GitHub CLI (gh).",
    href: "/docs/github/introduction",
    icon: CloudCog,
  },
  {
    title: "Pemulihan & Lanjut",
    description:
      "Kuasai rebase, cherry-pick, reset vs revert, reflog, blame/bisect, hooks, worktree, dan GitHub Actions.",
    href: "/docs/git/rebase",
    icon: History,
  },
  {
    title: "Tutorial & Direktori",
    description:
      "Praktikkan alur lengkap dari nol lewat tutorial Project Pertamaku atau cari perintah di Direktori Git & gh.",
    href: "/tutorials/project-pertamaku",
    icon: BookOpen,
  },
];
