import type { GlossaryEntry } from "@/types/glossary";

export const glossaryEntries: GlossaryEntry[] = [
  {
    slug: "repository",
    term: "Repository (Repo)",
    description:
      "Folder proyek yang dilacak oleh Git, berisi semua file dan riwayat perubahan lengkap sejak pertama kali dibuat.",
    relatedLesson: {
      label: "Pelajari git init",
      href: "/docs/git/init",
    },
  },
  {
    slug: "staging-area",
    term: "Staging Area (Index)",
    description:
      "Ruang persiapan tempat kamu memilih file atau baris perubahan mana saja yang akan dimasukkan ke commit berikutnya.",
    relatedLesson: {
      label: "Pelajari git add",
      href: "/docs/git/add",
    },
  },
  {
    slug: "commit",
    term: "Commit",
    description:
      "Snapshot dari keadaan proyek pada satu titik waktu. Setiap commit menyimpan perubahan yang kamu buat beserta pesan penjelasannya.",
    relatedLesson: {
      label: "Pelajari git commit",
      href: "/docs/git/commit",
    },
  },
  {
    slug: "gitignore",
    term: ".gitignore",
    description:
      "File konfigurasi di folder akar proyek yang berisi daftar pola file sensitif atau folder build agar tidak ikut dilacak Git.",
    relatedLesson: {
      label: "Pelajari .gitignore",
      href: "/docs/git/gitignore",
    },
  },
  {
    slug: "branch",
    term: "Branch",
    description:
      "Jalur pengembangan terpisah di dalam repository yang sama. Branch memungkinkan kamu bekerja pada fitur baru tanpa mengganggu kode utama di branch main.",
    relatedLesson: {
      label: "Pelajari git branch",
      href: "/docs/git/branch",
    },
  },
  {
    slug: "merge",
    term: "Merge",
    description:
      "Proses menggabungkan perubahan dari satu branch ke branch lain. Git otomatis menggabungkan perubahan yang tidak bentrok, dan meminta bantuan manual jika ada konflik.",
    relatedLesson: {
      label: "Pelajari git merge",
      href: "/docs/git/merge",
    },
  },
  {
    slug: "stash",
    term: "Stash",
    description:
      "Penyimpanan sementara untuk perubahan yang belum siap di-commit agar kamu bisa pindah branch dengan kondisi working directory bersih.",
    relatedLesson: {
      label: "Pelajari git stash",
      href: "/docs/git/stash",
    },
  },
  {
    slug: "fork",
    term: "Fork",
    description:
      "Salinan penuh repository milik orang lain ke akun GitHub kamu sendiri untuk berkontribusi lewat Pull Request tanpa izin tulis ke repo asli.",
    relatedLesson: {
      label: "Pelajari Fork & Sync",
      href: "/docs/github/fork-sync",
    },
  },
  {
    slug: "head",
    term: "HEAD",
    description:
      "Penunjuk (pointer) yang menandakan commit atau branch mana yang sedang aktif kamu tempati saat ini.",
    relatedLesson: {
      label: "Pelajari Detached HEAD",
      href: "/troubleshooting/detached-head",
    },
  },
  {
    slug: "remote",
    term: "Remote",
    description:
      "Salinan repository yang tersimpan di server lain seperti GitHub. Umumnya diberi alias origin untuk repo utama dan upstream untuk repo sumber fork.",
    relatedLesson: {
      label: "Pelajari git remote",
      href: "/docs/git/remote",
    },
  },
  {
    slug: "ssh-key",
    term: "SSH Key",
    description:
      "Pasangan kunci kriptografi (publik dan privat) untuk autentikasi aman ke GitHub saat push dan pull tanpa mengetik password.",
    relatedLesson: {
      label: "Pelajari Autentikasi SSH & PAT",
      href: "/docs/github/authentication",
    },
  },
  {
    slug: "pull-request",
    term: "Pull Request (PR)",
    description:
      "Usulan untuk menggabungkan perubahan dari satu branch atau fork ke branch lain, lengkap dengan ruang diskusi dan code review.",
    relatedLesson: {
      label: "Pelajari Pull Request",
      href: "/docs/github/pull-request",
    },
  },
  {
    slug: "tag",
    term: "Tag & Release",
    description:
      "Penanda permanen pada satu commit tertentu (biasanya berformat SemVer seperti v1.0.0) untuk menandai versi rilis resmi proyek.",
    relatedLesson: {
      label: "Pelajari Tag & Releases",
      href: "/docs/github/tag-releases",
    },
  },
  {
    slug: "rebase",
    term: "Rebase",
    description:
      "Teknik memindahkan pangkal branch dengan memutar ulang commit lokal di atas ujung terbaru branch target agar riwayat menjadi lurus.",
    relatedLesson: {
      label: "Pelajari git rebase",
      href: "/docs/git/rebase",
    },
  },
  {
    slug: "reflog",
    term: "Reflog",
    description:
      "Catatan lokal pergerakan HEAD di komputer kamu yang dipakai untuk menemukan dan menyelamatkan commit yang sempat hilang.",
    relatedLesson: {
      label: "Pelajari git reflog",
      href: "/docs/git/reflog",
    },
  },
  {
    slug: "worktree",
    term: "Worktree",
    description:
      "Fitur Git untuk membuka beberapa branch sekaligus pada folder berbeda sambil berbagi satu database riwayat .git yang sama.",
    relatedLesson: {
      label: "Pelajari git worktree",
      href: "/docs/git/worktree",
    },
  },
  {
    slug: "github-cli",
    term: "GitHub CLI (gh)",
    description:
      "Alat command line resmi dari GitHub untuk mengelola repo, Issue, Pull Request, Actions, dan Release langsung dari terminal.",
    relatedLesson: {
      label: "Pelajari GitHub CLI (gh)",
      href: "/docs/github/github-cli",
    },
  },
  {
    slug: "ci-cd",
    term: "CI/CD (GitHub Actions)",
    description:
      "Otomatisasi proses build, lint, pengujian, dan rilis setiap kali ada perubahan kode yang dikirim ke GitHub.",
    relatedLesson: {
      label: "Pelajari GitHub Actions",
      href: "/docs/github/github-actions",
    },
  },
];
