import type { LessonLevel } from "./lesson";

export type CommandTool = "git" | "gh";

export type CommandCategorySlug =
  | "setup"
  | "daily"
  | "inspect"
  | "branch"
  | "remote"
  | "undo"
  | "stash-tag"
  | "advanced"
  | "gh-auth-repo"
  | "gh-issue-pr"
  | "gh-actions-release"
  | "gh-misc";

export interface CommandEntry {
  id: string;
  tool: CommandTool;
  category: CommandCategorySlug;
  level: LessonLevel;
  command: string;
  description: string;
  example?: string;
  risky?: boolean;
  docHref?: string;
  keywords?: string[];
}

export interface CommandCategoryMeta {
  slug: CommandCategorySlug;
  tool: CommandTool;
  title: string;
  intro: string;
}

export interface CheatSheetRow {
  command: string;
  description: string;
  level?: LessonLevel;
  risky?: boolean;
  docHref?: string;
}

export interface CheatSheetSection {
  slug: string;
  title: string;
  intro: string;
  tool?: CommandTool;
  rows: CheatSheetRow[];
}
