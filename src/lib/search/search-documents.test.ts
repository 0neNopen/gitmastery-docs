import { describe, expect, it } from "vitest";

import type { SearchDocument } from "@/types/search";
import { searchDocuments } from "./search-documents";

const docs: SearchDocument[] = [
  {
    id: "git-init",
    category: "Command",
    title: "Membuat Repository",
    description: "Ubah folder proyek biasa menjadi repositori Git.",
    href: "/docs/git/init",
    keywords: ["init", "git init"],
  },
  {
    id: "faq-remote",
    category: "FAQ",
    title: "Apa itu Remote",
    description: "Penjelasan remote repository dan kaitannya dengan push.",
    href: "/reference/faq/remote",
  },
  {
    id: "cmd-rebase",
    category: "Command",
    title: "git rebase <branch>",
    description: "Pindahkan basis commit branch aktif ke ujung branch target.",
    href: "/reference/cheat-sheet#advanced",
    keywords: ["git rebase", "rebase"],
  },
];

const idsFor = (query: string) => searchDocuments(query, docs).map((doc) => doc.id);

describe("searchDocuments", () => {
  it("returns nothing for an empty or whitespace-only query", () => {
    expect(searchDocuments("", docs)).toEqual([]);
    expect(searchDocuments("   ", docs)).toEqual([]);
  });

  it("returns nothing when no document matches", () => {
    expect(idsFor("nonexistent")).toEqual([]);
  });

  it("requires all terms in a multi-word query to match (prevents unrelated partial matches)", () => {
    // "git" appears in git-init and cmd-rebase, NOT faq-remote.
    expect(idsFor("repository git")).toEqual(["git-init"]);
    expect(idsFor("git tidak-ada")).toEqual([]);
  });

  it("matches case-insensitively", () => {
    expect(idsFor("REPOSITORY")).toEqual(["git-init", "faq-remote"]);
  });

  it("ranks an exact title match above a substring match in another field", () => {
    expect(idsFor("remote")).toEqual(["faq-remote"]);
  });

  it("searches keywords as well as title and description", () => {
    expect(idsFor("init")).toEqual(["git-init"]);
  });

  it("prioritizes exact command matches first", () => {
    expect(idsFor("git rebase")[0]).toBe("cmd-rebase");
  });

  it("never returns more than the requested limit", () => {
    const many: SearchDocument[] = Array.from({ length: 12 }, (_, i) => ({
      id: `doc-${i}`,
      category: "Glossary" as const,
      title: `Istilah commit ${i}`,
      description: "Entri glosarium.",
      href: `/reference/glossary/${i}`,
    }));
    expect(searchDocuments("commit", many, 5)).toHaveLength(5);
  });
});
