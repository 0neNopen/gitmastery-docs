import Link from "next/link";
import { WorkflowDiagram } from "@/components/lesson/WorkflowDiagram";
import type { LessonContent } from "@/types/lesson";

export const githubActions: LessonContent = {
  title: "Otomasi CI/CD dengan GitHub Actions",
  seoTitle: "Pengantar GitHub Actions - Workflow Build & Test Otomatis",
  description:
    "Otomatisasi pengecekan lint, build, dan unit test setiap kali kamu push atau membuka Pull Request menggunakan file YAML GitHub Actions.",
  level: "Lanjut",
  stage: 4,
  objectives: [
    "Memahami konsep Workflow, Event (on), Job, dan Step di GitHub Actions",
    "Bisa membaca dan membuat file .github/workflows/ci.yml sederhana",
    "Mengetahui praktik aman memakai secrets dan hak akses minimal (permissions)",
  ],
  explanation: (
    <>
      <p>
        <strong>GitHub Actions</strong> adalah layanan otomasi bawaan GitHub (CI/CD). Alih-alih
        menjalankan lint, test, dan build secara manual di komputer sebelum setiap merge, kamu
        cukup menyimpan file YAML di folder <code>.github/workflows/</code> agar GitHub
        menjalankannya otomatis di server bersih.
      </p>
      <p>Empat komponen utama dalam file workflow:</p>
      <ul>
        <li>
          <strong><code>on</code> (trigger):</strong> kejadian pemicu, misalnya setiap{" "}
          <code>push</code> atau <code>pull_request</code> ke <code>main</code>.
        </li>
        <li>
          <strong><code>jobs</code>:</strong> kelompok tugas yang berjalan di mesin virtual
          (<em>runner</em>), misalnya <code>ubuntu-latest</code>.
        </li>
        <li>
          <strong><code>steps</code>:</strong> urutan langkah dalam satu job, bisa memanggil action
          siap pakai (<code>uses</code>) atau perintah terminal (<code>run</code>).
        </li>
        <li>
          <strong><code>permissions</code> &amp; <code>secrets</code>:</strong> batasi izin token
          seminim mungkin (<code>contents: read</code>) dan simpan API key hanya di{" "}
          <strong>Settings → Secrets and variables → Actions</strong>.
        </li>
      </ul>
    </>
  ),
  diagram: {
    caption: "Alur otomatis setiap kali ada Pull Request baru",
    content: (
      <WorkflowDiagram
        steps={[
          { label: "push / pull_request", description: "Memicu event on" },
          { label: "Runner ubuntu-latest", description: "Mesin bersih" },
          { label: "lint, test & build", description: "Langkah berurutan" },
          { label: "Status Check", description: "Hijau = aman di-merge" },
        ]}
      />
    ),
  },
  codeExample: {
    label: ".github/workflows/ci.yml",
    code: `name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: Ambil kode repo
        uses: actions/checkout@v4

      - name: Siapkan Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependensi & jalankan uji
        run: |
          npm ci
          npm test
          npm run build`,
  },
  output: {
    label: "output",
    code: `✓ verify (ubuntu-latest)
  ✓ Ambil kode repo
  ✓ Siapkan Node.js
  ✓ Install dependensi & jalankan uji`,
  },
  tips: (
    <p>
      Setelah workflow berjalan hijau sekali, pasangkan dengan{" "}
      <Link href="/docs/github/branch-protection">Branch Protection</Link> agar PR tidak bisa di-merge
      sebelum status check <code>verify</code> selesai dan lulus.
    </p>
  ),
  commonMistakes: (
    <p>
      Salah indentasi spasi pada file YAML (gunakan selalu 2 spasi, jangan tab), atau menuliskan API
      key langsung di dalam file workflow alih-alih menyimpannya sebagai GitHub Secret.
    </p>
  ),
  summary: (
    <p>
      GitHub Actions menjalankan pengecekan otomatis tiap kali ada push atau PR. Mulai dari
      workflow CI sederhana (<code>checkout</code>, install, test, build) dengan izin minimal dan
      tanpa hardcode rahasia.
    </p>
  ),
  exercise: (
    <>
      <p>
        Buat file <code>.github/workflows/ci.yml</code> di repo proyek Node.js latihan kamu memakai
        contoh di atas (hapus baris perintah yang belum ada di <code>package.json</code>), lalu
        commit dan push ke GitHub.
      </p>
      <p>
        <strong>Cara cek berhasil:</strong> buka tab <strong>Actions</strong> di GitHub atau
        jalankan <code>gh run list</code>. Pastikan workflow muncul dan berakhir dengan tanda
        centang hijau.
      </p>
    </>
  ),
};
