import type { LessonContent } from "@/types/lesson";

export const gitignore: LessonContent = {
  title: "Mengabaikan File dengan .gitignore",
  seoTitle: "Cara Menggunakan .gitignore di Git",
  description:
    "Cegah file rahasia, folder build, dan dependensi besar ikut tersimpan ke repositori Git dengan aturan .gitignore.",
  level: "Pemula",
  stage: 1,
  objectives: [
    "Mengetahui jenis file yang tidak boleh masuk ke repositori Git",
    "Bisa menulis pola dasar di file .gitignore",
    "Tahu cara menghentikan pelacakan file yang telanjur masuk commit tanpa menghapus file di disk",
  ],
  explanation: (
    <>
      <p>
        Tidak semua file di folder proyek perlu dilacak oleh Git. File konfigurasi rahasia seperti{" "}
        <code>.env</code>, folder dependensi besar seperti <code>node_modules/</code>, dan hasil
        kompilasi seperti <code>dist/</code> sebaiknya diabaikan agar repositori tetap ringan dan
        aman.
      </p>
      <p>
        Cukup buat file teks bernama <code>.gitignore</code> di folder akar proyek kamu, lalu tulis
        satu pola per baris:
      </p>
      <ul>
        <li>
          <code>.env</code>: mengabaikan file <code>.env</code>.
        </li>
        <li>
          <code>node_modules/</code>: mengabaikan seluruh folder <code>node_modules</code>.
        </li>
        <li>
          <code>*.log</code>: mengabaikan semua file berakhiran <code>.log</code>.
        </li>
        <li>
          <code>!.env.example</code>: pengecualian agar file contoh <code>.env.example</code> tetap
          dilacak.
        </li>
      </ul>
      <p>
        Penting: <code>.gitignore</code> hanya berlaku untuk file yang <strong>belum</strong>{" "}
        dilacak Git. Jika sebuah file telanjur di-commit, hapus dari pelacakan Git dulu memakai{" "}
        <code>git rm --cached</code>.
      </p>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Contoh isi file .gitignore
# node_modules/
# .env
# .env.local
# dist/
# *.log

# Cek apakah sebuah file terabaikan oleh aturan .gitignore
$ git check-ignore -v .env

# Jika file .env telanjur ter-commit, hentikan pelacakan tanpa menghapus file lokal
$ git rm --cached .env
$ git commit -m "chore: berhenti melacak file .env"`,
  },
  output: {
    label: "output",
    code: `.gitignore:2:.env    .env`,
  },
  tips: (
    <p>
      Selalu buat <code>.gitignore</code> <strong>sebelum</strong> commit pertama kamu. Simpan juga
      file <code>.env.example</code> yang hanya berisi nama variabel tanpa nilai asli supaya rekan
      tim tahu konfigurasi apa yang dibutuhkan.
    </p>
  ),
  commonMistakes: (
    <p>
      Mengira menambahkan <code>.env</code> ke <code>.gitignore</code> otomatis menghapus password
      atau API key yang sudah pernah di-push ke GitHub. Jika kredensial rahasia telanjur masuk ke
      riwayat commit, segera <strong>ganti atau cabut (rotate)</strong> key tersebut di layanan
      terkait.
    </p>
  ),
  summary: (
    <p>
      File <code>.gitignore</code> menjaga repositori tetap bersih dari file sensitif, cache, dan
      hasil build. Gunakan <code>git check-ignore -v</code> untuk menguji aturan dan{" "}
      <code>git rm --cached</code> bila ada file yang telanjur dilacak.
    </p>
  ),
  exercise: (
    <>
      <p>
        Buat file <code>.gitignore</code> di folder <code>belajar-git</code> yang berisi baris{" "}
        <code>*.log</code> dan <code>.env</code>. Lalu buat file <code>debug.log</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jalankan <code>git status</code> dan{" "}
        <code>git check-ignore -v debug.log</code>. File <code>debug.log</code> tidak boleh muncul
        di daftar untracked files.
      </p>
    </>
  ),
};
