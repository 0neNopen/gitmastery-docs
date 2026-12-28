import Link from "next/link";
import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const authentication: LessonContent = {
  title: "Autentikasi SSH & Token (PAT)",
  seoTitle: "Autentikasi GitHub - Setup SSH Key dan Personal Access Token",
  description:
    "Siapkan koneksi aman ke GitHub tanpa ditolak password dengan SSH key atau Personal Access Token (PAT).",
  level: "Menengah",
  stage: 2,
  objectives: [
    "Memahami kenapa GitHub tidak lagi menerima password akun untuk git push lewat HTTPS",
    "Bisa membuat SSH key ed25519 dan mengujinya ke GitHub",
    "Mengetahui cara aman menyimpan Personal Access Token (PAT) atau memakai gh auth login",
  ],
  explanation: (
    <>
      <p>
        Sejak lama GitHub menonaktifkan login memakai password akun biasa saat kamu menjalankan{" "}
        <code>git push</code> atau <code>git pull</code> lewat HTTPS. Untuk membuktikan identitas
        secara aman, ada dua metode utama:
      </p>
      <ul>
        <li>
          <strong>SSH Key (disarankan untuk pemakaian harian):</strong> kamu menyimpan kunci privat
          di komputer sendiri dan menaruh kunci publiknya di pengaturan GitHub. Setelah terpasang,
          push dan pull berjalan otomatis tanpa mengetik token lagi.
        </li>
        <li>
          <strong>HTTPS + Personal Access Token (PAT):</strong> pakai{" "}
          <em>fine-grained token</em> dengan izin minimal (hanya repo yang diperlukan) dan batas
          masa berlaku. Simpan lewat Credential Manager atau <code>gh auth login</code>.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Alur pengaturan SSH key untuk terhubung ke GitHub",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "ssh-keygen", description: "Buat pasangan kunci lokal" },
          { label: "Salin .pub", description: "Kunci publik saja" },
          { label: "Tempel di GitHub", description: "Settings → SSH keys" },
          { label: "ssh -T git@github.com", description: "Uji koneksi berhasil" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# 1. Buat SSH key baru dengan algoritma modern ed25519
$ ssh-keygen -t ed25519 -C "email@example.com"

# 2. Tampilkan kunci PUBLIK (bukan file tanpa .pub!) untuk disalin ke GitHub
$ cat ~/.ssh/id_ed25519.pub

# 3. Uji koneksi ke GitHub
$ ssh -T git@github.com

# 4. Ubah remote repo dari HTTPS ke SSH (opsional)
$ git remote set-url origin git@github.com:username/belajar-git.git`,
  },
  output: {
    label: "output",
    code: `Hi username! You've successfully authenticated, but GitHub does not provide shell access.`,
  },
  tips: (
    <p>
      Kalau kamu lebih nyaman memakai HTTPS, cara paling rapi adalah menjalankan{" "}
      <code>gh auth login</code> lewat <Link href="/docs/github/github-cli">GitHub CLI</Link> agar token
      dikelola otomatis oleh sistem operasi.
    </p>
  ),
  commonMistakes: (
    <p>
      <strong>Peringatan keamanan:</strong> jangan pernah membagikan atau mengunggah isi file{" "}
      <strong>kunci privat</strong> (<code>id_ed25519</code> tanpa akhiran <code>.pub</code>) maupun
      menempel token PAT di kode proyek. Yang disalin ke GitHub hanya file <code>.pub</code>.
    </p>
  ),
  summary: (
    <p>
      Gunakan SSH key (<code>ed25519</code>) atau <em>fine-grained</em> PAT untuk autentikasi Git ke
      GitHub. Verifikasi koneksi SSH dengan <code>ssh -T git@github.com</code> dan jaga kunci privat
      tetap rahasia.
    </p>
  ),
  exercise: (
    <>
      <p>
        Jalankan <code>ssh -T git@github.com</code> di terminal untuk mengecek apakah komputermu
        sudah terhubung ke GitHub lewat SSH. Jika belum, buat kunci <code>ed25519</code> dan
        tambahkan kunci <code>.pub</code>-nya ke akun GitHub kamu.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> output menampilkan sapaan{" "}
        <code>Hi &lt;username&gt;! You&apos;ve successfully authenticated</code>.
      </p>
    </>
  ),
};
