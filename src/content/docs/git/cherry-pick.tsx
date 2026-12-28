import type { LessonContent } from "@/types/lesson";

export const cherryPick: LessonContent = {
  title: "Menyalin Commit dengan git cherry-pick",
  seoTitle: "Git Cherry-Pick - Menyalin Satu Commit ke Branch Lain",
  description:
    "Ambil satu atau beberapa commit spesifik dari branch lain tanpa harus menggabungkan seluruh isi branch tersebut.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Memahami situasi tepat untuk menggunakan git cherry-pick",
    "Bisa menyalin satu commit berdasarkan hash ke branch aktif",
    "Tahu cara membatalkan atau melanjutkan cherry-pick bila terjadi konflik",
  ],
  explanation: (
    <>
      <p>
        Kadang kamu hanya butuh <strong>satu perbaikan kecil</strong> yang ada di branch fitur lain
        tanpa ikut menarik sepuluh commit fitur yang belum siap rilis. Untuk kasus ini, gunakan{" "}
        <code>git cherry-pick &lt;hash-commit&gt;</code>.
      </p>
      <p>
        Git akan mengambil perubahan dari commit tersebut lalu membuat commit baru di branch aktif
        saat ini (hash-nya berbeda, isinya sama). Commit asli di branch sumber tetap tidak berubah.
      </p>
      <ul>
        <li>
          <code>git cherry-pick a1b2c3d</code>: menyalin dan langsung meng-commit.
        </li>
        <li>
          <code>git cherry-pick -n a1b2c3d</code>: menyalin perubahan ke staging tanpa membuat
          commit dulu.
        </li>
        <li>
          <code>git cherry-pick -x a1b2c3d</code>: menyalin sekaligus menambahkan referensi hash
          commit asal di pesan commit.
        </li>
      </ul>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# 1. Cari hash commit yang ingin disalin
$ git log --oneline fitur-eksperimen -n 5

# 2. Pindah ke branch tujuan
$ git switch main

# 3. Salin commit tersebut
$ git cherry-pick -x a1b2c3d

# Jika konflik dan ingin batal:
$ git cherry-pick --abort`,
  },
  output: {
    label: "output",
    code: `[main 7e8f9a0] fix: perbaiki validasi email
 Date: Mon Dec 28 10:15:00 2026 +0700
 1 file changed, 3 insertions(+), 1 deletion(-)`,
  },
  tips: (
    <p>
      Flag <code>-x</code> sangat berguna di proyek tim karena meninggalkan jejak asal commit
      (<code>(cherry picked from commit ...)</code>) sehingga memudahkan pelacakan nanti.
    </p>
  ),
  commonMistakes: (
    <p>
      Memakai <code>cherry-pick</code> berulang kali untuk menyalin hampir semua commit dari satu
      branch. Itu tanda kamu seharusnya memakai <code>git merge</code> atau Pull Request biasa agar
      tidak menimbulkan duplikasi commit.
    </p>
  ),
  summary: (
    <p>
      <code>git cherry-pick</code> menyalin satu commit pilihan ke branch aktif tanpa menggabungkan
      seluruh branch. Pakai seperlunya, misalnya untuk hotfix mendesak.
    </p>
  ),
  exercise: (
    <>
      <p>
        Buat commit perbaikan kecil di branch <code>eksperimen</code>, catat hash pendeknya lewat{" "}
        <code>git log --oneline -n 1</code>, pindah ke <code>main</code>, lalu jalankan{" "}
        <code>git cherry-pick -x &lt;hash&gt;</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jalankan <code>git log -n 1</code> di branch{" "}
        <code>main</code> dan pastikan pesan commit mencantumkan keterangan{" "}
        <em>cherry picked from commit</em>.
      </p>
    </>
  ),
};
