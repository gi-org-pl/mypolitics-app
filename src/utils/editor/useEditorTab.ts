import { useCallback } from "react";
import { useSearchParams } from "react-router";

import { EDITOR_TAB_PARAM, EDITOR_TABS } from "@/constants/editor";
import type { QuizDraftTab } from "@/types/quiz-draft";

// The editor's open tab, kept in the address as `?tab=`: Podstawy when the
// address names none or one the editor does not have. Changing the tab
// replaces the address instead of adding a step to the history.
export const useEditorTab = (): [QuizDraftTab, (tab: QuizDraftTab) => void] => {
  const [params, setParams] = useSearchParams();
  const named = params.get(EDITOR_TAB_PARAM);
  const tab = EDITOR_TABS.find((each) => each === named) ?? "basics";

  const setTab = useCallback(
    (next: QuizDraftTab) => {
      setParams(
        (current) => {
          const updated = new URLSearchParams(current);

          updated.set(EDITOR_TAB_PARAM, next);

          return updated;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  return [tab, setTab];
};
