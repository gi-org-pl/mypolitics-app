import { useEffect } from "react";

import type { Survey } from "@/types/survey";

import { dropStaleSurveyProgress } from "./dropStaleSurveyProgress";

// Checks the stored progress of a quiz against the quiz as soon as it is
// read. Nothing happens while there is no quiz.
export const useDropStaleSurveyProgress = (
  survey: Survey | undefined,
): void => {
  useEffect(() => {
    if (survey) dropStaleSurveyProgress(survey);
  }, [survey]);
};
