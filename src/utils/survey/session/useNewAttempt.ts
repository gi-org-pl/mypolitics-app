import { useState } from "react";
import { NavigationType, useLocation, useNavigationType } from "react-router";

import type { Survey } from "@/types/survey";

import { startFinishedSurveyOver } from "./startFinishedSurveyOver";

// A taker who left the short results without opening the full result, and
// starts the quiz from a link, gets a new attempt. A reload and the back
// button of the browser still show them the short results they left.
//
// It is done once per opening of the page, before the questionnaire is
// drawn: a quiz read again on the same page, in another language, keeps the
// short results that are on screen.
export const useNewAttempt = (survey: Survey | undefined): void => {
  const { key } = useLocation();
  const isOpenedFromLink = useNavigationType() === NavigationType.Push;
  const [openedKey, setOpenedKey] = useState<string>();

  if (!survey || !isOpenedFromLink || openedKey === key) return;

  startFinishedSurveyOver(survey);
  setOpenedKey(key);
};
