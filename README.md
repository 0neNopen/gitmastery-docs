# GitMastery

> **Dokumentasi Modern & Panduan Langkah-demi-Langkah Git & GitHub Berbahasa Indonesia.**
> Disusun bertahap dari fondasi lokal di laptop hingga kolaborasi tim, GitHub CLI (`gh`), dan otomasi CI/CD, lengkap dengan direktori perintah terpadu.

Demo produksi: [gitmastery-docs.vercel.app](https://gitmastery-docs.vercel.app)

---

## Panduan Cepat: Memulai Belajar untuk Pemula

Kalau kamu **baru pertama kali belajar** dan belum memasang Git atau punya akun GitHub, ikuti 5 langkah berikut untuk langsung praktik:

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│ 1. Buka Website │ ──► │ 2. Buat Akun    │ ──► │ 3. Pasang Git   │ ──► │ 4. Set Identitas│
│    GitMastery   │     │    GitHub       │     │    di Laptop    │     │    di Terminal  │
└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘
                                                                                 │
                                                                                 ▼
                                                                        ┌─────────────────┐
                                                                        │ 5. Mulai Modul  │
                                                                        │    & Praktik!   │
                                                                        └─────────────────┘
```

### 1. Buka Website GitMastery
Kamu bisa langsung membaca seluruh materi, roadmap, glosarium, dan direktori perintah lewat browser di laptop maupun HP di [gitmastery-docs.vercel.app](https://gitmastery-docs.vercel.app).

### 2. Buat Akun GitHub Gratis
GitHub menyimpan repositori kode kamu secara online di cloud.
1. Buka [github.com](https://github.com) lalu klik **Sign Up**.
2. Isi email aktif, buat password kuat, dan pilih username.
3. Selesaikan verifikasi akun dari email kamu.

### 3. Pasang Git di Komputer
- **Windows:** unduh installer dari [git-scm.com/download/win](https://git-scm.com/download/win), jalankan installer `.exe` dengan opsi bawaan, lalu buka **Git Bash** atau terminal.
- **macOS:** jalankan `xcode-select --install` atau `brew install git` di Terminal.
- **Linux (Ubuntu/Debian):** jalankan `sudo apt update && sudo apt install git -y`.
- **Cek instalasi:** jalankan `git --version` dan pastikan muncul nomor versi Git.

### 4. Konfigurasi Identitas Git
Daftarkan nama, email (sesuai akun GitHub), dan nama branch bawaan sebelum membuat commit pertama:
```bash
git config --global user.name "Nama Kamu"
git config --global user.email "email-kamu@example.com"
git config --global init.defaultBranch main
git config --list
```

### 5. Ikuti Jalur Belajar Bertahap
1. Buka **[Roadmap](/curriculum)** untuk melihat peta jalan 4 tahap (19 langkah).
2. Mulai dari fondasi: `introduction` → `installation` → `configuration` → `init` → `add` → `status` → `commit` → `.gitignore`.
3. Lanjutkan ke harian & cabang: `log`, `diff`, `restore`, `stash`, `branch`, `merge`, `remote`, `fetch`, dan autentikasi SSH/PAT.
4. Praktikkan alur lengkap di **[Tutorial: Project Pertamaku](/tutorials/project-pertamaku)** (sudah mencakup langkah cek dan atur identitas Git sebelum `git init`).

---

## Fitur & Cakupan Materi

- **24 Modul Git** (dikelompokkan menjadi 3 tahap di sidebar):
  - **Git — Fondasi:** `introduction`, `version-control`, `installation`, `configuration`, `init`, `add`, `status`, `commit`, `gitignore`.
  - **Git — Harian & Cabang:** `log`, `diff`, `restore`, `stash`, `branch`, `merge` (fast-forward, three-way, dan konflik), `remote`, `fetch`.
  - **Git — Lanjut:** `rebase`, `cherry-pick`, `reset-vs-revert`, `reflog`, `blame-bisect`, `hooks`, `worktree`.
- **17 Modul GitHub** (3 tahap di sidebar):
  - **GitHub — Dasar & Sinkron:** `introduction`, `account`, `authentication` (SSH & PAT), `repository`, `remote`, `push`, `pull`, `clone`.
  - **GitHub — Kolaborasi:** `fork-sync`, `issues-labels`, `pull-request`, `code-review`, `branch-protection`, `tag-releases`, `github-pages`, `github-cli`.
  - **GitHub — Lanjut:** `github-actions` (CI/CD dasar).
- **1 Tutorial Proyek Lengkap:** *Project Pertamaku*, langkah demi langkah dari nol sampai tampil di GitHub.
- **5 Panduan Troubleshooting:** *Merge Conflict, Detached HEAD, Salah Commit, Gagal Clone, Push Ditolak*.
- **5 Modul FAQ:** tanya jawab seputar Git vs GitHub, kerja offline, undo commit, `main` vs `master`, dan fork vs branch.
- **Direktori Perintah Terpadu (`/reference/cheat-sheet`):** **138 perintah** (**92 Git + 46 `gh`**) dalam 12 kategori dari satu sumber data, lengkap dengan filter alat/level/kategori, pencarian langsung, tombol salin, tautan ke materi terkait, dan **10 penanda `Hati-hati`** untuk perintah berisiko (`reset --hard`, `push --force`, `clean -fd`, `branch -D`, `gh repo delete`, `gh secret delete`, dll.).
- **Glosarium (`/reference/glossary`):** **18 istilah** kunci Git & GitHub yang saling tertaut ke materi terkait.
- **Pencarian Cepat (`Ctrl+K` / `⌘K`):** pencarian in-memory lintas materi, perintah, FAQ, troubleshooting, dan glosarium dengan pencocokan multi-kata ketat serta prioritas nama perintah persis.
- **Tema 2 Mode (Terang ↔ Gelap):** kunjungan pertama otomatis mengikuti preferensi perangkat; tombol toggle beralih langsung antara mode Terang dan Gelap. Mode terang memakai latar abu-abu lembut (`#f6f8fb`) dan kartu putih bersih agar nyaman dibaca lama.
- **Responsif & Aksesibel:** lebar kolom artikel nyaman dibaca, `overflow-x: clip`, penanda fokus keyboard, *focus trap* modal, tautan *Skip to Content*, dan navigasi seluler terpadu.
- **Pratinjau Terminal Interaktif:** contoh alur Git bertab di halaman awal dan blok kode dengan penyorotan sintaksis serta tombol salin satu klik (otomatis membersihkan awalan `$ ` saat disalin).

---

## Alur Kurikulum Pembelajaran (4 Tahap, 19 Langkah)

| Tahap | Level | Fokus Pembelajaran |
|:---:|---|---|
| **Tahap 1: Fondasi** | Pemula | Pengenalan Git & Version Control, instalasi, konfigurasi identitas, `init`/`add`/`status`/`commit`/`.gitignore`, dan studi kasus *Project Pertamaku*. |
| **Tahap 2: Harian & Cabang** | Pemula → Menengah | `log` & `diff`, `restore` & `stash`, `branch`, `merge` & konflik, `remote` & `fetch`, serta autentikasi SSH/PAT. |
| **Tahap 3: Kolaborasi GitHub** | Menengah | Dasar GitHub, fork & sync, Issues & Labels, Pull Request & Code Review, Branch Protection, Tag/Release, GitHub Pages, dan GitHub CLI (`gh`). |
| **Tahap 4: Lanjut & Otomasi** | Lanjut | `rebase` & `cherry-pick`, `reset` vs `revert` & `reflog`, `blame`/`bisect`/hooks/worktree, dan GitHub Actions. |

---

## Tech Stack & Arsitektur

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Server Components & Static Site Generation)
- **Library UI:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/) + `@tailwindcss/typography` + token warna CSS `:root` / `.dark` di `src/styles/globals.css`
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Bahasa:** [TypeScript 5](https://www.typescriptlang.org/) (Strict Mode)
- **Testing:** [Vitest](https://vitest.dev/) untuk unit test fungsi inti di `src/lib`
- **Arsitektur Konten:** *Single-Source Data Registry* — sidebar, breadcrumb, metadata SEO, katalog perintah, dan indeks pencarian tersinkronisasi dari `src/content/` dan `src/config/`.

---

## Menjalankan Proyek Secara Lokal (Untuk Developer)

### 1. Prasyarat
- **Node.js** versi `18.18.0` atau lebih baru.
- **npm**, **pnpm**, atau **yarn**.

### 2. Clone Repositori & Pasang Dependensi
```bash
git clone https://github.com/0neNopen/gitmastery-docs.git gitmastery-components
cd gitmastery-components
npm install
```

### 3. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka `http://localhost:3000`. Halaman akan memuat ulang otomatis setiap kali kamu mengubah berkas.

### 4. Build Produksi
> **Catatan deployment:** kamu bisa mengatur `NEXT_PUBLIC_SITE_URL` ke domain kustom (tanpa garis miring di akhir). Jika tidak diset, `src/config/site.ts` otomatis memakai fallback variabel lingkungan Vercel (`VERCEL_PROJECT_PRODUCTION_URL` lalu `VERCEL_URL`) untuk metadata canonical, sitemap, dan `robots.txt`.

```bash
npm run build
npm run start
```

### 5. Pemeriksaan Kualitas (Lint, Test, Type Check)
```bash
npm run lint
npm test
npx tsc --noEmit
```
Ketiganya dijalankan otomatis oleh CI (`.github/workflows/ci.yml`) pada setiap push dan pull request.

---

## Struktur Direktori Proyek

```
gitmastery-components/
├── public/                         # Aset statis & favicon SVG
├── src/
│   ├── app/                        # Next.js App Router (Halaman & Rute Dinamis)
│   │   ├── docs/[category]/[slug]/ # Materi Git (24) & GitHub (17)
│   │   ├── tutorials/[slug]/       # Tutorial proyek (1)
│   │   ├── troubleshooting/[slug]/ # Panduan perbaikan masalah (5)
│   │   ├── reference/faq/[slug]/   # Tanya jawab FAQ (5)
│   │   ├── reference/cheat-sheet/  # Direktori Perintah Terpadu (138 perintah)
│   │   ├── reference/glossary/     # Glosarium (18 istilah)
│   │   ├── curriculum/             # Roadmap belajar (4 tahap / 19 langkah)
│   │   ├── about/ privacy/ terms/  # Halaman informasi & kebijakan
│   │   ├── layout.tsx              # Root layout, font & tema
│   │   ├── page.tsx                # Halaman awal (Hero & CategoryGrid)
│   │   ├── sitemap.ts              # Generator sitemap
│   │   └── robots.ts               # Generator robots.txt
│   ├── components/
│   │   ├── docs/                   # SearchBar, Breadcrumb, TOC, CodeBlock, Callout
│   │   ├── home/                   # HeroSection, GridBackground, HeroTerminal, CategoryGrid/Card
│   │   ├── layouts/                # Navbar, Footer, Sidebar, MobileNav, SkipToContent
│   │   ├── lesson/                 # LessonTemplate, DiagramFigure, ExerciseBlock
│   │   ├── reference/              # CommandDirectory (filter alat/level/kategori)
│   │   ├── roadmap/                # RoadmapTimeline, RoadmapStepCard
│   │   ├── shared/                 # Logo SVG, ThemeToggle (Terang/Gelap)
│   │   └── ui/                     # Button, Card, Table
│   ├── config/
│   │   ├── docs-structure.ts       # Pengelompokan sidebar & urutan materi
│   │   ├── homepage.ts             # Data kartu kategori beranda
│   │   ├── navigation.ts           # Link navbar & footer
│   │   ├── roadmap.ts              # 19 langkah roadmap dalam 4 tahap
│   │   └── site.ts                 # Nama situs, URL produksi & fallback Vercel
│   ├── content/
│   │   ├── docs/git/               # 24 modul Git
│   │   ├── docs/github/            # 17 modul GitHub
│   │   ├── tutorials/              # 1 tutorial proyek
│   │   ├── troubleshooting/        # 5 panduan troubleshooting
│   │   ├── reference/faq/          # 5 FAQ
│   │   ├── reference/commands-catalog.ts  # Sumber tunggal 138 perintah (92 Git + 46 gh)
│   │   ├── reference/cheat-sheet.ts       # Helper ekspor & kompatibilitas referensi
│   │   ├── reference/glossary.ts          # 18 istilah glosarium
│   │   └── search/                        # Indeks pencarian multi-kategori
│   ├── hooks/                      # Custom React Hooks (Theme, FocusTrap, Copy)
│   ├── lib/                        # Helper SEO, pencarian ketat, dan navigasi docs
│   ├── styles/                     # Token warna & tipografi global (globals.css)
│   └── types/                      # Tipe TypeScript
├── docs/
│   ├── ARCHITECTURE.md             # Arsitektur situs
│   └── ADD_A_LESSON.md             # Panduan menambah materi baru
├── .github/workflows/ci.yml        # CI lint, test, type check & build
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Berkontribusi

- **Menambah modul materi baru?** Ikuti panduan di [docs/ADD_A_LESSON.md](docs/ADD_A_LESSON.md).
- **Memahami arsitektur proyek?** Baca [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

Alur singkat:
1. Fork repositori ini.
2. Buat branch fitur baru (`git switch -c fitur/materi-baru`).
3. Commit perubahan kamu (`git commit -m "feat: tambah penjelasan tips remote"`).
4. Push ke branch kamu lalu buka **Pull Request**.
