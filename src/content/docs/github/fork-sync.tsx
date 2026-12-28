import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const forkSync: LessonContent = {
  title: "Fork & Sinkronisasi Upstream",
  seoTitle: "Fork Repository GitHub dan Cara Sync dengan Upstream",
  description:
    "Salin repositori publik ke akun sendiri untuk berkontribusi lalu jaga agar fork kamu tetap sejajar dengan proyek asli.",
  level: "Menengah",
  stage: 3,
  objectives: [
    "Memahami fungsi remote origin dan remote upstream pada proyek fork",
    "Bisa menyalin (clone) fork ke lokal dan menambahkan remote upstream",
    "Bisa menyinkronkan branch main lokal dengan commit terbaru dari repo asli",
  ],
  explanation: (
    <>
      <p>
        Saat ingin berkontribusi ke proyek open source milik orang lain, kamu biasanya tidak punya
        akses push langsung ke repo tersebut. Solusinya adalah menekan tombol <strong>Fork</strong>{" "}
        di GitHub agar salinan repo masuk ke akun kamu sendiri.
      </p>
      <p>Dalam alur fork, ada dua nama remote standar:</p>
      <ul>
        <li>
          <code>origin</code>: menunjuk ke repo fork di <strong>akun GitHub kamu</strong>.
        </li>
        <li>
          <code>upstream</code>: menunjuk ke repo <strong>asli</strong> tempat kamu mengambil
          pembaruan terbaru.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Hubungan antara repo asli (upstream), fork kamu (origin), dan komputer lokal",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "upstream (repo asli)", description: "Sumber pembaruan" },
          { label: "git fetch upstream", description: "Ambil commit baru" },
          { label: "main lokal", description: "Merge perubahan" },
          { label: "origin (fork kamu)", description: "Push untuk sync" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# 1. Clone repo fork milik kamu
$ git clone https://github.com/kamu/nama-proyek.git
$ cd nama-proyek

# 2. Tambahkan remote upstream mengarah ke repo asli
$ git remote add upstream https://github.com/pemilik-asli/nama-proyek.git

# 3. Sinkronkan main kamu dengan upstream
$ git fetch upstream
$ git switch main
$ git merge upstream/main
$ git push origin main`,
  },
  output: {
    label: "output",
    code: `origin    https://github.com/kamu/nama-proyek.git (fetch)
origin    https://github.com/kamu/nama-proyek.git (push)
upstream  https://github.com/pemilik-asli/nama-proyek.git (fetch)
upstream  https://github.com/pemilik-asli/nama-proyek.git (push)`,
  },
  tips: (
    <p>
      Kamu juga bisa menyinkronkan fork dalam satu klik lewat tombol <strong>Sync fork</strong> di
      halaman GitHub, atau satu perintah lewat GitHub CLI: <code>gh repo sync</code>.
    </p>
  ),
  commonMistakes: (
    <p>
      Membuat commit perubahan langsung di branch <code>main</code> pada fork. Selalu buat branch
      fitur baru sebelum mengirim Pull Request agar <code>main</code> tetap mudah disinkronkan
      dengan <code>upstream/main</code>.
    </p>
  ),
  summary: (
    <p>
      Fork memungkinkan kamu berkontribusi tanpa izin tulis ke repo asli. Simpan alamat repo asli
      sebagai remote <code>upstream</code> agar fork kamu selalu mudah diperbarui.
    </p>
  ),
  exercise: (
    <>
      <p>
        Periksa daftar remote pada repo hasil fork (atau buat contoh repo percobaan) dengan{" "}
        <code>git remote -v</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> setelah menjalankan{" "}
        <code>git remote add upstream ...</code>, pastikan baik <code>origin</code> maupun{" "}
        <code>upstream</code> tampil lengkap untuk fetch dan push.
      </p>
    </>
  ),
};
