import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import type { QuizCatalogueStatus } from "@/types/quiz-catalogue";

// What a list of quizzes announces: that it is being read, then how many
// quizzes match its search and filters. A list that could not be read says
// so itself.
export const useQuizCountMessage = (
  status: QuizCatalogueStatus,
  count: number,
): string | undefined => {
  const { t } = useLingui();

  if (status === "failed") return undefined;
  if (status === "loading") return t`Wczytywanie quizów…`;

  return t({
    message: plural(count, {
      one: "Pasuje # quiz",
      few: "Pasują # quizy",
      many: "Pasuje # quizów",
      other: "Pasuje # quizu",
    }),
  });
};
