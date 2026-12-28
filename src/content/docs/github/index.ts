import { introduction } from "./introduction";
import { account } from "./account";
import { authentication } from "./authentication";
import { repository } from "./repository";
import { remote } from "./remote";
import { push } from "./push";
import { pull } from "./pull";
import { clone } from "./clone";
import { forkSync } from "./fork-sync";
import { issuesLabels } from "./issues-labels";
import { pullRequest } from "./pull-request";
import { codeReview } from "./code-review";
import { branchProtection } from "./branch-protection";
import { tagReleases } from "./tag-releases";
import { githubPages } from "./github-pages";
import { githubCli } from "./github-cli";
import { githubActions } from "./github-actions";
import type { LessonContent } from "@/types/lesson";

export const githubDocs: Record<string, LessonContent> = {
  introduction,
  account,
  authentication,
  repository,
  remote,
  push,
  pull,
  clone,
  "fork-sync": forkSync,
  "issues-labels": issuesLabels,
  "pull-request": pullRequest,
  "code-review": codeReview,
  "branch-protection": branchProtection,
  "tag-releases": tagReleases,
  "github-pages": githubPages,
  "github-cli": githubCli,
  "github-actions": githubActions,
};
