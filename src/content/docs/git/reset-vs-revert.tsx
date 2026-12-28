import Link from "next/link";
import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const resetVsRevert: LessonContent = {
  title: "Membatalkan Commit: Reset vs Revert",
  seoTitle: "Git Reset vs Git Revert - Memilih Cara Undo Commit yang Aman",
  description:
    "Pahami beda reset (--soft, --mixed, --hard) dan revert supaya kamu tidak pernah salah menghapus pekerjaan atau merusak branch tim.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Membedakan tiga mode git reset: --soft, --mixed, dan --hard",
    "Memahami kenapa git revert wajib dipilih untuk commit yang sudah di-push ke branch bersama",
    "Mengetahui risiko data hilang sebelum menjalankan git reset --hard",
  ],
  explanation: (
    <>
      <p>
        Saat sebuah commit ternyata keliru, Git menyediakan dua alat utama dengan cara kerja yang
        bertolak belakang:
      </p>
      <ul>
        <li>
          <strong><code>git reset</code></strong> memundurkan penunjuk branch ke commit lama. Aman
          untuk commit lokal yang <strong>belum pernah di-push</strong>. Ada tiga mode:
          <ul>
            <li>
              <code>--soft HEAD~1</code>: commit dibatalkan, perubahan tetap di staging area.
            </li>
            <li>
              <code>--mixed HEAD~1</code> (bawaan): commit dibatalkan, perubahan kembali ke working
              directory (belum di-stage).
            </li>
            <li>
              <code>--hard HEAD~1</code>: commit dibatalkan <strong>dan seluruh perubahan file
              dihapus</strong>.
            </li>
          </ul>
        </li>
        <li>
          <strong><code>git revert &lt;hash&gt;</code></strong> tidak menghapus riwayat lama. Git
          membuat <em>commit baru</em> yang membalikkan isi commit bermasalah tersebut. Ini cara
          paling aman untuk commit yang <strong>sudah di-push</strong> ke GitHub.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Panduan singkat memilih reset atau revert",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "Commit salah", description: "Sudah di-push?" },
          { label: "Belum (lokal)", description: "Pakai git reset --soft" },
          { label: "Sudah (tim/GitHub)", description: "Pakai git revert" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# Aman untuk commit lokal terakhir (kode tetap tersimpan di staging)
$ git reset --soft HEAD~1

# Aman untuk commit yang sudah di-push (membuat commit pembalik baru)
$ git revert a1b2c3d

# PERINGATAN TINGGI: membuang commit DAN semua perubahan file!
# Cek git status & git log dulu sebelum menjalankan:
$ git reset --hard HEAD~1`,
  },
  output: {
    label: "output",
    code: `# Contoh output git revert:
[main 8c9d0e1] Revert "Menambah kode bermasalah"
 1 file changed, 1 insertion(+), 4 deletions(-)`,
  },
  tips: (
    <p>
      Mulai selalu dari opsi paling aman: <code>git revert</code> untuk branch bersama, atau{" "}
      <code>git reset --soft</code> untuk branch lokal. Jika telanjur menjalankan{" "}
      <code>reset --hard</code> pada commit yang sudah sempat di-commit, jangan panik dulu: pelajari{" "}
      <Link href="/docs/git/reflog">git reflog</Link> untuk memulihkannya.
    </p>
  ),
  commonMistakes: (
    <p>
      <strong>Peringatan:</strong> <code>git reset --hard</code> langsung menghapus perubahan di
      working directory yang belum di-commit secara permanen. Jangan pernah menjalankan perintah itu
      di folder proyek penting sebelum mengecek <code>git status</code> atau membuat branch cadangan
      (<code>git branch backup-sementara</code>).
    </p>
  ),
  summary: (
    <p>
      Gunakan <code>git revert</code> untuk membatalkan commit yang sudah dibagikan ke tim. Gunakan{" "}
      <code>git reset --soft</code> atau <code>--mixed</code> hanya pada commit lokal, dan perlakukan{" "}
      <code>--hard</code> dengan sangat hati-hati.
    </p>
  ),
  exercise: (
    <>
      <p>
        Di repo latihan, buat satu commit percobaan yang menambah baris komentar di{" "}
        <code>index.html</code>. Lalu batalkan dengan <code>git revert HEAD</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jalankan <code>git log --oneline -n 3</code>. Commit
        lama masih ada, tetapi muncul commit baru bertuliskan <code>Revert ...</code> dan isi{" "}
        <code>index.html</code> kembali seperti semula.
      </p>
    </>
  ),
};
