import { gitDocs } from "@/content/docs/git";
import { githubDocs } from "@/content/docs/github";
import { commandCatalog } from "@/content/reference/commands-catalog";
import type { SearchDocument } from "@/types/search";

const GIT_LESSON_KEYWORDS: Record<string, string[]> = {
  "reset-vs-revert": ["git reset", "git revert", "reset --hard", "reset --soft", "undo commit"],
  "blame-bisect": ["git blame", "git bisect", "lacak bug"],
  "cherry-pick": ["git cherry-pick", "cherry pick"],
  gitignore: [".gitignore", "gitignore", "git check-ignore", "ignore file", "git rm --cached"],
  hooks: ["git hooks", "pre-commit", "commit-msg", "core.hookspath"],
  worktree: ["git worktree", "multi branch"],
  rebase: ["git rebase", "rebase -i", "interactive rebase", "force-with-lease"],
  reflog: ["git reflog", "pulihkan commit", "commit hilang"],
  stash: ["git stash", "stash pop", "stash list", "stash apply"],
  restore: ["git restore", "unstage", "restore --staged"],
  diff: ["git diff", "git show", "diff --staged"],
  fetch: ["git fetch", "fetch --prune", "fetch vs pull"],
  add: ["git add", "staging area", "git add -p"],
  merge: ["git merge", "fast-forward", "three-way merge", "merge --abort"],
};

const GITHUB_LESSON_KEYWORDS: Record<string, string[]> = {
  authentication: ["ssh", "ssh-keygen", "pat", "personal access token", "autentikasi"],
  "fork-sync": ["fork", "upstream", "sync fork", "git remote add upstream"],
  "issues-labels": ["issues", "labels", "milestone", "gh issue"],
  "code-review": ["code review", "squash and merge", "merge strategy", "approve pr"],
  "branch-protection": ["branch protection", "rulesets", "protect main", "required checks"],
  "tag-releases": ["git tag", "tag", "semver", "releases", "gh release"],
  "github-pages": ["github pages", "deploy statis", "pages"],
  "github-cli": ["github cli", "gh", "gh auth", "gh pr", "gh repo", "gh issue", "gh run"],
  "github-actions": ["github actions", "ci/cd", "ci", "cd", "workflow", "yaml", "actions"],
};

export const commandDocuments: SearchDocument[] = [
  ...Object.entries(gitDocs).map(([slug, lesson]): SearchDocument => {
    const plainSlug = slug.replace(/-/g, " ");
    return {
      id: `git-${slug}`,
      category: "Command",
      title: lesson.title,
      description: lesson.description,
      href: `/docs/git/${slug}`,
      keywords: Array.from(
        new Set([slug, plainSlug, `git ${plainSlug}`, ...(GIT_LESSON_KEYWORDS[slug] ?? [])])
      ),
    };
  }),
  ...Object.entries(githubDocs).map(([slug, lesson]): SearchDocument => {
    const plainSlug = slug.replace(/-/g, " ");
    return {
      id: `github-${slug}`,
      category: "GitHub",
      title: lesson.title,
      description: lesson.description,
      href: `/docs/github/${slug}`,
      keywords: Array.from(
        new Set([slug, plainSlug, `github ${plainSlug}`, ...(GITHUB_LESSON_KEYWORDS[slug] ?? [])])
      ),
    };
  }),
  // Every single command in the unified Git & gh catalog is directly searchable
  ...commandCatalog.map((entry): SearchDocument => {
    const baseCommand = entry.command.replace(/<[^>]+>|"[^"]*"/g, "").replace(/\s+/g, " ").trim();
    return {
      id: `cmd-${entry.id}`,
      category: "Command",
      title: entry.command,
      description: entry.description,
      href: `/reference/cheat-sheet#${entry.category}`,
      keywords: Array.from(
        new Set([
          entry.command,
          baseCommand,
          entry.tool,
          entry.category.replace(/-/g, " "),
          ...(entry.keywords ?? []),
        ])
      ),
    };
  }),
];
