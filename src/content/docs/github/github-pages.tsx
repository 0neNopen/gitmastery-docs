import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const githubPages: LessonContent = {
  title: "Deploy Situs Statis di GitHub Pages",
  seoTitle: "Cara Deploy Website Statis Gratis dengan GitHub Pages",
  description:
    "Publikasikan file HTML, CSS, JavaScript, atau hasil build statis langsung dari repositori GitHub ke alamat web publik gratis.",
  level: "Menengah",
  stage: 3,
  objectives: [
    "Mengetahui jenis proyek yang cocok di-host di GitHub Pages",
    "Bisa mengaktifkan publikasi dari branch main atau lewat GitHub Actions",
    "Tahu masalah umum path relatif dan file index.html saat deploy",
  ],
  explanation: (
    <>
      <p>
        <strong>GitHub Pages</strong> adalah layanan hosting statis gratis bawaan GitHub. Sangat
        cocok untuk portofolio, halaman dokumentasi, landing page, atau tugas HTML/CSS/JS yang
        tidak memerlukan server backend/database.
      </p>
      <p>Ada dua cara publikasi:</p>
      <ul>
        <li>
          <strong>Deploy from a branch:</strong> paling mudah untuk HTML/CSS/JS murni. Letakkan{" "}
          <code>index.html</code> di folder akar (atau <code>/docs</code>) branch <code>main</code>,
          lalu aktifkan di <strong>Settings → Pages</strong>.
        </li>
        <li>
          <strong>GitHub Actions:</strong> cocok untuk proyek React, Vite, atau Next.js export
          statis yang perlu langkah <code>npm run build</code> terlebih dahulu.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Alur sederhana menerbitkan situs statis dari repositori",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "index.html di main", description: "Push ke GitHub" },
          { label: "Settings → Pages", description: "Pilih sumber branch/Actions" },
          { label: "Build & Publish", description: "Otomatis oleh GitHub" },
          { label: "Situs Live", description: "username.github.io/repo" },
        ]}
      />
    ),
  },
  codeExample: {
    label: "bash",
    code: `# Pastikan file utama bernama index.html (huruf kecil semua) di folder akar repo
$ ls index.html

# Push perubahan terbaru ke main untuk memicu pembaruan Pages
$ git add index.html
$ git commit -m "feat: perbarui tampilan halaman utama"
$ git push origin main`,
  },
  output: {
    label: "output",
    code: `# Setelah 1-2 menit, situs aktif di alamat:
https://username.github.io/belajar-git/`,
  },
  tips: (
    <p>
      Gunakan path relatif seperti <code>./style.css</code> atau <code>./gambar.png</code> bukan{" "}
      <code>/style.css</code>. Karena alamat repo proyek memakai subpath{" "}
      <code>/nama-repo/</code>, path yang diawali garis miring tunggal sering mengarah ke alamat
      yang salah (404).
    </p>
  ),
  commonMistakes: (
    <p>
      Menamai file <code>Index.html</code> (huruf I kapital). Server Linux GitHub Pages peka huruf
      besar/kecil sehingga gagal menemukannya dan menampilkan 404. Pastikan selalu{" "}
      <code>index.html</code> huruf kecil semua.
    </p>
  ),
  summary: (
    <p>
      GitHub Pages menerbitkan website statis langsung dari repositori GitHub secara gratis.
      Pastikan file <code>index.html</code> berada di folder sumber dan gunakan path aset relatif.
    </p>
  ),
  exercise: (
    <>
      <p>
        Pada repo publik <code>belajar-git</code> di GitHub, buka{" "}
        <strong>Settings → Pages</strong>, pilih sumber <em>Deploy from a branch</em> pada{" "}
        <code>main</code> folder <code>/ (root)</code>, lalu simpan.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> tunggu sekitar 1 sampai 2 menit, muat ulang halaman
        Settings → Pages, lalu klik tautan <code>Your site is live at ...</code>.
      </p>
    </>
  ),
};
