import { describe, expect, it } from "vitest";

import { getSidebarGroups } from "./get-sidebar-groups";

describe("getSidebarGroups", () => {
  const groups = getSidebarGroups();

  it("produces staged Git/GitHub groups plus tutorial, reference, FAQ, and troubleshooting", () => {
    expect(groups.map((group) => group.title)).toEqual([
      "Git — Fondasi",
      "Git — Harian & Cabang",
      "Git — Lanjut",
      "GitHub — Dasar & Sinkron",
      "GitHub — Kolaborasi",
      "GitHub — Lanjut",
      "Tutorial",
      "Referensi",
      "FAQ",
      "Troubleshooting",
    ]);
  });

  it("lists every registered lesson and reference article per group", () => {
    const byTitle = new Map(groups.map((g) => [g.title, g.items]));
    expect(byTitle.get("Git — Fondasi")).toHaveLength(9);
    expect(byTitle.get("Git — Harian & Cabang")).toHaveLength(8);
    expect(byTitle.get("Git — Lanjut")).toHaveLength(7);
    expect(byTitle.get("GitHub — Dasar & Sinkron")).toHaveLength(8);
    expect(byTitle.get("GitHub — Kolaborasi")).toHaveLength(8);
    expect(byTitle.get("GitHub — Lanjut")).toHaveLength(1);
    expect(byTitle.get("Tutorial")).toHaveLength(1);
    expect(byTitle.get("Referensi")).toHaveLength(3);
    expect(byTitle.get("FAQ")).toHaveLength(5);
    expect(byTitle.get("Troubleshooting")).toHaveLength(5);
  });

  it("builds valid internal hrefs and non-empty labels for every item", () => {
    for (const group of groups) {
      for (const item of group.items) {
        expect(item.href.startsWith("/")).toBe(true);
        expect(item.label.length).toBeGreaterThan(0);
      }
    }
  });

  it("starts Git and GitHub at their introductory lessons", () => {
    expect(groups[0]?.items[0]?.href).toBe("/docs/git/introduction");
    expect(groups[3]?.items[0]?.href).toBe("/docs/github/introduction");
  });
});
