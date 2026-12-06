import { useCallback, useEffect, useState } from "react";

import type { QuizDraftIssue, QuizDraftTab } from "@/types/quiz-draft";
import { focusEditorEntity } from "@/utils/editor/focusEditorEntity";

// Going to the place of an item of "Do uzupełnienia": its tab opens, and once
// that tab is drawn the place of its entity - or, for the quiz as a whole,
// the place marked with the issue's code - comes into view with the focus.
// Until then the item is `pending`, so the tab can show a place it hides.
export const useIssueJump = (
  tab: QuizDraftTab,
  setTab: (tab: QuizDraftTab) => void,
) => {
  const [pending, setPending] = useState<QuizDraftIssue>();

  useEffect(() => {
    if (!pending || pending.tab !== tab) return;

    focusEditorEntity(pending.entityId ?? pending.code);
    setPending(undefined);
  }, [pending, tab]);

  const jump = useCallback(
    (issue: QuizDraftIssue) => {
      setTab(issue.tab);
      setPending(issue);
    },
    [setTab],
  );

  return { jump, pending };
};
