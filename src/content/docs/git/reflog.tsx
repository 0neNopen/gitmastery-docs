import type { LessonContent } from "@/types/lesson";

export const reflog: LessonContent = {
  title: "Menyelamatkan Riwayat dengan git reflog",
  seoTitle: "Git Reflog - Cara Memulihkan Commit dan Branch yang Hilang",
  description:
    "Temukan kembali commit yang sempat hilang akibat salah reset --hard atau hapus branch paksa menggunakan catatan lokal reflog.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Memahami fungsi reflog sebagai jaring pengaman lokal Git",
    "Bisa membaca daftar pergerakan HEAD lewat git reflog",
    "Bisa membuat branch penyelamat dari hash commit yang muncul di reflog",
  ],
  explanation: (
    <>
      <p>
        Pernah salah menjalankan <code>git reset --hard</code> atau tidak sengaja menghapus branch
        dengan <code>git branch -D</code>? Selama perubahan itu <strong>pernah di-commit</strong>,
        Git biasanya belum langsung menghapusnya dari disk.
      </p>
      <p>
        <code>git reflog</code> menyimpan catatan lokal setiap kali penunjuk <code>HEAD</code>{" "}
        berpindah (commit, switch, merge, rebase, reset). Catatan ini hanya ada di komputermu dan
        secara bawaan bertahan beberapa minggu sampai Git menjalankan pembersihan otomatis.
      </p>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# 1. Lihat riwayat pergerakan HEAD
$ git reflog -n 10

# 2. Selamatkan commit yang hilang ke branch baru (cara paling aman)
$ git branch branch-penyelamat HEAD@{2}

# 3. Periksa isinya sebelum menggabungkan kembali
$ git log --oneline branch-penyelamat -n 5`,
  },
  output: {
    label: "output",
    code: `a1b2c3d (HEAD -> main) HEAD@{0}: reset: moving to HEAD~1
f4e5d6c HEAD@{1}: commit: fitur penting sebelum salah reset
a1b2c3d HEAD@{2}: commit: struktur awal`,
  },
  tips: (
    <p>
      Saat menyelamatkan commit dari reflog, biasakan membuat{" "}
      <strong>branch baru</strong> (<code>git branch penyelamat &lt;hash&gt;</code>) dulu, bukan
      langsung menjalankan <code>reset --hard</code> lagi, supaya kamu bisa memeriksa hasilnya tanpa
      risiko tambahan.
    </p>
  ),
  commonMistakes: (
    <p>
      Mengira <code>git reflog</code> bisa menyelamatkan file yang <strong>belum pernah di-commit</strong>.
      Reflog hanya mencatat pergerakan commit. Perubahan yang masih di working directory dan dihapus
      oleh <code>reset --hard</code> atau <code>git restore</code> tidak tercatat di reflog.
    </p>
  ),
  summary: (
    <p>
      <code>git reflog</code> adalah jaring pengaman lokal untuk menemukan kembali commit atau
      branch yang terhapus karena salah rebase, reset, atau delete. Selamatkan ke branch baru agar
      aman.
    </p>
  ),
  exercise: (
    <>
      <p>
        Jalankan <code>git reflog -n 8</code> di proyek <code>belajar-git</code> kamu dan perhatikan
        urutan pergerakan <code>HEAD</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> setiap baris menampilkan hash pendek, penanda{" "}
        <code>HEAD@&#123;n&#125;</code>, dan aksi terakhir yang kamu lakukan (commit, checkout, atau
        merge).
      </p>
    </>
  ),
};
