import { useEffect, useState } from "react";

import { FRESH_SAVE_MS } from "../SurveyInfo.constants";
import type { SavedNotice, SavedStatus } from "../SurveyInfo.types";

interface NoticeState extends SavedNotice {
  status: SavedStatus;
  count: number;
  told: readonly SavedStatus[]; // what a screen reader was told already
}

// What an answer changes for a moment: the save stands out after every one,
// and a screen reader is told of it once - that the answers are saved, or
// that they are not - and not again after the answers that follow. A quiz
// continued with answers in it says nothing until the next one.
export const useSavedNotice = (
  status: SavedStatus,
  count: number,
): SavedNotice => {
  const [state, setState] = useState<NoticeState>({
    status,
    count,
    told: [],
    isFresh: false,
  });

  if (state.status !== status || state.count !== count) {
    const isAnswered = count > state.count;
    const isNews = isAnswered && !state.told.includes(status);

    setState({
      status,
      count,
      told: isNews ? [...state.told, status] : state.told,
      isFresh: isAnswered && status === "saved",
      announced: isNews ? status : state.announced,
    });
  }

  useEffect(() => {
    if (!state.isFresh && !state.announced) return;

    const timer = setTimeout(
      () =>
        setState((current) => ({
          ...current,
          isFresh: false,
          announced: undefined,
        })),
      FRESH_SAVE_MS,
    );

    return () => clearTimeout(timer);
  }, [state]);

  return { isFresh: state.isFresh, announced: state.announced };
};
