import type { StoreApi } from "zustand";

import type { Survey, SurveySession } from "@/types/survey";

import { applyHandedOverAnswer } from "./applyHandedOverAnswer";
import { takeHandedOverAnswer } from "./takeHandedOverAnswer";

// Puts the answer handed over to a quiz, if there is one, into the store of
// its session, which writes the session to storage at once. Whether the
// session takes the answer is `applyHandedOverAnswer`'s call; the record is
// gone either way. The store is returned as it was handed in.
export const takeHandedOverAnswerInto = <Store extends StoreApi<SurveySession>>(
  store: Store,
  survey: Survey,
): Store => {
  const answerId = takeHandedOverAnswer(survey.projectId);

  if (answerId !== undefined) {
    store.setState(
      applyHandedOverAnswer(survey, store.getState(), answerId),
      true,
    );
  }

  return store;
};
