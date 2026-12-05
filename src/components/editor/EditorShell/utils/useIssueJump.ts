import { useCallback, useEffect, useState } from "react";

import type { QuizDraftIssue, QuizDraftTab } from "@/types/quiz-draft";
import { focusEditorEntity } from "@/utils/editor/focusEditorEntity";

interface Jump {
  tab: QuizDraftTab;
  target: string;
}

// Going to the place of an item of "Do uzupełnienia": its tab opens, and once
// that tab is drawn the place of its entity - or, for the quiz as a whole,
// the place marked with the issue's code - comes into view with the focus.
export const useIssueJump = (
  tab: QuizDraftTab,
  setTab: (tab: QuizDraftTab) => void,
) => {
  const [jump, setJump] = useState<Jump>();

  useEffect(() => {
    if (!jump || jump.tab !== tab) return;

    focusEditorEntity(jump.target);
    setJump(undefined);
  }, [jump, tab]);

  return useCallback(
    (issue: QuizDraftIssue) => {
      setTab(issue.tab);
      setJump({ tab: issue.tab, target: issue.entityId ?? issue.code });
    },
    [setTab],
  );
};
