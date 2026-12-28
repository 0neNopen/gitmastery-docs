import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const add: LessonContent = {
  title: "Staging Area dengan git add",
  seoTitle: "Git Add - Memilih Perubahan ke Staging Area",
  description:
    "Pelajari cara memilih perubahan spesifik ke staging area sebelum di-commit agar riwayat proyek tetap bersih dan fokus.",
  level: "Pemula",
  stage: 1,
  objectives: [
    "Memahami kenapa Git memisahkan working directory dan staging area",
    "Bisa menambahkan file tertentu, semua perubahan, atau sebagian baris (patch) dengan git add",
    "Tahu cara memeriksa bahwa file yang masuk staging sudah benar sebelum commit",
  ],
  explanation: (
    <>
      <p>
        Perintah <code>git add</code> tidak langsung menyimpan riwayat ke repositori. Tugasnya
        adalah menaruh perubahan yang kamu pilih ke dalam <strong>staging area</strong> (sering
        disebut <em>index</em>), yaitu daftar file yang siap masuk ke commit berikutnya.
      </p>
      <p>
        Dengan staging area, kamu bisa mengubah lima file sekaligus tetapi tetap membuat dua commit
        yang rapi dan terpisah, misalnya satu commit untuk fitur menu dan satu lagi untuk perbaikan
        warna tombol.
      </p>
      <ul>
        <li>
          <code>git add index.html</code>: memasukkan satu file spesifik ke staging area.
        </li>
        <li>
          <code>git add src/</code>: memasukkan semua perubahan di dalam folder <code>src/</code>.
        </li>
        <li>
          <code>git add .</code>: memasukkan seluruh file baru, diubah, dan dihapus di folder saat
          ini ke staging area.
        </li>
        <li>
          <code>git add -p</code>: mode interaktif (<em>patch</em>) untuk memilih hanya baris kode
          tertentu dari satu file.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Alur pemilihan perubahan sebelum dikunci ke commit",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "Working Directory", description: "File diedit" },
          { label: "git add", description: "Pilih perubahan" },
          { label: "Staging Area", description: "Siap di-commit" },
          { label: "git commit", description: "Tercatat permanen" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# Tambah satu file saja
$ git add index.html

# Tambah sebagian perubahan dalam satu file (interaktif)
$ git add -p index.html

# Cek file apa saja yang sudah masuk staging area
$ git status`,
  },
  output: {
    label: "output",
    code: `On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        modified:   index.html`,
  },
  tips: (
    <p>
      Biasakan menjalankan <code>git status</code> sebelum dan sesudah <code>git add</code>. Kalau
      sebuah file tidak sengaja ikut masuk ke staging, keluarkan dengan{" "}
      <code>git restore --staged nama-file</code> tanpa menghapus isi perubahanmu.
    </p>
  ),
  commonMistakes: (
    <p>
      Selalu mengetik <code>git add .</code> tanpa memeriksa daftar file terlebih dahulu. Cara ini
      rawan ikut memasukkan file rahasia seperti <code>.env</code> atau file sementara ke riwayat
      commit.
    </p>
  ),
  summary: (
    <p>
      <code>git add</code> memilih perubahan mana yang akan masuk ke commit berikutnya. Gunakan nama
      file spesifik atau <code>-p</code> agar setiap commit tetap fokus pada satu tujuan.
    </p>
  ),
  exercise: (
    <>
      <p>
        Di folder <code>belajar-git</code>, buat dua file baru: <code>catatan.txt</code> dan{" "}
        <code>todo.txt</code>. Masukkan <strong>hanya</strong> <code>catatan.txt</code> ke staging
        area.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jalankan <code>git status</code>. Pastikan{" "}
        <code>catatan.txt</code> berwarna hijau di bawah <em>Changes to be committed</em>, sementara{" "}
        <code>todo.txt</code> masih merah di bawah <em>Untracked files</em>.
      </p>
    </>
  ),
};
