import { useEffect, useMemo, useState } from "react";

import type { QuizDraft } from "@/types/quiz-draft";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { useEditorTab } from "@/utils/editor/useEditorTab";
import { useExportDraft } from "@/utils/editor/useExportDraft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";
import { countIssuesByTab } from "@/utils/quiz-draft/validation/countIssuesByTab";
import { isReadyToSend } from "@/utils/quiz-draft/validation/isReadyToSend";
import { toReviewIssues } from "@/utils/quiz-draft/validation/toReviewIssues";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

import { useIssueJump } from "./useIssueJump";
import { useModerationPath } from "./useModerationPath";
import { useVersionTarget } from "./useVersionTarget";

// Everything the shell shows about the open draft, derived from it on every
// change, and what its controls do. The to-do list holds what the draft
// lacks, then what the API found at the last send.
export const useEditorShell = () => {
  const {
    draft,
    status,
    error,
    accountStatus,
    retryAccount,
    reviewProblems,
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

  useEffect(() => {
    sendPosthogOnce(draft.id, "editor_tab_opened", { tab });
  }, [draft.id, tab]);

  const issues = useMemo(
    () => [...validateQuizDraft(draft), ...toReviewIssues(reviewProblems)],
    [draft, reviewProblems],
  );
  const lang = draft.languages.default;
  const moderationPath = useModerationPath(store, draft.id, draft.status);
  const version = useVersionTarget(store, draft);
  // The stored draft, or the account's version, could not be read on the
  // conflict's reload: the modal stays and says so.
  const [isReloadFailed, setIsReloadFailed] = useState(false);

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
    accountStatus,
    retryAccount,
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
    isReloadFailed,
    reload: () => {
      setIsReloadFailed(false);
      void reload().then(
        (isLoaded) => setIsReloadFailed(!isLoaded),
        () => setIsReloadFailed(true),
      );
    },
    exportDraft: () => {
      void exportDraft();
    },
  };
};
