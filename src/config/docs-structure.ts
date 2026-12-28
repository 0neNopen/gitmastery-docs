export interface DocsSubGroup {
  title: string;
  slugs: string[];
}

export interface DocsCategory {
  slug: string;
  label: string;
  order: string[];
  /** Optional sidebar grouping so beginners can see stages clearly without altering route URLs. */
  subGroups: DocsSubGroup[];
}

export const docsStructure: DocsCategory[] = [
  {
    slug: "git",
    label: "Git",
    subGroups: [
      {
        title: "Git — Fondasi",
        slugs: [
          "introduction",
          "version-control",
          "installation",
          "configuration",
          "init",
          "add",
          "status",
          "commit",
          "gitignore",
        ],
      },
      {
        title: "Git — Harian & Cabang",
        slugs: ["log", "diff", "restore", "stash", "branch", "merge", "remote", "fetch"],
      },
      {
        title: "Git — Lanjut",
        slugs: [
          "rebase",
          "cherry-pick",
          "reset-vs-revert",
          "reflog",
          "blame-bisect",
          "hooks",
          "worktree",
        ],
      },
    ],
    order: [
      "introduction",
      "version-control",
      "installation",
      "configuration",
      "init",
      "add",
      "status",
      "commit",
      "gitignore",
      "log",
      "diff",
      "restore",
      "stash",
      "branch",
      "merge",
      "remote",
      "fetch",
      "rebase",
      "cherry-pick",
      "reset-vs-revert",
      "reflog",
      "blame-bisect",
      "hooks",
      "worktree",
    ],
  },
  {
    slug: "github",
    label: "GitHub",
    subGroups: [
      {
        title: "GitHub — Dasar & Sinkron",
        slugs: ["introduction", "account", "authentication", "repository", "remote", "push", "pull", "clone"],
      },
      {
        title: "GitHub — Kolaborasi",
        slugs: [
          "fork-sync",
          "issues-labels",
          "pull-request",
          "code-review",
          "branch-protection",
          "tag-releases",
          "github-pages",
          "github-cli",
        ],
      },
      {
        title: "GitHub — Lanjut",
        slugs: ["github-actions"],
      },
    ],
    order: [
      "introduction",
      "account",
      "authentication",
      "repository",
      "remote",
      "push",
      "pull",
      "clone",
      "fork-sync",
      "issues-labels",
      "pull-request",
      "code-review",
      "branch-protection",
      "tag-releases",
      "github-pages",
      "github-cli",
      "github-actions",
    ],
  },
];

export function getDocsCategory(categorySlug: string): DocsCategory | undefined {
  return docsStructure.find((category) => category.slug === categorySlug);
}
