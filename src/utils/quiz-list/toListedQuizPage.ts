import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";

import { PAGE_DESCRIPTION_MAX_LENGTH } from "@/constants/document";
import type { QuizListEntry, QuizPageText } from "@/types/quiz-catalogue";
import { findHomeQuiz } from "@/utils/home/findHomeQuiz";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { toParagraphs } from "@/utils/rich-text/toParagraphs";
import { shortenText } from "@/utils/text/shortenText";
import { stripMessageTags } from "@/utils/text/stripMessageTags";
import { toSingleLine } from "@/utils/text/toSingleLine";

const readDescription = ({ description }: QuizListEntry): string =>
  description === undefined
    ? ""
    : toSingleLine(toParagraphs(readQuizText(description, i18n)).join(" "));

const readHomeDescription = (slug: string): string => {
  const description = findHomeQuiz(slug)?.description;

  return description === undefined ? "" : stripMessageTags(i18n._(description));
};

// The page of a quiz of the lists in plain texts. A quiz without a
// description has that of the home page, and failing that a sentence with its
// name.
export const toListedQuizPage = (quiz: QuizListEntry): QuizPageText => {
  const name = toSingleLine(readQuizText(quiz.name, i18n));

  return {
    slug: quiz.slug,
    name,
    description: shortenText(
      readDescription(quiz) ||
        readHomeDescription(quiz.slug) ||
        t`Rozwiąż quiz „${name}” na myPolitics i zobacz swój wynik.`,
      PAGE_DESCRIPTION_MAX_LENGTH,
    ),
  };
};
