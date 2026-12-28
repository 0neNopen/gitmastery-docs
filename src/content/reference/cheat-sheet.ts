import { commandCatalog, commandCategories } from "./commands-catalog";
import type { CheatSheetSection } from "@/types/cheat-sheet";

export const cheatSheetSections: CheatSheetSection[] = commandCategories.map((category) => ({
  slug: category.slug,
  title: category.title,
  intro: category.intro,
  tool: category.tool,
  rows: commandCatalog
    .filter((entry) => entry.category === category.slug)
    .map((entry) => ({
      command: entry.command,
      description: entry.description,
      level: entry.level,
      risky: entry.risky,
      docHref: entry.docHref,
    })),
}));
