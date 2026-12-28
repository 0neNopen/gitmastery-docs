import { glossaryEntries } from "@/content/reference/glossary";
import type { SearchDocument } from "@/types/search";

const GLOSSARY_KEYWORDS: Record<string, string[]> = {
  repository: ["repo", "repositori", "glossary", "glosarium"],
  "staging-area": ["staging", "index", "git add", "glosarium"],
  commit: ["snapshot", "simpan perubahan", "glosarium"],
  gitignore: [".gitignore", "ignore", "glosarium"],
  branch: ["cabang", "percabangan", "glosarium"],
  merge: ["gabung branch", "penggabungan", "glosarium"],
  stash: ["simpan sementara", "glosarium"],
  fork: ["salin repo", "open source", "glosarium"],
  head: ["pointer", "detached head", "glosarium"],
  remote: ["origin", "upstream", "server", "glosarium"],
  "ssh-key": ["ssh", "kunci ssh", "autentikasi", "glosarium"],
  "pull-request": ["pr", "code review", "glosarium"],
  tag: ["release", "semver", "versi", "glosarium"],
  rebase: ["linear", "squash", "glosarium"],
  reflog: ["recovery", "pulihkan commit", "glosarium"],
  worktree: ["multi branch", "glosarium"],
  "github-cli": ["gh", "cli", "glosarium"],
  "ci-cd": ["actions", "otomasi", "workflow", "glosarium"],
};

export const glossaryDocuments: SearchDocument[] = glossaryEntries.map((entry): SearchDocument => ({
  id: `glossary-${entry.slug}`,
  category: "Glossary",
  title: entry.term,
  description: entry.description,
  href: `/reference/glossary#term-${entry.slug}`,
  keywords: GLOSSARY_KEYWORDS[entry.slug],
}));
