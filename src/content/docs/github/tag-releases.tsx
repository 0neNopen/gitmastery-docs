import type { LessonContent } from "@/types/lesson";

export const tagReleases: LessonContent = {
  title: "Tag Versi & GitHub Releases",
  seoTitle: "Git Tag, SemVer, dan Cara Membuat GitHub Release",
  description:
    "Tandai versi penting proyek dengan Git tag berformat Semantic Versioning dan publikasikan catatan rilis resmi di GitHub Releases.",
  level: "Menengah",
  stage: 3,
  objectives: [
    "Membedakan lightweight tag dan annotated tag di Git",
    "Memahami format penomoran versi SemVer (MAJOR.MINOR.PATCH)",
    "Bisa mengirim tag ke GitHub dan membuat Release lengkap dengan catatan perubahan",
  ],
  explanation: (
    <>
      <p>
        Branch terus bergerak mengikuti commit baru, tetapi <strong>tag</strong> adalah penanda
        permanen yang menempel pada satu commit tertentu, cocok untuk menandai versi rilis seperti{" "}
        <code>v1.0.0</code> atau <code>v1.2.0</code>.
      </p>
      <p>Standar penomoran yang paling umum adalah <strong>Semantic Versioning (SemVer)</strong>:</p>
      <ul>
        <li>
          <strong>MAJOR</strong> (<code>2.0.0</code>): perubahan besar yang tidak kompatibel dengan
          versi lama.
        </li>
        <li>
          <strong>MINOR</strong> (<code>1.1.0</code>): fitur baru yang tetap aman untuk pengguna
          versi lama.
        </li>
        <li>
          <strong>PATCH</strong> (<code>1.0.1</code>): perbaikan bug kecil.
        </li>
      </ul>
      <p>
        Biasakan memakai <strong>annotated tag</strong> (<code>git tag -a</code>) karena menyimpan
        pesan rilis, nama pembuat, dan tanggal.
      </p>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# 1. Buat annotated tag di commit saat ini
$ git tag -a v1.0.0 -m "Rilis stabil pertama"

# 2. Lihat daftar tag lokal
$ git tag

# 3. Kirim tag ke GitHub (git push biasa TIDAK mengirim tag!)
$ git push origin v1.0.0

# Atau buat GitHub Release sekaligus catatan rilis otomatis dengan gh
$ gh release create v1.0.0 --generate-notes`,
  },
  output: {
    label: "output",
    code: `To https://github.com/kamu/belajar-git.git
 * [new tag]         v1.0.0 -> v1.0.0`,
  },
  tips: (
    <p>
      Opsi <code>--generate-notes</code> pada <code>gh release create</code> otomatis menyusun
      daftar Pull Request yang baru di-merge sejak tag rilis sebelumnya.
    </p>
  ),
  commonMistakes: (
    <p>
      Sudah membuat tag lokal dengan <code>git tag</code> lalu bingung tag tidak muncul di GitHub.
      Perintah <code>git push</code> biasa tidak ikut mengirim tag; kamu harus menyebut nama tagnya
      seperti <code>git push origin v1.0.0</code> (atau <code>--tags</code>).
    </p>
  ),
  summary: (
    <p>
      Gunakan annotated tag berformat SemVer untuk menandai versi proyek, kirim ke remote dengan{" "}
      <code>git push origin &lt;tag&gt;</code>, lalu lengkapi dengan halaman Releases di GitHub.
    </p>
  ),
  exercise: (
    <>
      <p>
        Di repo latihan, buat tag <code>v0.1.0</code> dengan pesan{" "}
        <code>&quot;Versi latihan pertama&quot;</code>, lalu periksa dengan{" "}
        <code>git show v0.1.0</code>.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> output menampilkan tipe <code>tag v0.1.0</code>, nama
        tagger, pesan tag, dan commit yang ditunjuk.
      </p>
    </>
  ),
};
