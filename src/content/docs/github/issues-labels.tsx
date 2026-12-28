import type { LessonContent } from "@/types/lesson";

export const issuesLabels: LessonContent = {
  title: "Mengelola Tugas dengan Issues & Labels",
  seoTitle: "GitHub Issues, Labels, dan Milestone untuk Manajemen Tugas",
  description:
    "Catat bug, usulan fitur, dan prioritas kerja langsung di repositori GitHub serta tautkan otomatis ke commit atau Pull Request.",
  level: "Menengah",
  stage: 3,
  objectives: [
    "Memahami fungsi Issues, Labels, Assignees, dan Milestones",
    "Bisa menulis laporan bug atau tugas yang jelas dan mudah ditindaklanjuti",
    "Tahu cara menutup Issue otomatis lewat pesan Pull Request seperti Fixes #12",
  ],
  explanation: (
    <>
      <p>
        <strong>GitHub Issues</strong> adalah papan catatan terstruktur untuk melacak bug, ide
        fitur, pertanyaan teknis, dan daftar pekerjaan langsung berdampingan dengan kode proyek.
      </p>
      <ul>
        <li>
          <strong>Labels:</strong> penanda kategori seperti <code>bug</code>,{" "}
          <code>enhancement</code>, <code>documentation</code>, atau <code>good first issue</code>.
        </li>
        <li>
          <strong>Assignees:</strong> siapa yang bertanggung jawab mengerjakan Issue tersebut.
        </li>
        <li>
          <strong>Milestones:</strong> pengelompokan Issue menuju target tertentu, misalnya rilis{" "}
          <code>v1.0</code>.
        </li>
      </ul>
      <p>
        Kamu dapat menautkan Issue ke Pull Request secara otomatis dengan menulis kata kunci seperti{" "}
        <code>Closes #12</code> atau <code>Fixes #12</code> di deskripsi PR. Begitu PR digabungkan
        ke branch utama, Issue #12 akan tertutup otomatis.
      </p>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Contoh membuat Issue baru lewat GitHub CLI (opsional)
$ gh issue create --title "Bug: tombol kirim tidak aktif di ponsel" --label "bug"

# Contoh melihat daftar Issue terbuka
$ gh issue list --state open

# Contoh pesan commit atau deskripsi PR untuk menutup Issue #12 otomatis
$ git commit -m "fix: perbaiki tombol kirim di layar kecil (Closes #12)"`,
  },
  output: {
    label: "output",
    code: `Creating issue in kamu/belajar-git
https://github.com/kamu/belajar-git/issues/12`,
  },
  tips: (
    <p>
      Pada laporan bug, selalu sertakan tiga hal singkat: <strong>langkah reproduksi</strong>,{" "}
      <strong>hasil yang terjadi sekarang</strong>, dan <strong>hasil yang diharapkan</strong>.
      Orang lain akan jauh lebih cepat membantu.
    </p>
  ),
  commonMistakes: (
    <p>
      Menulis judul Issue terlalu kabur seperti &ldquo;Error&rdquo; atau &ldquo;Tolong cek&rdquo;,
      sehingga susah dicari lagi sebulan kemudian. Tulis gejala spesifik langsung di judulnya.
    </p>
  ),
  summary: (
    <p>
      Issues dan Labels membuat daftar pekerjaan tim tercatat rapi bersama kode. Tautkan PR memakai{" "}
      <code>Closes #nomor</code> supaya status Issue selalu akurat tanpa update manual.
    </p>
  ),
  exercise: (
    <>
      <p>
        Buka tab <strong>Issues</strong> di salah satu repo latihan GitHub milikmu, lalu buat satu
        Issue baru dengan label <code>documentation</code> untuk menambahkan penjelasan instalasi di
        README.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> Issue muncul di daftar <em>Open</em> dengan label yang
        sesuai dan memiliki nomor seperti <code>#1</code>.
      </p>
    </>
  ),
};
