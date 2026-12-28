import type { LessonContent } from "@/types/lesson";

export const branchProtection: LessonContent = {
  title: "Melindungi Branch (Branch Protection)",
  seoTitle: "Branch Protection Rules & Rulesets di GitHub",
  description:
    "Cegah force push, penghapusan branch utama, atau merge tanpa review menggunakan Rulesets dan Branch Protection di GitHub.",
  level: "Menengah",
  stage: 3,
  objectives: [
    "Memahami alasan branch main perlu dilindungi saat bekerja dalam tim",
    "Mengetahui aturan inti Branch Protection / Ruleset yang paling umum dipakai",
    "Mengerti kaitan antara Require status checks dan GitHub Actions",
  ],
  explanation: (
    <>
      <p>
        Satu perintah <code>git push --force</code> yang tidak sengaja ke branch <code>main</code>{" "}
        bisa menghapus riwayat kerja seluruh tim. <strong>Branch Protection Rules</strong> (atau
        generasi terbarunya, <strong>Repository Rulesets</strong>) mencegah kecelakaan tersebut di
        sisi server GitHub.
      </p>
      <p>Aturan perlindungan paling umum untuk branch <code>main</code>:</p>
      <ul>
        <li>
          <strong>Require a pull request before merging:</strong> melarang push langsung ke{" "}
          <code>main</code>; semua perubahan wajib lewat PR dan minimal 1 approval review.
        </li>
        <li>
          <strong>Require status checks to pass:</strong> tombol merge dikunci selama pengujian
          otomatis (misalnya build dan test di GitHub Actions) belum hijau.
        </li>
        <li>
          <strong>Block force pushes &amp; restrict deletions:</strong> mencegah penimpaan riwayat
          dan penghapusan branch utama.
        </li>
      </ul>
    </>
  ),
  codeExample: {
    label: "bash",
    code: `# Contoh alur kerja yang wajib dipakai saat main dilindungi:
$ git switch -c feat/update-readme
$ git add README.md
$ git commit -m "docs: perjelas panduan instalasi"
$ git push -u origin feat/update-readme

# Buka PR lewat gh atau web GitHub, tunggu review & status check hijau
$ gh pr create --fill`,
  },
  output: {
    label: "output",
    code: `Creating pull request for feat/update-readme into main
https://github.com/kamu/belajar-git/pull/3`,
  },
  tips: (
    <p>
      Untuk proyek baru di GitHub, gunakan menu <strong>Settings → Rules → Rulesets</strong>.
      Ruleset lebih fleksibel karena bisa diterapkan ke banyak branch sekaligus dan bisa dipakai
      untuk memblokir tag rilis agar tidak ikut berubah.
    </p>
  ),
  commonMistakes: (
    <p>
      Mengaktifkan syarat minimal 1 reviewer pada repo solo (pribadi) sehingga kamu sendiri tidak
      bisa me-merge PR karena GitHub melarang menyetujui PR buatan sendiri. Untuk proyek solo,
      cukup aktifkan <em>block force push</em> dan <em>required status checks</em>.
    </p>
  ),
  summary: (
    <p>
      Branch Protection dan Rulesets menjadi pagar pengaman utama di server GitHub agar{" "}
      <code>main</code> selalu bisa dibangun, lolos uji, dan aman dari force push tak sengaja.
    </p>
  ),
  exercise: (
    <>
      <p>
        Buka <strong>Settings → Rules → Rulesets</strong> pada repo latihan milikmu dan cek opsi
        perlindungan seperti <em>Restrict deletions</em> dan <em>Block force pushes</em> untuk
        branch bawaan (<code>main</code>).
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> jika aturan aktif, GitHub akan menolak percobaan push
        paksa atau hapus branch <code>main</code>.
      </p>
    </>
  ),
};
