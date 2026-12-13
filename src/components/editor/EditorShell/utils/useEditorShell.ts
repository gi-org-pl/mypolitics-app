import { useMemo } from "react";

import type { QuizDraft } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { useEditorTab } from "@/utils/editor/useEditorTab";
import { useExportDraft } from "@/utils/editor/useExportDraft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";
import { countIssuesByTab } from "@/utils/quiz-draft/validation/countIssuesByTab";
import { isReadyToSend } from "@/utils/quiz-draft/validation/isReadyToSend";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

import { useIssueJump } from "./useIssueJump";
import { useModerationPath } from "./useModerationPath";
import { useVersionTarget } from "./useVersionTarget";

// Everything the shell shows about the open draft, derived from it on every
// change, and what its controls do.
export const useEditorShell = () => {
  const {
    draft,
    status,
    error,
    apply,
    saveNow,
    reload,
    requestReview,
    withdraw,
    publishNewVersion,
    store,
  } = useEditorDraft();
  const exportDraft = useExportDraft();
  const [tab, setTab] = useEditorTab();
  const { jump, pending } = useIssueJump(tab, setTab);
  const issues = useMemo(() => validateQuizDraft(draft), [draft]);
  const lang = draft.languages.default;
  const moderationPath = useModerationPath(store, draft.id, draft.status);
  const version = useVersionTarget(store, draft);

  return {
    draft,
    tab,
    setTab,
    jump,
    pendingIssue: pending,
    issues,
    counts: countIssuesByTab(issues),
    blockingCount: issues.filter(({ blocking }) => blocking).length,
    isReady: isReadyToSend(issues),
    isReadOnly: draft.status !== "draft",
    saveStatus: status,
    error,
    moderationPath,
    title: readCopy(draft.copies, "title", lang, lang) ?? "",
    rename: (title: string) =>
      apply((each: QuizDraft) =>
        setCopyValue(each, { entity: "quiz" }, "title", lang, title),
      ),
    requestReview,
    withdraw,
    versionTarget: version.target,
    reloadVersionTarget: version.reload,
    publishNewVersion,
    retry: () => {
      void saveNow();
    },
    reload: () => {
      void reload();
    },
    exportDraft: () => {
      void exportDraft();
    },
  };
};
