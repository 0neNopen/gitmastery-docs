import { describe, expect, it } from "vitest";

import { docsRegistry } from "@/content/docs";
import { commandCategories } from "@/content/reference/commands-catalog";
import { faqRegistry } from "@/content/reference/faq";
import { glossaryEntries } from "@/content/reference/glossary";
import { searchIndex } from "@/content/search";
import { troubleshooting } from "@/content/troubleshooting";
import { tutorials } from "@/content/tutorials";
import { searchDocs } from "./search-docs";

function getValidHrefs(): Set<string> {
  const valid = new Set<string>([
    "/",
    "/curriculum",
    "/reference/cheat-sheet",
    "/reference/glossary",
    "/about",
    "/privacy",
    "/terms",
  ]);

  for (const [category, lessons] of Object.entries(docsRegistry)) {
    for (const slug of Object.keys(lessons)) {
      valid.add(`/docs/${category}/${slug}`);
    }
  }
  for (const cat of commandCategories) {
    valid.add(`/reference/cheat-sheet#${cat.slug}`);
  }
  for (const slug of Object.keys(tutorials)) {
    valid.add(`/tutorials/${slug}`);
  }
  for (const slug of Object.keys(faqRegistry)) {
    valid.add(`/reference/faq/${slug}`);
  }
  for (const slug of Object.keys(troubleshooting)) {
    valid.add(`/troubleshooting/${slug}`);
  }
  for (const entry of glossaryEntries) {
    valid.add(`/reference/glossary#term-${entry.slug}`);
  }

  return valid;
}

describe("searchIndex integrity", () => {
  it("contains no duplicate document IDs", () => {
    const ids = searchIndex.map((doc) => doc.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points every entry at a real, registered route or anchor", () => {
    const validHrefs = getValidHrefs();
    const broken = searchIndex.filter((doc) => !validHrefs.has(doc.href));
    expect(broken).toEqual([]);
  });

  it("finds real Stage 1-4 lessons and exact Git & gh commands", () => {
    expect(searchDocs("git rebase").some((d) => d.href === "/docs/git/rebase")).toBe(true);
    expect(searchDocs("gh pr create").some((d) => d.href === "/reference/cheat-sheet#gh-issue-pr")).toBe(true);
    expect(searchDocs("github actions").some((d) => d.href === "/docs/github/github-actions")).toBe(true);
    expect(searchDocs("branch protection").some((d) => d.href === "/docs/github/branch-protection")).toBe(true);
    expect(searchDocs("git reflog").some((d) => d.href === "/docs/git/reflog")).toBe(true);
    expect(searchDocs("git tidak-pernah-ada")).toEqual([]);
  });

  it("finds standalone pages and Indonesian FAQs", () => {
    expect(searchDocs("cheat sheet").some((d) => d.href === "/reference/cheat-sheet")).toBe(true);
    expect(searchDocs("roadmap").some((d) => d.href === "/curriculum")).toBe(true);
    expect(searchDocs("glosarium").some((d) => d.href === "/reference/glossary")).toBe(true);
    expect(searchDocs("perbedaan git github").some((d) => d.href === "/reference/faq/git-vs-github")).toBe(true);
    expect(searchDocs("merge conflict").some((d) => d.href === "/troubleshooting/merge-conflict")).toBe(true);
  });
});
