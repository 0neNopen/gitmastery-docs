import type { LessonContent } from "@/types/lesson";

export const diff: LessonContent = {
  title: "Memeriksa Perubahan dengan git diff",
  seoTitle: "Git Diff & Git Show - Melihat Perubahan Baris Kode",
  description:
    "Bandingkan baris kode yang berubah sebelum commit, di dalam staging area, antar commit, hingga antar branch.",
  level: "Pemula",
  stage: 2,
  objectives: [
    "Bisa membaca tanda + dan - pada keluaran git diff",
    "Membedakan git diff biasa, git diff --staged, dan git diff antar branch",
    "Bisa meninjau detail satu commit tertentu dengan git show",
  ],
  explanation: (
    <>
      <p>
        Kalau <code>git status</code> hanya memberi tahu <em>nama</em> file yang berubah, maka{" "}
        <code>git diff</code> menunjukkan <strong>baris kode apa saja</strong> yang ditambah,
        diubah, atau dihapus. Baris hijau diawali <code>+</code> adalah tambahan, sedangkan baris
        merah diawali <code>-</code> adalah baris lama yang dihapus atau diganti.
      </p>
      <ul>
        <li>
          <code>git diff</code>: membandingkan file di working directory dengan staging area
          (perubahan yang belum di-stage).
        </li>
        <li>
          <code>git diff --staged</code>: membandingkan staging area dengan commit terakhir
          (perubahan yang siap di-commit).
        </li>
        <li>
          <code>git diff main..fitur-baru</code>: membandingkan perbedaan dua branch.
        </li>
        <li>
          <code>git show a1b2c3d</code>: menampilkan pesan dan seluruh perubahan dari satu commit
          tertentu.
        </li>
      </ul>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Cek perubahan yang belum di-stage
$ git diff

# Cek perubahan yang sudah masuk staging sebelum commit
$ git diff --staged

# Ringkasan singkat jumlah baris berubah per file
$ git diff --stat

# Lihat detail perubahan pada commit tertentu
$ git show HEAD`,
  },
  output: {
    label: "output",
    code: `diff --git a/index.html b/index.html
index 8a1f2c3..9d4e5f6 100644
--- a/index.html
+++ b/index.html
@@ -1,4 +1,4 @@
 <html>
   <body>
-    <h1>Halo Dunia</h1>
+    <h1>Halo, belajar Git itu seru!</h1>
   </body>
 </html>`,
  },
  tips: (
    <p>
      Sebelum menekan <code>git commit</code>, biasakan cek <code>git diff --staged</code>. Cara ini
      sering menangkap baris debug yang tertinggal seperti <code>console.log</code> atau typo kecil.
    </p>
  ),
  commonMistakes: (
    <p>
      Bingung karena <code>git diff</code> terlihat kosong padahal file sudah diedit. Biasanya
      perubahannya sudah di-<code>git add</code> sehingga pindah ke staging area. Tambahkan flag{" "}
      <code>--staged</code> untuk melihatnya.
    </p>
  ),
  summary: (
    <p>
      <code>git diff</code> membantu kamu meninjau isi perubahan baris demi baris sebelum di-commit,
      sedangkan <code>git show</code> memeriksa isi commit yang sudah tersimpan.
    </p>
  ),
  exercise: (
    <>
      <p>
        Ubah satu baris di <code>index.html</code>, jalankan <code>git diff</code>, lalu jalankan{" "}
        <code>git add index.html</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> setelah <code>git add</code>, perintah{" "}
        <code>git diff</code> akan kosong, sementara <code>git diff --staged</code> menampilkan
        baris <code>-</code> dan <code>+</code> perubahan kamu.
      </p>
    </>
  ),
};
