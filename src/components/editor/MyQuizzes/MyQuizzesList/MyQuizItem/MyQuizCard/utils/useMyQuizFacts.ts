import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import cardQuestionIcon from "@/assets/icons/card-question.svg";
import personIcon from "@/assets/icons/kind-person.svg";
import pencilIcon from "@/assets/icons/pencil.svg";
import type { QuizFactChipProps } from "@/components/shared/QuizFactChip/QuizFactChip.types";
import type { MyQuiz, MyQuizPreview } from "@/types/my-quizzes";
import { formatTimeAgo } from "@/utils/date/formatTimeAgo";

export type MyQuizFact = QuizFactChipProps & { key: string };

// The facts on a card of the author's list: how many questions the quiz
// has, and then how many results an approved quiz has gathered or, for any
// other, when it last changed. A count or a date that is not known is left
// out.
export const useMyQuizFacts = (
  quiz: MyQuiz,
  preview: MyQuizPreview | undefined,
  now: Date = new Date(),
): MyQuizFact[] => {
  const { t, i18n } = useLingui();
  const facts: MyQuizFact[] = [];
  const questions = preview?.questionCount ?? quiz.questionCount;
  const results = preview?.resultCount;
  const isApproved = quiz.status === "published" || quiz.status === "unlisted";

  if (questions !== undefined) {
    facts.push({
      key: "questions",
      icon: cardQuestionIcon,
      label: i18n.number(questions),
      accessibleLabel: t({
        message: plural(questions, {
          one: "# pytanie",
          few: "# pytania",
          many: "# pytań",
          other: "# pytania",
        }),
      }),
    });
  }

  if (isApproved && results !== undefined) {
    facts.push({
      key: "results",
      icon: personIcon,
      label: i18n.number(results, { notation: "compact" }),
      accessibleLabel: t({
        message: plural(results, {
          one: "# wynik",
          few: "# wyniki",
          many: "# wyników",
          other: "# wyniku",
        }),
      }),
    });
    return facts;
  }

  const changed = formatTimeAgo(quiz.changedAt, now, i18n.locale);

  if (changed) {
    facts.push({
      key: "changed",
      icon: pencilIcon,
      label: changed,
      accessibleLabel: t`Zmieniony ${changed}`,
    });
  }

  return facts;
};
