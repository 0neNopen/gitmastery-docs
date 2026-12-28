import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const rebase: LessonContent = {
  title: "Merapikan Riwayat dengan git rebase",
  seoTitle: "Git Rebase & Interactive Rebase - Panduan Lanjut Aman",
  description:
    "Pindahkan basis commit branch fitur ke ujung terbaru main atau rapikan daftar commit lokal dengan rebase interaktif.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Memahami beda tujuan git rebase dibandingkan git merge",
    "Bisa memperbarui branch fitur lokal dengan git rebase main",
    "Mengenal aturan emas rebase dan cara aman push dengan --force-with-lease",
  ],
  explanation: (
    <>
      <p>
        <code>git rebase</code> memindahkan pangkal (<em>base</em>) sebuah branch ke commit terbaru
        branch lain, dengan cara <strong>memutar ulang</strong> commit-commit kamu satu per satu di
        atas titik baru tersebut. Hasilnya adalah garis riwayat yang lurus dan bersih tanpa banyak
        merge commit kecil.
      </p>
      <p>
        Selain memperbarui branch fitur, <code>git rebase -i HEAD~3</code> (<em>interactive rebase</em>)
        juga berguna untuk merapikan tiga commit terakhir di lokal: menggabungkan commit kecil
        (<code>squash</code>), mengganti pesan (<code>reword</code>), atau mengurutkan ulang.
      </p>
      <p>
        <strong>Aturan emas rebase:</strong> jangan pernah menjalankan rebase pada branch publik
        yang dipakai bersama orang lain (seperti <code>main</code>). Karena rebase menulis ulang
        hash commit, branch bersama akan bentrok di komputer rekan tim.
      </p>
    </>
  ),
  diagram: {
    caption: "Alur memindahkan basis branch fitur ke ujung terbaru main",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "Branch fitur lokal", description: "Berbasis commit lama" },
          { label: "git rebase main", description: "Commit diputar ulang" },
          { label: "Atasi konflik bila ada", description: "Lalu rebase --continue" },
          { label: "Riwayat linear rapi", description: "Siap jadi Pull Request" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# 1. Pastikan info main terbaru sudah diambil
$ git fetch origin
$ git switch fitur-baru

# 2. Pindahkan basis fitur-baru ke ujung origin/main
$ git rebase origin/main

# Jika konflik: perbaiki file, git add, lalu lanjutkan
$ git rebase --continue

# Jika ingin membatalkan rebase dan kembali ke keadaan semula:
$ git rebase --abort

# Jika branch fitur pribadi ini sudah pernah di-push sebelumnya:
$ git push --force-with-lease`,
  },
  output: {
    label: "output",
    code: `Successfully rebased and updated refs/heads/fitur-baru.`,
  },
  tips: (
    <p>
      Saat terpaksa push ulang branch fitur pribadi sesudah rebase, selalu pilih{" "}
      <code>git push --force-with-lease</code> daripada <code>git push --force</code>. Opsi{" "}
      <code>--force-with-lease</code> akan menolak push bila ternyata ada commit baru dari orang
      lain di remote.
    </p>
  ),
  commonMistakes: (
    <p>
      Melakukan rebase pada branch <code>main</code> bersama, atau memakai <code>--force</code>{" "}
      biasa yang bisa menimpa pekerjaan rekan tim tanpa peringatan. Kalau bingung di tengah konflik
      rebase, jangan panik: jalankan <code>git rebase --abort</code> untuk kembali ke awal.
    </p>
  ),
  summary: (
    <p>
      <code>git rebase</code> merapikan riwayat commit menjadi lurus untuk branch fitur pribadi.
      Patuhi aturan emas: jangan rebase branch bersama, dan selalu pakai{" "}
      <code>--force-with-lease</code> bila perlu push ulang.
    </p>
  ),
  exercise: (
    <>
      <p>
        Di repo latihan lokal, buat dua commit di branch <code>fitur-rebase</code>, lalu tambahkan
        satu commit berbeda di <code>main</code>. Pindah ke <code>fitur-rebase</code> dan jalankan{" "}
        <code>git rebase main</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jalankan <code>git log --oneline --graph -n 6</code>.
        Commit <code>fitur-rebase</code> sekarang berada tepat di atas commit terbaru{" "}
        <code>main</code> dalam satu garis lurus.
      </p>
    </>
  ),
};
