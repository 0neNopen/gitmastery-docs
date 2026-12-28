import Link from "next/link";
import type { LessonContent } from "@/types/lesson";

export const hooks: LessonContent = {
  title: "Otomasi Lokal dengan Git Hooks",
  seoTitle: "Git Hooks - Menjalankan Pemeriksaan Otomatis Sebelum Commit",
  description:
    "Pahami cara kerja Git Hooks seperti pre-commit dan commit-msg untuk menangkap kesalahan lebih awal sebelum masuk ke riwayat repositori.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Mengetahui lokasi dan fungsi skrip di dalam .git/hooks/",
    "Memahami contoh hook paling populer: pre-commit dan commit-msg",
    "Tahu keterbatasan hooks lokal dan cara membagikannya dengan tim lewat core.hooksPath",
  ],
  explanation: (
    <>
      <p>
        <strong>Git Hooks</strong> adalah skrip kecil yang dijalankan otomatis oleh Git ketika
        kejadian tertentu berlangsung, misalnya sebelum commit dibuat (<code>pre-commit</code>),
        ketika memeriksa pesan commit (<code>commit-msg</code>), atau sebelum mengirim kode (
        <code>pre-push</code>).
      </p>
      <p>
        Secara bawaan, Git menyimpan contoh hook di folder <code>.git/hooks/</code> dengan akhiran{" "}
        <code>.sample</code>. Karena folder <code>.git/</code> tidak ikut di-push ke GitHub, tim
        biasanya meletakkan skrip hook di folder repo (misalnya <code>.githooks/</code>) lalu
        mengaktifkan pengaturan <code>core.hooksPath</code>.
      </p>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Lihat contoh hook bawaan yang disediakan Git
$ ls .git/hooks

# Cara modern membagikan hook dalam repo tim (misal folder .githooks/)
$ git config core.hooksPath .githooks

# Beri izin eksekusi pada skrip pre-commit (macOS/Linux/Git Bash)
$ chmod +x .githooks/pre-commit

# Jika darurat perlu melewati hook saat commit:
$ git commit --no-verify -m "wip: catatan darurat"`,
  },
  output: {
    label: "output",
    code: `pre-commit.sample  commit-msg.sample  pre-push.sample  prepare-commit-msg.sample`,
  },
  tips: (
    <p>
      Jaga hook <code>pre-commit</code> tetap ringan dan cepat (seperti lint file yang berubah atau
      cek format). Pengujian berat sebaiknya dijalankan di{" "}
      <Link href="/docs/github/github-actions">GitHub Actions</Link> agar ritme kerjamu tidak terhambat.
    </p>
  ),
  commonMistakes: (
    <p>
      Mengira Git Hooks adalah pagar keamanan mutlak. Hook lokal selalu bisa dilewati dengan{" "}
      <code>--no-verify</code> atau tidak terpasang di komputer rekan baru. Selalu gandakan
      pemeriksaan wajib di sisi server memakai GitHub Actions dan Branch Protection.
    </p>
  ),
  summary: (
    <p>
      Git Hooks membantu menangkap kesalahan sederhana secara otomatis di komputermu sebelum commit
      atau push. Gunakan <code>core.hooksPath</code> bila ingin membagikannya ke tim, dan tetap
      lengkapi dengan CI di GitHub.
    </p>
  ),
  exercise: (
    <>
      <p>
        Jalankan <code>ls .git/hooks</code> di proyek <code>belajar-git</code> untuk melihat daftar
        file <code>.sample</code> bawaan Git.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> daftar tersebut memuat minimal{" "}
        <code>pre-commit.sample</code> dan <code>commit-msg.sample</code>.
      </p>
    </>
  ),
};
