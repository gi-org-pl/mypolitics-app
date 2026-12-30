import { getTemporaryResultModuleKey } from "@/services/api/temporary-quiz-data";
import type { QuizOrientation } from "@/types/orientation";
import type { ResultModule } from "@/types/results";

import { getOwnResultModules } from "./getOwnResultModules";
import { readResultModules } from "./readResultModules";

// The result modules of a survey: the list the API sends, or the one the app
// keeps for that very survey while the API's holds no record that can be
// placed. Both are read with `readResultModules`, so one set of rules serves
// them. The `orientations` are those of the version that is read.
export const readSurveyResultModules = (
  response: unknown,
  { surveyId, language }: { surveyId: string; language: string },
  known: Parameters<typeof readResultModules>[1],
  orientations?: QuizOrientation[],
): ResultModule[] => {
  const ownKey = getTemporaryResultModuleKey(surveyId);
  const sent = readResultModules(response, known);
  const modules =
    sent.length > 0
      ? sent
      : readResultModules(
          getOwnResultModules(ownKey, language, orientations),
          known,
        );
  return modules;
};
