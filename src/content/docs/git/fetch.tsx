import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const fetch: LessonContent = {
  title: "Mengambil Info Remote dengan git fetch",
  seoTitle: "Git Fetch vs Git Pull - Cara Aman Cek Perubahan Remote",
  description:
    "Unduh info commit terbaru dari server remote tanpa langsung mengubah file lokal agar kamu bisa meninjau dulu sebelum menggabungkan.",
  level: "Menengah",
  stage: 2,
  objectives: [
    "Memahami perbedaan jelas antara git fetch dan git pull",
    "Bisa memeriksa commit baru di origin/main sebelum melakukan merge",
    "Tahu cara membersihkan referensi branch remote yang sudah dihapus dengan --prune",
  ],
  explanation: (
    <>
      <p>
        Banyak pemula menganggap <code>git pull</code> satu-satunya cara mengambil pembaruan dari
        GitHub. Padahal di balik layar, <code>git pull</code> sebenarnya adalah gabungan dua
        langkah: <code>git fetch</code> diikuti <code>git merge</code> (atau rebase).
      </p>
      <p>
        Perintah <code>git fetch</code> jauh lebih aman untuk pengecekan karena ia{" "}
        <strong>hanya mengunduh metadata dan commit terbaru ke referensi remote-tracking</strong>{" "}
        (seperti <code>origin/main</code>). File kerja lokal kamu sama sekali tidak disentuh sampai
        kamu sendiri memutuskan untuk menggabungkannya.
      </p>
    </>
  ),
  diagram: {
    caption: "Perbedaan alur git fetch dan git pull",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "origin/main (GitHub)", description: "Ada commit baru" },
          { label: "git fetch", description: "Update salinan info lokal" },
          { label: "Tinjau git log/diff", description: "Working dir tetap aman" },
          { label: "git merge origin/main", description: "Gabungkan saat siap" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# Unduh informasi terbaru sekaligus hapus referensi branch remote yang sudah tiada
$ git fetch --prune

# Lihat commit baru di origin/main yang belum ada di main lokal kamu
$ git log --oneline main..origin/main

# Jika sudah yakin aman, gabungkan ke branch aktif
$ git merge origin/main`,
  },
  output: {
    label: "output",
    code: `From https://github.com/kamu/belajar-git
   a1b2c3d..f9e8d7c  main       -> origin/main
f9e8d7c docs: perbarui README`,
  },
  tips: (
    <p>
      Gunakan <code>git fetch --prune</code> setiap pagi sebelum mulai bekerja di proyek tim. Daftar
      branch remote lokal kamu tetap bersih dari branch fitur yang sudah di-merge dan dihapus di
      GitHub.
    </p>
  ),
  commonMistakes: (
    <p>
      Mengira file di editor otomatis berubah setelah menjalankan <code>git fetch</code>. Ingat,{" "}
      <code>fetch</code> tidak pernah menyentuh working directory kamu. Kamu tetap perlu{" "}
      <code>git merge origin/main</code> atau <code>git pull</code> untuk menerapkan perubahannya.
    </p>
  ),
  summary: (
    <p>
      <code>git fetch</code> mengunduh info terbaru dari remote secara aman tanpa langsung
      menggabungkan kode. Tinjau dulu dengan <code>git log</code> atau <code>git diff</code>, baru
      merge saat siap.
    </p>
  ),
  exercise: (
    <>
      <p>
        Pada repo yang terhubung ke GitHub, jalankan <code>git fetch --prune</code> lalu periksa{" "}
        <code>git status</code> dan <code>git log --oneline main..origin/main</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jika kamu tertinggal commit, <code>git status</code>{" "}
        akan menampilkan pesan bahwa branch kamu <em>behind &apos;origin/main&apos;</em>.
      </p>
    </>
  ),
};
