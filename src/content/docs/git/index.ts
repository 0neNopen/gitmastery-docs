import { introduction } from "./introduction";
import { versionControl } from "./version-control";
import { installation } from "./installation";
import { configuration } from "./configuration";
import { init } from "./init";
import { add } from "./add";
import { status } from "./status";
import { commit } from "./commit";
import { gitignore } from "./gitignore";
import { log } from "./log";
import { diff } from "./diff";
import { restore } from "./restore";
import { stash } from "./stash";
import { branch } from "./branch";
import { merge } from "./merge";
import { remote } from "./remote";
import { fetch } from "./fetch";
import { rebase } from "./rebase";
import { cherryPick } from "./cherry-pick";
import { resetVsRevert } from "./reset-vs-revert";
import { reflog } from "./reflog";
import { blameBisect } from "./blame-bisect";
import { hooks } from "./hooks";
import { worktree } from "./worktree";
import type { LessonContent } from "@/types/lesson";

export const gitDocs: Record<string, LessonContent> = {
  introduction,
  "version-control": versionControl,
  installation,
  configuration,
  init,
  add,
  status,
  commit,
  gitignore,
  log,
  diff,
  restore,
  stash,
  branch,
  merge,
  remote,
  fetch,
  rebase,
  "cherry-pick": cherryPick,
  "reset-vs-revert": resetVsRevert,
  reflog,
  "blame-bisect": blameBisect,
  hooks,
  worktree,
};
