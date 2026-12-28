import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const codeReview: LessonContent = {
  title: "Code Review & Strategi Merge PR",
  seoTitle: "Code Review GitHub & Beda Merge Commit, Squash, Rebase",
  description:
    "Pelajari cara meninjau perubahan Pull Request dengan konstruktif serta memilih antara Merge Commit, Squash and Merge, dan Rebase and Merge.",
  level: "Menengah",
  stage: 3,
  objectives: [
    "Bisa memberi komentar, suggestion kode, Approve, atau Request Changes di PR",
    "Memahami perbedaan tiga strategi merge di GitHub: Merge commit, Squash, dan Rebase",
    "Menjaga diskusi code review tetap fokus pada kode dan mudah dipahami",
  ],
  explanation: (
    <>
      <p>
        <strong>Code review</strong> adalah tahap pemeriksaan kode oleh rekan tim sebelum Pull
        Request digabungkan ke branch utama. Tujuannya menangkap bug sejak awal, menjaga kualitas
        kode tetap seragam, dan saling berbagi pengetahuan.
      </p>
      <p>Di tab <em>Files changed</em> pada PR GitHub, ada tiga jenis keputusan review:</p>
      <ul>
        <li>
          <strong>Comment:</strong> memberi catatan atau pertanyaan tanpa memblokir merge.
        </li>
        <li>
          <strong>Approve:</strong> menyetujui perubahan karena dinilai aman untuk di-merge.
        </li>
        <li>
          <strong>Request changes:</strong> meminta perbaikan penting terlebih dahulu sebelum PR
          boleh di-merge.
        </li>
      </ul>
      <p>Saat PR siap digabungkan, GitHub menyediakan tiga strategi:</p>
      <ul>
        <li>
          <strong>Create a merge commit:</strong> menyimpan seluruh commit PR ditambah satu merge
          commit penanda.
        </li>
        <li>
          <strong>Squash and merge:</strong> merangkum semua commit kecil di PR menjadi satu commit
          rapi di <code>main</code>.
        </li>
        <li>
          <strong>Rebase and merge:</strong> memindahkan commit PR satu per satu ke atas{" "}
          <code>main</code> tanpa merge commit.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Alur peninjauan kode sebelum digabungkan ke branch utama",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "PR Dibuka", description: "Diff & deskripsi siap" },
          { label: "Review Tim", description: "Comment / Request changes" },
          { label: "Perbaikan & Cek CI", description: "Push commit tambahan" },
          { label: "Approve & Merge", description: "Squash / Merge / Rebase" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# Tinjau diff PR nomor 7 langsung di terminal dengan gh
$ gh pr diff 7

# Setujui PR nomor 7 dengan komentar singkat
$ gh pr review 7 --approve --body "Struktur rapi dan pengujian lulus."

# Gabungkan PR memakai Squash and merge lalu hapus branch
$ gh pr merge 7 --squash --delete-branch`,
  },
  output: {
    label: "output",
    code: `✓ Approved pull request #7
✓ Squashed and merged pull request #7 (feat: tambah validasi form)
✓ Deleted branch feat/validasi-form`,
  },
  tips: (
    <p>
      Saat menulis komentar review, fokuskan pada <strong>perilaku kode dan alasannya</strong>,
      bukan mengkritik pribadi. Contoh: &ldquo;Fungsi ini bisa error kalau input kosong, bagaimana
      kalau ditambah pengecekan awal?&rdquo;
    </p>
  ),
  commonMistakes: (
    <p>
      Menekan tombol Approve tanpa benar-benar membaca tab <em>Files changed</em>, atau menggabungkan
      perubahan besar ratusan baris dalam satu PR sehingga susah diperiksa secara teliti.
    </p>
  ),
  summary: (
    <p>
      Code review menjaga kualitas bersama sebelum kode masuk ke <code>main</code>. Pilih{" "}
      <em>Squash and merge</em> untuk riwayat utama yang ringkas, atau <em>Merge commit</em> bila
      tim ingin menyimpan riwayat tiap commit fitur secara utuh.
    </p>
  ),
  exercise: (
    <>
      <p>
        Pada PR latihan di repo GitHub kamu, buka tab <strong>Files changed</strong>, klik tanda{" "}
        <code>+</code> di salah satu baris kode, lalu tinggalkan satu komentar catatan perbaikan atau
        penjelasan.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> komentar kamu tampil di tab <em>Conversation</em> dan
        terkait langsung ke baris kode yang dipilih.
      </p>
    </>
  ),
};
