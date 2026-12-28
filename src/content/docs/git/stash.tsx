import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const stash: LessonContent = {
  title: "Menyimpan Sementara dengan git stash",
  seoTitle: "Git Stash - Menyimpan Perubahan Sementara Tanpa Commit",
  description:
    "Simpan pekerjaan setengah jadi ke laci sementara agar kamu bisa pindah branch dengan bersih lalu melanjutkannya lagi nanti.",
  level: "Menengah",
  stage: 2,
  objectives: [
    "Tahu kapan harus memakai git stash dibandingkan membuat commit sementara",
    "Bisa menyimpan, melihat daftar, memulihkan, dan menghapus entri stash",
    "Mengetahui cara ikut menyimpan file baru (untracked) dengan flag -u",
  ],
  explanation: (
    <>
      <p>
        Bayangkan kamu sedang mengerjakan fitur setengah jadi, lalu tiba-tiba diminta memperbaiki bug
        darurat di branch <code>main</code>. Kalau kamu belum siap membuat commit karena kodenya
        belum selesai, gunakan <code>git stash</code>.
      </p>
      <p>
        <code>git stash</code> menyimpan semua perubahan sementara ke dalam tumpukan khusus (seperti
        laci meja), lalu mengembalikan working directory kamu menjadi bersih. Setelah urusan darurat
        selesai, kamu bisa mengambil kembali isi laci tersebut.
      </p>
      <ul>
        <li>
          <code>git stash push -m &quot;pesan&quot;</code>: menyimpan perubahan dengan label agar
          mudah dikenali.
        </li>
        <li>
          <code>git stash -u</code>: ikut menyimpan file baru (<em>untracked</em>).
        </li>
        <li>
          <code>git stash list</code>: menampilkan daftar stash yang tersimpan.
        </li>
        <li>
          <code>git stash pop</code>: mengembalikan stash terbaru dan langsung menghapusnya dari
          daftar.
        </li>
        <li>
          <code>git stash apply</code>: mengembalikan stash tetapi tetap menyimpannya di daftar.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Siklus simpan sementara dan ambil kembali dengan git stash",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "Kerjaan setengah jadi", description: "Working directory kotor" },
          { label: "git stash push", description: "Masuk daftar stash" },
          { label: "Pindah branch", description: "Kerjakan perbaikan lain" },
          { label: "git stash pop", description: "Lanjutkan lagi" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# Simpan perubahan beserta file baru dengan pesan jelas
$ git stash push -u -m "wip: kerangka halaman kontak"

# Lihat daftar stash yang tersedia
$ git stash list

# Setelah kembali ke branch awal, ambil kembali perubahan
$ git stash pop`,
  },
  output: {
    label: "output",
    code: `Saved working directory and index state On feat/kontak: wip: kerangka halaman kontak
stash@{0}: On feat/kontak: wip: kerangka halaman kontak
Dropped refs/stash@{0} (3f8a1b2c...)`,
  },
  tips: (
    <p>
      Selalu beri pesan menggunakan <code>-m</code> saat menyimpan lebih dari satu stash. Daftar{" "}
      <code>stash@&#123;0&#125;</code>, <code>stash@&#123;1&#125;</code> akan jauh lebih mudah
      dibaca ketika kamu punya catatan singkat.
    </p>
  ),
  commonMistakes: (
    <p>
      Menjalankan <code>git stash</code> biasa lalu heran file yang baru dibuat belum ikut
      tersimpan. Secara bawaan, file <em>untracked</em> tidak masuk stash kecuali kamu menambahkan
      opsi <code>-u</code> (<code>--include-untracked</code>).
    </p>
  ),
  summary: (
    <p>
      <code>git stash</code> adalah laci sementara saat kamu perlu pindah branch mendadak tanpa
      commit setengah jadi. Gunakan <code>push -u -m</code> untuk menyimpan dan <code>pop</code>{" "}
      untuk mengambil kembali.
    </p>
  ),
  exercise: (
    <>
      <p>
        Ubah satu baris di <code>index.html</code> tanpa di-commit. Simpan dengan{" "}
        <code>git stash push -m &quot;latihan stash&quot;</code>, periksa <code>git status</code>,
        lalu kembalikan dengan <code>git stash pop</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> sesudah stash, <code>git status</code> menunjukkan
        working tree bersih. Sesudah <code>pop</code>, baris perubahanmu muncul kembali dan{" "}
        <code>git stash list</code> kosong.
      </p>
    </>
  ),
};
