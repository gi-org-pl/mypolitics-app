import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import cardQuestionIcon from "@/assets/icons/card-question.svg";
import clockIcon from "@/assets/icons/clock.svg";
import type { QuizFact } from "@/types/quiz-fact";
import type { Survey } from "@/types/survey";

import { getFinishMinutes } from "./getFinishMinutes";

// How much a quiz asks of a person: how many questions, and how long they
// take. A fact that is not known is left out.
export const useQuizSizeFacts = ({
  questions,
  averageFinishTime,
}: Pick<Survey, "questions" | "averageFinishTime">): QuizFact[] => {
  const { t, i18n } = useLingui();
  const questionCount = questions.length;
  const minutes = getFinishMinutes(averageFinishTime);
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

  return facts;
};
