import Link from "next/link";
import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const merge: LessonContent = {
  title: "Menggabungkan Branch & Konflik",
  seoTitle: "Git Merge - Fast-Forward, Three-Way Merge, dan Konflik",
  description:
    "Gabungkan pekerjaan dari branch fitur ke branch utama, pahami jenis merge, dan kenali cara aman menangani merge conflict.",
  level: "Menengah",
  stage: 2,
  objectives: [
    "Bisa menggabungkan branch fitur ke branch tujuan menggunakan git merge",
    "Memahami perbedaan fast-forward merge dan three-way merge",
    "Tahu langkah dasar membaca dan menyelesaikan merge conflict atau membatalkannya",
  ],
  explanation: (
    <>
      <p>
        Setelah fitur di branch terpisah selesai diuji, saatnya menyatukannya kembali ke branch
        utama (<code>main</code>) dengan perintah <code>git merge</code>. Selalu pastikan kamu{" "}
        <strong>berada di branch tujuan</strong> sebelum menjalankan merge.
      </p>
      <p>Ada dua pola merge yang paling sering muncul:</p>
      <ul>
        <li>
          <strong>Fast-forward:</strong> terjadi bila <code>main</code> belum punya commit baru
          sejak kamu membuat branch fitur. Git cukup memajukan penunjuk <code>main</code> ke ujung
          branch fitur.
        </li>
        <li>
          <strong>Three-way merge:</strong> terjadi bila <code>main</code> dan branch fitur
          sama-sama punya commit baru. Git membuat satu <em>merge commit</em> untuk menyatukan kedua
          riwayat.
        </li>
      </ul>
      <p>
        Jika kedua branch mengubah baris yang sama pada file yang sama, Git akan berhenti dan
        menandai <strong>merge conflict</strong> dengan penanda <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>,{" "}
        <code>=======</code>, dan <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>. Buka file tersebut,
        pilih atau gabungkan versi yang benar, hapus ketiga penanda itu, lalu jalankan{" "}
        <code>git add</code> dan <code>git commit</code>. Untuk panduan kasus lengkapnya, buka{" "}
        <Link href="/troubleshooting/merge-conflict">Troubleshooting Merge Conflict</Link>.
      </p>
    </>
  ),
  diagram: {
    caption: "Alur penggabungan branch fitur ke branch main",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "git switch main", description: "Pindah ke branch tujuan" },
          { label: "git merge fitur-baru", description: "Satukan riwayat" },
          { label: "Selesaikan konflik", description: "Hanya jika ada bentrok" },
          { label: "main terbaru", description: "Siap diuji atau di-push" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# 1. Pindah ke branch tujuan
$ git switch main

# 2. Gabungkan branch fitur
$ git merge fitur-baru

# Jika terjadi konflik dan kamu ingin membatalkan merge dulu:
$ git merge --abort

# Setelah semua konflik diperbaiki manual:
$ git add index.html
$ git commit`,
  },
  output: {
    label: "output",
    code: `Updating a1b2c3d..e4f5g6h
Fast-forward
 index.html | 5 +++++
 1 file changed, 5 insertions(+)`,
  },
  tips: (
    <p>
      Setelah merge berhasil dan kamu sudah tidak membutuhkan branch fitur lokal, hapus dengan{" "}
      <code>git branch -d fitur-baru</code>. Flag huruf kecil <code>-d</code> aman karena Git
      menolak menghapus branch yang belum tergabung.
    </p>
  ),
  commonMistakes: (
    <p>
      Menjalankan <code>git merge</code> saat masih berada di branch fitur, atau langsung commit
      padahal penanda <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> belum dihapus dari kode. Selalu
      periksa <code>git status</code> dan jalankan aplikasi kamu setelah merge.
    </p>
  ),
  summary: (
    <p>
      <code>git merge</code> menyatukan commit dari satu branch ke branch aktif saat ini. Pahami
      kondisi fast-forward vs three-way merge, dan ingat <code>git merge --abort</code> kalau kamu
      ingin mundur dengan aman saat konflik.
    </p>
  ),
  exercise: (
    <>
      <p>
        Buat branch <code>coba-fitur</code>, ubah satu baris di <code>index.html</code> lalu commit.
        Kembali ke <code>main</code> dan jalankan <code>git merge coba-fitur</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jalankan <code>git log --oneline --graph -n 5</code> dan
        pastikan commit dari <code>coba-fitur</code> sudah berada di jalur <code>main</code>.
      </p>
    </>
  ),
};
