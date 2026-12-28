import type { LessonContent } from "@/types/lesson";

export const worktree: LessonContent = {
  title: "Kerja Paralel dengan git worktree",
  seoTitle: "Git Worktree - Membuka Banyak Branch Sekaligus Tanpa Stash",
  description:
    "Buka lebih dari satu branch di folder terpisah yang berbagi satu database Git agar kamu bisa review PR atau hotfix tanpa mengganggu pekerjaan utama.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Memahami keuntungan git worktree dibandingkan clone ulang atau stash bolak-balik",
    "Bisa membuat, melihat daftar, dan menghapus worktree dengan bersih",
    "Tahu aturan bahwa satu branch tidak boleh dibuka di dua worktree bersamaan",
  ],
  explanation: (
    <>
      <p>
        Biasanya kamu hanya bisa membuka satu branch aktif per folder proyek. Kalau kamu perlu
        menjalankan server dev untuk memperbaiki bug di <code>main</code> sementara sedang sibuk di{" "}
        <code>fitur-besar</code>, <code>git worktree</code> memungkinkan kamu membuka{" "}
        <strong>beberapa folder kerja sekaligus</strong> dari satu repositori yang sama.
      </p>
      <p>
        Berbeda dari <code>git clone</code> ulang, semua worktree berbagi satu riwayat{" "}
        <code>.git</code> yang sama sehingga hemat ruang disk dan commit di satu worktree langsung
        terlihat di worktree lainnya.
      </p>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Buat folder baru di sebelah folder proyek untuk membuka branch main
$ git worktree add ../proyek-hotfix main

# Atau buat branch baru sekaligus worktree barunya
$ git worktree add -b fix/urgent ../proyek-urgent origin/main

# Lihat semua worktree yang aktif
$ git worktree list

# Hapus worktree setelah selesai dikerjakan
$ git worktree remove ../proyek-hotfix`,
  },
  output: {
    label: "output",
    code: `/home/developer/proyek          8b4c29a [fitur-besar]
/home/developer/proyek-hotfix   a1b2c3d [main]`,
  },
  tips: (
    <p>
      Letakkan folder worktree baru di <strong>luar</strong> folder proyek utama (misalnya{" "}
      <code>../proyek-hotfix</code>) supaya tidak sengaja ikut terdeteksi oleh editor atau
      aturan file proyek utama.
    </p>
  ),
  commonMistakes: (
    <p>
      Menghapus folder worktree secara manual lewat File Explorer tanpa menjalankan{" "}
      <code>git worktree remove</code> atau <code>git worktree prune</code>. Git akan mengira
      branch tersebut masih terkunci dan menolak membukanya di tempat lain.
    </p>
  ),
  summary: (
    <p>
      <code>git worktree</code> mengizinkan kamu membuka banyak branch dalam folder berbeda yang
      berbagi satu database Git. Selalu bersihkan dengan <code>git worktree remove</code> saat
      selesai.
    </p>
  ),
  exercise: (
    <>
      <p>
        Di repo latihan, buat branch <code>uji-worktree</code> lalu jalankan{" "}
        <code>git worktree add ../belajar-git-wt uji-worktree</code> dan cek{" "}
        <code>git worktree list</code>. Setelah selesai, hapus dengan{" "}
        <code>git worktree remove ../belajar-git-wt</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> sesudah dihapus, <code>git worktree list</code> hanya
        menampilkan satu baris folder proyek utama kamu.
      </p>
    </>
  ),
};
