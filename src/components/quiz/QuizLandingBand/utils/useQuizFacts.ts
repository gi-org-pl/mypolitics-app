import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import cardQuestionIcon from "@/assets/icons/card-question.svg";
import clockIcon from "@/assets/icons/clock.svg";
import personIcon from "@/assets/icons/kind-person.svg";
import type { Survey } from "@/types/survey";
import { getTotalTakers } from "@/utils/quiz-list/getTotalTakers";

import type { QuizFact } from "../QuizLandingBand.types";
import { getFinishMinutes } from "./getFinishMinutes";
import { getTakerCount } from "./getTakerCount";

// The facts a person decides on, in one number format: how many questions, how
// long, how many people took it, counted as on the card of the quiz. A fact
// that is not known is left out.
export const useQuizFacts = (survey: Survey, slug: string): QuizFact[] => {
  const { t, i18n } = useLingui();
  const questionCount = survey.questions.length;
  const minutes = getFinishMinutes(survey.averageFinishTime);
  const takers = getTakerCount(getTotalTakers(slug, survey.totalSolvedSurveys));
  const facts: QuizFact[] = [];

  if (questionCount > 0) {
    facts.push({
      key: "questions",
      icon: cardQuestionIcon,
      label: t({
        message: plural(questionCount, {
          one: "# pytanie",
          few: "# pytania",
          many: "# pytań",
          other: "# pytania",
        }),
      }),
    });
  }

  if (minutes !== undefined) {
    const time = i18n.number(minutes);

    facts.push({ key: "time", icon: clockIcon, label: t`ok. ${time} min` });
  }

  if (takers !== undefined) {
    const count = i18n.number(takers);

    facts.push({
      key: "takers",
      icon: personIcon,
      label: t`${count}+ rozwiązań`,
    });
  }

  return facts;
};
