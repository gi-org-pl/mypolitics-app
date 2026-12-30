import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";

import { PAGE_DESCRIPTION_MAX_LENGTH } from "@/constants/document";
import type { QuizListEntry, QuizPageText } from "@/types/quiz-catalogue";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { toParagraphs } from "@/utils/rich-text/toParagraphs";
import { shortenText } from "@/utils/text/shortenText";
import { toSingleLine } from "@/utils/text/toSingleLine";

const readDescription = ({ description }: QuizListEntry): string =>
  description === undefined
    ? ""
    : toSingleLine(toParagraphs(readQuizText(description, i18n)).join(" "));

// The page of a quiz of the lists in plain texts. A quiz without a
// description has a sentence with its name.
export const toListedQuizPage = (quiz: QuizListEntry): QuizPageText => {
  const name = toSingleLine(readQuizText(quiz.name, i18n));

  return {
    slug: quiz.slug,
    name,
    description: shortenText(
      readDescription(quiz) ||
        t`Rozwiąż quiz „${name}” na myPolitics i zobacz swój wynik.`,
      PAGE_DESCRIPTION_MAX_LENGTH,
    ),
    ...(quiz.fundingTags && { fundingTags: quiz.fundingTags }),
  };
};
