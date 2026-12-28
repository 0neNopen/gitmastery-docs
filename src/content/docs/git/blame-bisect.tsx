import type { LessonContent } from "@/types/lesson";

export const blameBisect: LessonContent = {
  title: "Melacak Bug: git blame & git bisect",
  seoTitle: "Git Blame dan Git Bisect - Cari Penyebab Bug Lebih Cepat",
  description:
    "Cari tahu kapan sebuah baris kode diubah dengan git blame dan temukan commit penyebab bug secara cepat lewat pencarian biner git bisect.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Bisa memakai git blame untuk melihat commit terakhir di setiap baris file",
    "Memahami konsep pencarian biner pada git bisect",
    "Bisa memulai, menandai good/bad, dan menutup sesi git bisect dengan reset",
  ],
  explanation: (
    <>
      <p>
        Saat sebuah fitur tiba-tiba rusak dan ada ratusan commit di riwayat proyek, menebak satu per
        satu akan memakan waktu. Git punya dua alat investigasi bawaan:
      </p>
      <ul>
        <li>
          <strong><code>git blame nama-file</code></strong>: menampilkan hash commit, penulis, dan
          tanggal untuk <em>setiap baris</em> di sebuah file. Gunakan untuk memahami konteks kenapa
          baris itu ditulis, bukan untuk menyalahkan orang.
        </li>
        <li>
          <strong><code>git bisect</code></strong>: melakukan pencarian biner (membelah daftar
          commit menjadi dua terus-menerus) dari satu commit <em>bad</em> (bug muncul) dan satu
          commit <em>good</em> (bug belum ada). Dari 1.000 commit, kamu cukup menguji sekitar 10
          langkah saja!
        </li>
      </ul>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Cek konteks baris 1 sampai 20 pada file index.html
$ git blame -L 1,20 index.html

# Mulai sesi bisect
$ git bisect start
$ git bisect bad                 # commit sekarang bermasalah
$ git bisect good a1b2c3d        # commit lama yang dipastikan aman

# Setelah menguji commit yang dipilihkan Git:
$ git bisect good   # atau: git bisect bad

# Wajib dijalankan setelah selesai agar kembali ke branch awal:
$ git bisect reset`,
  },
  output: {
    label: "output",
    code: `Bisecting: 4 revisions left to test after this (roughly 2 steps)
[c3d4e5f] feat: ubah tampilan navigasi`,
  },
  tips: (
    <p>
      Kalau proyek kamu punya skrip pengujian otomatis (misalnya <code>npm test</code>), kamu bisa
      menjalankan bisect otomatis penuh dengan{" "}
      <code>git bisect run npm test</code>.
    </p>
  ),
  commonMistakes: (
    <p>
      Lupa menjalankan <code>git bisect reset</code> setelah menemukan commit penyebab bug. Tanpa
      perintah itu, posisi <code>HEAD</code> akan tertinggal dalam kondisi <em>detached HEAD</em>.
    </p>
  ),
  summary: (
    <p>
      <code>git blame</code> mengungkap riwayat per baris untuk memahami konteks kode, sedangkan{" "}
      <code>git bisect</code> mempersempit commit penyebab bug secara cepat lewat pencarian biner.
    </p>
  ),
  exercise: (
    <>
      <p>
        Jalankan <code>git blame index.html</code> di proyek <code>belajar-git</code> untuk melihat
        hash commit dan tanggal perubahan tiap baris.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> setiap baris <code>index.html</code> diawali hash
        commit, nama penulis, serta waktu perubahan.
      </p>
    </>
  ),
};
