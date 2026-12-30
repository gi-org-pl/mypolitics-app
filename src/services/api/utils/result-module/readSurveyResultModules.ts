import { QUIZ_COMPARE_LABELS } from "@/constants/result-modules";
import { getTemporaryResultModuleKey } from "@/services/api/temporary-quiz-data";
import type { QuizOrientation } from "@/types/orientation";
import type { ResultModule } from "@/types/results";
import { pickTranslation } from "@/utils/text/pickTranslation";

import { addCompareLabel } from "./addCompareLabel";
import { getOwnResultModules } from "./getOwnResultModules";
import { readResultModules } from "./readResultModules";

// The result modules of a survey: the list the API sends, or the one the app
// keeps for that very survey while the API's holds no record that can be
// placed. Both are read with `readResultModules`, so one set of rules serves
// them. The header gets the app's name of the comparison of the quiz, by its
// slug, in the language asked for; a survey the app keeps a list for may have
// no slug, so there the key of the list, which is the slug of its quiz, says
// it. The `orientations` are those of the version that is read.
export const readSurveyResultModules = (
  response: unknown,
  {
    surveyId,
    slug,
    language,
  }: { surveyId: string; slug?: string; language: string },
  known: Parameters<typeof readResultModules>[1],
  orientations?: QuizOrientation[],
): ResultModule[] => {
  const ownKey = getTemporaryResultModuleKey(surveyId);
  const labelKey = ownKey ?? slug;
  const sent = readResultModules(response, known);
  const modules =
    sent.length > 0
      ? sent
      : readResultModules(
          getOwnResultModules(ownKey, language, orientations),
          known,
        );
  const compareLabel =
    labelKey !== undefined && Object.hasOwn(QUIZ_COMPARE_LABELS, labelKey)
      ? pickTranslation(QUIZ_COMPARE_LABELS[labelKey], language)
      : undefined;

  return addCompareLabel(modules, compareLabel);
};
