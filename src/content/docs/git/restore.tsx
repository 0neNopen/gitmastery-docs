import type { LessonContent } from "@/types/lesson";

export const restore: LessonContent = {
  title: "Membatalkan Perubahan dengan git restore",
  seoTitle: "Git Restore - Unstage dan Mengembalikan File dengan Aman",
  description:
    "Keluarkan file dari staging area atau kembalikan file yang salah edit ke kondisi commit terakhir dengan perintah modern git restore.",
  level: "Menengah",
  stage: 2,
  objectives: [
    "Bisa mengeluarkan file dari staging area tanpa menghapus editan lokal",
    "Bisa mengembalikan isi file ke kondisi commit terakhir",
    "Memahami risiko kehilangan perubahan lokal saat memakai git restore",
  ],
  explanation: (
    <>
      <p>
        Di versi Git modern (2.23 ke atas), tugas membatalkan perubahan file dipisahkan dengan jelas
        ke perintah <code>git restore</code> supaya kamu tidak lagi bingung memakai{" "}
        <code>git checkout</code> untuk dua fungsi berbeda.
      </p>
      <ul>
        <li>
          <code>git restore --staged nama-file</code>: mengeluarkan file dari staging area, tetapi{" "}
          <strong>isi editan kamu tetap aman</strong> di working directory.
        </li>
        <li>
          <code>git restore nama-file</code>: membuang editan yang belum di-stage dan mengembalikan
          file ke isi pada staging atau commit terakhir.
        </li>
        <li>
          <code>git restore --source=HEAD~1 nama-file</code>: mengambil versi file dari satu commit
          sebelumnya.
        </li>
      </ul>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# 1. Keluarkan file dari staging (editan lokal tetap utuh)
$ git restore --staged index.html

# 2. Cek status sebelum membuang perubahan
$ git status

# 3. Kembalikan file ke kondisi commit terakhir (perubahan lokal hilang!)
$ git restore index.html`,
  },
  output: {
    label: "output",
    code: `# Tidak ada output jika berhasil.
# Setelah langkah 3, git status menunjukkan:
nothing to commit, working tree clean`,
  },
  tips: (
    <p>
      Kalau kamu ragu apakah perubahan lokal masih dibutuhkan nanti, simpan dulu memakai{" "}
      <code>git stash</code> daripada langsung membuangnya dengan <code>git restore</code>.
    </p>
  ),
  commonMistakes: (
    <p>
      Menjalankan <code>git restore .</code> secara terburu-buru. Perubahan lokal yang belum pernah
      di-commit atau di-stash <strong>tidak bisa dikembalikan lewat Git</strong>. Selalu periksa{" "}
      <code>git diff</code> dulu sebelum membuang perubahan.
    </p>
  ),
  summary: (
    <p>
      Gunakan <code>git restore --staged</code> untuk membatalkan <code>git add</code> secara aman,
      dan <code>git restore &lt;file&gt;</code> hanya ketika kamu benar-benar yakin ingin membuang
      editan lokal.
    </p>
  ),
  exercise: (
    <>
      <p>
        Tambahkan satu baris percobaan di <code>index.html</code>, jalankan{" "}
        <code>git add index.html</code>, lalu keluarkan lagi dari staging dengan{" "}
        <code>git restore --staged index.html</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> <code>git status</code> menampilkan{" "}
        <code>index.html</code> kembali merah (<em>Changes not staged for commit</em>) dan baris
        percobaan masih ada di file.
      </p>
    </>
  ),
};
