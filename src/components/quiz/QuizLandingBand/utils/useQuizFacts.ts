import { useLingui } from "@lingui/react/macro";

import personIcon from "@/assets/icons/kind-person.svg";
import type { QuizFact } from "@/types/quiz-fact";
import type { Survey } from "@/types/survey";
import { useQuizSizeFacts } from "@/utils/quiz-facts/useQuizSizeFacts";
import { getTotalTakers } from "@/utils/quiz-list/getTotalTakers";

import { getTakerCount } from "./getTakerCount";

// The facts a person decides on, in one number format: how many questions, how
// long, how many people took it, counted as on the card of the quiz. A fact
// that is not known is left out.
export const useQuizFacts = (survey: Survey, slug: string): QuizFact[] => {
  const { t, i18n } = useLingui();
  const sizeFacts = useQuizSizeFacts(survey);
  const takers = getTakerCount(getTotalTakers(slug, survey.totalSolvedSurveys));

  if (takers === undefined) return sizeFacts;

  const count = i18n.number(takers);

  return [
    ...sizeFacts,
    { key: "takers", icon: personIcon, label: t`${count}+ rozwiązań` },
  ];
};
