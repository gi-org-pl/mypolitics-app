import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import cardQuestionIcon from "@/assets/icons/card-question.svg";
import clockIcon from "@/assets/icons/clock.svg";
import personIcon from "@/assets/icons/kind-person.svg";
import type {
  QuizCatalogueEntry,
  QuizCatalogueFact,
} from "@/types/quiz-catalogue";
import { formatCompactCount } from "@/utils/number/formatCompactCount";

// The facts of a quiz of the catalogue, as its card and the hero of the home
// page show them: how many questions, how many times the quiz was
// solved and how long it takes, each short enough for a chip; a fact the
// catalogue does not know is left out.
export const useQuizCatalogueFacts = (
  quiz: QuizCatalogueEntry,
): QuizCatalogueFact[] => {
  const { t, i18n } = useLingui();
  const { questionCount, takers, minutes } = quiz;
  const facts: QuizCatalogueFact[] = [];

  if (questionCount > 0) {
    facts.push({
      key: "questions",
      icon: cardQuestionIcon,
      label: i18n.number(questionCount),
      accessibleLabel: t({
        message: plural(questionCount, {
          one: "# pytanie",
          few: "# pytania",
          many: "# pytań",
          other: "# pytania",
        }),
      }),
    });
  }

  if (takers !== undefined && takers > 0) {
    const count = formatCompactCount(takers, i18n.locale);

    facts.push({
      key: "takers",
      icon: personIcon,
      label: count,
      accessibleLabel: t`${count} rozwiązań`,
    });
  }

  if (minutes !== undefined && minutes > 0) {
    const time = i18n.number(minutes);

    facts.push({
      key: "time",
      icon: clockIcon,
      label: t`${time} min`,
      accessibleLabel: t`ok. ${time} min`,
    });
  }

  return facts;
};
