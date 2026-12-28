import type { SearchDocument } from "@/types/search";

export const lessonDocuments: SearchDocument[] = [
  {
    id: "page-curriculum",
    category: "Lesson",
    title: "Roadmap Belajar Git & GitHub",
    description:
      "Urutan belajar Git dan GitHub dalam 4 tahap dari Fondasi sampai Lanjut & Otomasi.",
    href: "/curriculum",
    keywords: ["roadmap", "kurikulum", "curriculum", "panduan", "urutan belajar", "alur belajar"],
  },
  {
    id: "page-cheat-sheet",
    category: "Lesson",
    title: "Direktori Perintah Git & GitHub CLI (gh)",
    description:
      "Katalog lengkap perintah Git dan gh dengan filter alat, level, dan kategori.",
    href: "/reference/cheat-sheet",
    keywords: ["cheat sheet", "cheatsheet", "daftar perintah", "direktori perintah", "referensi cepat", "command"],
  },
  {
    id: "page-glossary",
    category: "Lesson",
    title: "Glosarium Git & GitHub",
    description:
      "Kumpulan istilah penting dalam Git dan GitHub beserta definisi singkatnya.",
    href: "/reference/glossary",
    keywords: ["glossary", "glosarium", "kamus", "istilah", "definisi"],
  },
];
