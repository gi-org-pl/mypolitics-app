import { QUIZ_COMPARE_LABELS } from "@/constants/result-modules";
import type { QuizOrientation } from "@/types/orientation";
import type { ResultModule } from "@/types/results";
import { pickTranslation } from "@/utils/text/pickTranslation";

import { addCompareLabel } from "./addCompareLabel";
import { getOwnResultModules } from "./getOwnResultModules";
import { readResultModules } from "./readResultModules";

// The result modules of a quiz: the list the API sends, or the app's own list
// for the quiz while the API's holds no record that can be placed. Both are
// read with `readResultModules`, so one set of rules serves them. The quiz is
// known by its slug - the app's for its project, or its own; the header gets
// the app's name of the comparison of that quiz, in the language asked for.
// The `orientations` are those of the version that is read.
export const readSurveyResultModules = (
  response: unknown,
  quiz: { slug?: string; language: string },
  known: Parameters<typeof readResultModules>[1],
  orientations?: QuizOrientation[],
): ResultModule[] => {
  const sent = readResultModules(response, known);
  const modules =
    sent.length > 0
      ? sent
      : readResultModules(
          getOwnResultModules(quiz.slug, quiz.language, orientations),
          known,
        );
  const compareLabel =
    quiz.slug !== undefined && Object.hasOwn(QUIZ_COMPARE_LABELS, quiz.slug)
      ? pickTranslation(QUIZ_COMPARE_LABELS[quiz.slug], quiz.language)
      : undefined;

  return addCompareLabel(modules, compareLabel);
};
