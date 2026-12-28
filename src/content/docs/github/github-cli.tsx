import Link from "next/link";
import type { LessonContent } from "@/types/lesson";

export const githubCli: LessonContent = {
  title: "Menguasai GitHub CLI (gh)",
  seoTitle: "Panduan GitHub CLI (gh) - Kelola Repo, PR, Issue & Release dari Terminal",
  description:
    "Percepat alur kerja GitHub langsung dari terminal dengan perintah resmi gh untuk autentikasi, repo, issue, pull request, actions, dan release.",
  level: "Menengah",
  stage: 3,
  objectives: [
    "Memahami fungsi GitHub CLI (gh) sebagai pelengkap perintah git",
    "Bisa melakukan login dan mengelola repo, issue, serta pull request dari terminal",
    "Mengetahui cara melihat log GitHub Actions dan membuat release lewat gh",
  ],
  explanation: (
    <>
      <p>
        Kalau <code>git</code> mengelola riwayat kode, maka <strong>GitHub CLI (<code>gh</code>)</strong>{" "}
        membawa fitur web GitHub langsung ke terminal kamu. Kamu bisa membuat repo, membuka Issue,
        membuat dan me-review Pull Request, hingga memeriksa log GitHub Actions tanpa bolak-balik
        membuka browser.
      </p>
      <p>Kelompok perintah <code>gh</code> yang paling sering dipakai:</p>
      <ul>
        <li>
          <code>gh auth</code>: login, cek status, logout, dan hubungkan kredensial Git.
        </li>
        <li>
          <code>gh repo</code>: buat repo, clone, fork, sync, atau buka di browser.
        </li>
        <li>
          <code>gh issue</code>: lihat, buat, ubah, dan tutup Issue.
        </li>
        <li>
          <code>gh pr</code>: buat PR, lihat diff, checkout PR orang lain, review, dan merge.
        </li>
        <li>
          <code>gh run</code> &amp; <code>gh workflow</code>: pantau dan jalankan ulang GitHub
          Actions.
        </li>
        <li>
          <code>gh release</code>, <code>gh label</code>, <code>gh secret</code>,{" "}
          <code>gh browse</code>, dan <code>gh api</code>.
        </li>
      </ul>
      <p>
        Lihat daftar sintaks lengkap perintah <code>gh</code> di{" "}
        <Link href="/reference/cheat-sheet#gh-auth-repo">Direktori Perintah (Git &amp; gh)</Link>.
      </p>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Cek versi & login pertama kali
$ gh --version
$ gh auth login
$ gh auth status

# Buat repo baru dari folder lokal sekaligus push
$ gh repo create belajar-gh --public --source=. --push

# Buat Pull Request interaktif dari branch fitur saat ini
$ gh pr create --fill

# Pantau status Pull Request dan workflow Actions terbaru
$ gh pr status
$ gh run list --limit 5

# Buka halaman repo saat ini di browser
$ gh browse`,
  },
  output: {
    label: "output",
    code: `github.com
  ✓ Logged in to github.com account username (keyring)
  - Git operations protocol: https
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'`,
  },
  tips: (
    <p>
      Jalankan <code>gh reference</code> di terminal kapan saja untuk mencetak indeks semua perintah{" "}
      <code>gh</code> yang tersedia di versi yang terpasang di komputermu.
    </p>
  ),
  commonMistakes: (
    <p>
      Menjalankan <code>gh repo delete</code> tanpa memeriksa nama repo aktif terlebih dahulu.
      Perintah penghapusan repo bersifat destruktif; pastikan selalu berada di folder yang benar
      dan periksa dengan <code>gh repo view</code> sebelum aksi permanen.
    </p>
  ),
  summary: (
    <p>
      <code>gh</code> melengkapi <code>git</code> dengan menghadirkan repo, Issue, Pull Request,
      Actions, dan Release langsung ke terminal kamu sehingga alur kerja jadi lebih cepat dan fokus.
    </p>
  ),
  exercise: (
    <>
      <p>
        Setelah memasang GitHub CLI dari situs resmi <code>cli.github.com</code>, jalankan{" "}
        <code>gh auth login</code> lalu verifikasi dengan <code>gh auth status</code> dan{" "}
        <code>gh status</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> output <code>gh auth status</code> menampilkan tanda
        centang hijau beserta nama akun GitHub kamu.
      </p>
    </>
  ),
};
